import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  scheduleDependencies,
  slotViolations,
  type SlotState,
  type SlotViolationKind,
} from '@dmoh/tournoi-connect-engine';
import { Clock } from '../common/clock.js';
import { SponsorInvites } from '../sponsorships/sponsor-invites.service.js';
import { EditionsService } from '../editions/editions.service.js';
import { keyset, type Page, type PageQuery } from '../common/pagination.js';
import { parisDate, parisDateTime, parisTime } from '../common/paris-time.js';
import { insertWithUniqueSlug, slugify } from '../common/slug.js';
import type { Prisma } from '../generated/prisma/client.js';
import type {
  TournamentFormat,
  TournamentStatus,
} from '../generated/prisma/enums.js';
import { PrismaService } from '../database/prisma.service.js';
import {
  SCHEDULE_PROBLEMS,
  type CreatePost,
  type CreateTournament,
  type CreatedPost,
  type InviteSponsor,
  type InvitedSponsor,
  type OrganizerSponsors,
  type OrganizerTournament,
  type Schedule,
  type ScheduleMoves,
  type ScheduleResult,
  type ScheduleView,
  type SponsorRow,
  type UpdateSponsor,
} from './organizer.schemas.js';

const TIER_ORDER = { GOLD: 0, SILVER: 1, BRONZE: 2, FIELD: 3 } as const;

/**
 * Bornes de l'écran sponsors (non paginé) : les sponsors d'un tournoi sont
 * limités par les packs (4 au plus, leur inventaire), le carnet de
 * prospects du club par cette borne.
 */
export const MAX_TOURNAMENT_SPONSORS = 200;
export const MAX_PROSPECTS = 200;

const FORMATS: Record<CreateTournament['format'], TournamentFormat> = {
  'single-group': 'SINGLE_GROUP',
  'groups-knockout': 'GROUPS_KNOCKOUT',
  knockout: 'KNOCKOUT',
  swiss: 'SWISS',
};

/** Statut de la carte organisateur : brouillon, publié (avant ou après le jour J), en cours. */
function cardStatus(status: TournamentStatus): OrganizerTournament['status'] {
  if (status === 'DRAFT' || status === 'CANCELLED') {
    return status;
  }
  return status === 'IN_PROGRESS' ? 'IN_PROGRESS' : 'PUBLISHED';
}

/**
 * Sponsors et annonces d'un tournoi, toujours lus et écrits dans le périmètre
 * de l'organisation de la personne : une ressource d'une autre organisation
 * répond 404, jamais 403 (plan, section 5).
 */
@Injectable()
export class OrganizerService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clock: Clock,
    private readonly invites: SponsorInvites,
    private readonly editions: EditionsService,
  ) {}

  async sponsors(
    organizationSlug: string,
    tournamentSlug: string,
  ): Promise<OrganizerSponsors> {
    const tournament = await this.ownTournament(
      organizationSlug,
      tournamentSlug,
    );
    const [packages, rows, audience, prospects] = await Promise.all([
      // Un pack par palier (contrainte unique) : 4 au plus.
      this.prisma.sponsorPackage.findMany({
        where: { tournamentId: tournament.id },
        take: Object.keys(TIER_ORDER).length,
      }),
      this.prisma.tournamentSponsor.findMany({
        where: { tournamentId: tournament.id },
        include: { sponsor: true, invoice: { select: { number: true } } },
        orderBy: { id: 'asc' },
        take: MAX_TOURNAMENT_SPONSORS,
      }),
      // Cumul de l'audience en base : les lignes horaires grandissent avec le temps.
      this.prisma.audienceHourly.groupBy({
        by: ['tournamentSponsorId'],
        where: { tournamentSponsor: { tournamentId: tournament.id } },
        _sum: { impressions: true, clicks: true },
      }),
      this.prisma.sponsor.findMany({
        where: {
          organizationId: tournament.organizationId,
          source: 'CLUB',
          tournaments: { none: { tournamentId: tournament.id } },
        },
        orderBy: [{ name: 'asc' }, { id: 'asc' }],
        take: MAX_PROSPECTS,
      }),
    ]);
    const totals = new Map(
      audience.map((a) => [a.tournamentSponsorId, a._sum]),
    );
    // Bilan marqué traité pour un partenaire désinscrit : rien n'est parti.
    const reported = rows.flatMap((r) =>
      r.reportSentAt && r.sponsor.email ? [r.sponsor.email.toLowerCase()] : [],
    );
    const optedOut = new Set(
      reported.length
        ? (
            await this.prisma.editionInvite.findMany({
              where: {
                organizationId: tournament.organizationId,
                email: { in: reported },
                optedOutAt: { not: null },
              },
              select: { email: true },
            })
          ).map((i) => i.email)
        : [],
    );
    return {
      packages: packages
        .sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier])
        .map((p) => ({
          tier: p.tier,
          priceCents: p.priceCents,
          inventory: p.inventory,
          taken: rows.filter(
            (r) => r.tier === p.tier && r.status !== 'PROSPECT',
          ).length,
        })),
      sponsors: rows
        .map((r): SponsorRow => ({
          id: r.id,
          sponsorId: r.sponsorId,
          name: r.sponsor.name,
          ...(r.sponsor.email ? { email: r.sponsor.email } : {}),
          status: r.status,
          tier: r.tier,
          ...(r.field ? { field: r.field } : {}),
          impressions: totals.get(r.id)?.impressions ?? 0,
          clicks: totals.get(r.id)?.clicks ?? 0,
          paidOnline: r.paymentIntentId !== null,
          invoiceNumber: r.invoice?.number ?? null,
          billingAddressKnown: r.billingAddress !== null,
          reportSentAt: r.reportSentAt?.toISOString() ?? null,
          reportStatus: r.reportSentAt
            ? optedOut.has(r.sponsor.email?.toLowerCase() ?? '')
              ? 'OPTED_OUT'
              : 'SENT'
            : null,
          ...(r.status === 'PAID' ? { reportToken: r.reportToken } : {}),
        }))
        .sort(
          (a, b) =>
            TIER_ORDER[a.tier] - TIER_ORDER[b.tier] ||
            a.name.localeCompare(b.name, 'fr'),
        ),
      prospects: prospects.map((p) => ({
        id: p.id,
        name: p.name,
        ...(p.email ? { email: p.email } : {}),
      })),
    };
  }

  /**
   * Invite un sponsor à prendre un pack : prospect du club ou nouveau sponsor.
   * Refusé si le pack est épuisé. L'e-mail d'invitation partira du worker.
   */
  async invite(
    organizationSlug: string,
    tournamentSlug: string,
    input: InviteSponsor,
  ): Promise<InvitedSponsor> {
    const tournament = await this.ownTournament(
      organizationSlug,
      tournamentSlug,
    );
    const invited = await this.prisma.$transaction(async (tx) => {
      const pack = await tx.sponsorPackage.findUnique({
        where: {
          tournamentId_tier: { tournamentId: tournament.id, tier: input.tier },
        },
      });
      if (pack) {
        // Verrou du pack : un renouvellement simultané ne le survend pas.
        await tx.$executeRaw`SELECT id FROM sponsor_package WHERE id = ${pack.id} FOR UPDATE`;
      }
      const taken = await tx.tournamentSponsor.count({
        where: {
          tournamentId: tournament.id,
          tier: input.tier,
          status: { not: 'PROSPECT' },
        },
      });
      if (!pack || taken >= pack.inventory) {
        throw new ConflictException('Ce pack est épuisé.');
      }
      const sponsor = input.sponsorId
        ? await tx.sponsor.findFirst({
            where: {
              id: input.sponsorId,
              organizationId: tournament.organizationId,
            },
          })
        : await tx.sponsor.create({
            data: {
              organizationId: tournament.organizationId,
              name: input.name!,
              email: input.email ?? null,
              source: 'TOURNAMENT',
            },
          });
      if (!sponsor) {
        throw new NotFoundException('Sponsor introuvable.');
      }
      const existing = await tx.tournamentSponsor.findUnique({
        where: {
          tournamentId_sponsorId: {
            tournamentId: tournament.id,
            sponsorId: sponsor.id,
          },
        },
      });
      if (existing) {
        throw new ConflictException('Ce sponsor est déjà sur le tournoi.');
      }
      const row = await tx.tournamentSponsor.create({
        data: {
          tournamentId: tournament.id,
          sponsorId: sponsor.id,
          status: 'INVITED',
          tier: input.tier,
          field: input.tier === 'FIELD' ? (input.field ?? null) : null,
          invitedAt: this.clock.now(),
        },
      });
      return {
        id: row.id,
        sponsorId: sponsor.id,
        name: sponsor.name,
        ...(sponsor.email ? { email: sponsor.email } : {}),
        status: row.status,
        tier: row.tier,
        ...(row.field ? { field: row.field } : {}),
        impressions: 0,
        clicks: 0,
        paidOnline: false,
        invoiceNumber: null,
        billingAddressKnown: false,
        reportSentAt: null,
      } satisfies SponsorRow;
    });
    // Lien de paiement personnel, envoyé par email au sponsor s'il a une adresse.
    const link = await this.invites.issue(invited.id);
    return { ...invited, inviteUrl: link.url, emailed: link.emailed };
  }

  /** Paiement reçu hors Stripe (espèces, chèque) ; en ligne, le webhook s'en charge. */
  async updateSponsor(
    organizationSlug: string,
    id: string,
    input: UpdateSponsor,
  ): Promise<void> {
    const row = await this.prisma.tournamentSponsor.findFirst({
      where: { id, tournament: { organization: { slug: organizationSlug } } },
    });
    if (!row) {
      throw new NotFoundException('Sponsor introuvable.');
    }
    await this.prisma.tournamentSponsor.update({
      where: { id },
      data: {
        status: input.status,
        paidAt: input.status === 'PAID' ? this.clock.now() : null,
      },
    });
  }

  async createPost(
    organizationSlug: string,
    tournamentSlug: string,
    input: CreatePost,
  ): Promise<CreatedPost> {
    const tournament = await this.ownTournament(
      organizationSlug,
      tournamentSlug,
    );
    const post = await this.prisma.post.create({
      data: {
        tournamentId: tournament.id,
        kind: input.kind === 'poll' ? 'POLL' : 'ANNOUNCEMENT',
        title: input.title,
        body: input.body,
        publishedAt: this.clock.now(),
        options:
          input.kind === 'poll' && input.options
            ? {
                create: input.options.map((label, position) => ({
                  label,
                  position,
                })),
              }
            : undefined,
      },
    });
    return { id: post.id, publishedAt: post.publishedAt.toISOString() };
  }

  /**
   * Écran 01 : les tournois de l'organisation, les plus proches en premier,
   * paginés sur (startsAt, id).
   */
  async tournaments(
    organizationSlug: string,
    query: PageQuery,
  ): Promise<Page<OrganizerTournament>> {
    const page = keyset(
      {
        scope: 'organizer:tournaments',
        key: 'startsAt',
        kind: 'date',
        direction: 'asc',
      },
      query,
    );
    const rows = await this.prisma.tournament.findMany({
      where: {
        organization: { slug: organizationSlug },
        status: { not: 'ARCHIVED' },
        ...page.where,
      },
      include: {
        venue: true,
        nextEditions: {
          orderBy: { startsAt: 'desc' },
          take: 1,
          select: { slug: true, startsAt: true },
        },
      },
      orderBy: page.orderBy,
      take: page.take,
    });
    return page.finish(rows, (t) => ({
      slug: t.slug,
      name: t.name,
      status: cardStatus(t.status),
      startsAt: t.startsAt.toISOString(),
      city: t.venue.city,
      teamCount: t.teamCount,
      maxTeams: t.maxTeams,
      sport: t.sport,
      venueName: t.venue.name,
      categories: t.categories,
      fields: t.fieldCount,
      nextEdition: t.nextEditions[0]
        ? {
            slug: t.nextEditions[0].slug,
            startsAt: t.nextEditions[0].startsAt.toISOString(),
          }
        : null,
      teamRecapsSentAt: t.teamRecapsSentAt?.toISOString() ?? null,
    }));
  }

  /**
   * Publie le brouillon de l'assistant : inscriptions ouvertes, lieu repris
   * s'il existe déjà dans l'organisation (même nom, même ville), slug unique.
   */
  async createTournament(
    organizationSlug: string,
    input: CreateTournament,
  ): Promise<OrganizerTournament> {
    const organization = await this.prisma.organization.findUnique({
      where: { slug: organizationSlug },
      select: { id: true },
    });
    if (!organization) {
      throw new NotFoundException('Organisation introuvable.');
    }
    const startsAt = parisDateTime(input.date, input.startTime);
    const endsAt = parisDateTime(input.date, input.endTime);
    // Édition suivante : seulement depuis un tournoi du club (sinon 404).
    const previous = input.previousEdition
      ? await this.ownTournament(organizationSlug, input.previousEdition.slug)
      : null;

    const base = slugify(input.name) || 'tournoi';
    const taken = await this.prisma.tournament.findMany({
      where: { slug: { startsWith: base } },
      select: { slug: true },
    });
    // Toute la transaction est rejouée sur un slug pris entre-temps : le lieu
    // créé par la tentative interrompue est annulé avec elle.
    const created = await insertWithUniqueSlug(
      base,
      taken.map((t) => t.slug),
      (slug) =>
        this.prisma.$transaction(async (tx) => {
          const venue =
            (await tx.venue.findFirst({
              where: {
                organizationId: organization.id,
                name: input.venueName,
                city: input.city,
              },
            })) ??
            (await tx.venue.create({
              data: {
                organizationId: organization.id,
                name: input.venueName,
                city: input.city,
                lat: input.lat,
                lng: input.lng,
                outdoor: input.outdoor,
              },
            }));
          return tx.tournament.create({
            data: {
              organizationId: organization.id,
              venueId: venue.id,
              slug,
              name: input.name,
              sport: input.sport,
              startsAt,
              endsAt,
              categories: input.categories,
              maxTeams: input.maxTeams,
              feeCents: Math.round(input.feeEuros * 100),
              status: 'REGISTRATION_OPEN',
              format: FORMATS[input.format],
              fieldCount: input.fields,
              matchMinutes: input.matchMinutes,
              breakMinutes: input.breakMinutes,
              ...(input.rules ? { rankingRules: input.rules } : {}),
              ...(previous ? { previousEditionId: previous.id } : {}),
              registrationDeadline: new Date(
                `${input.registrationDeadline}T00:00:00Z`,
              ),
            },
            include: { venue: true },
          });
        }),
    );

    if (previous && input.previousEdition) {
      // Packs repris tels quels ; le worker écrit aux équipes et aux
      // partenaires de l'édition précédente, une seule fois.
      await this.editions.copyPackages(previous.id, created.id);
      await this.editions.enqueueInvites(created.id, {
        teams: input.previousEdition.inviteTeams,
        sponsors: input.previousEdition.renewSponsors ?? false,
      });
    }

    return {
      slug: created.slug,
      name: created.name,
      status: cardStatus(created.status),
      startsAt: created.startsAt.toISOString(),
      city: created.venue.city,
      teamCount: created.teamCount,
      maxTeams: created.maxTeams,
      sport: created.sport,
      venueName: created.venue.name,
      categories: created.categories,
      fields: created.fieldCount,
    };
  }

  private async ownTournament(
    organizationSlug: string,
    tournamentSlug: string,
  ) {
    const tournament = await this.prisma.tournament.findFirst({
      where: { slug: tournamentSlug, organization: { slug: organizationSlug } },
      select: { id: true, organizationId: true },
    });
    if (!tournament) {
      throw new NotFoundException('Tournoi introuvable.');
    }
    return tournament;
  }

  /**
   * Publie un planning complet (régénéré) : seuls les matchs encore à venir
   * bougent ; un match inconnu du tournoi répond 404, un match commencé ou
   * terminé 409. Les écritures prennent le verrou du planning du tournoi
   * (ADR-018) ; les conflits ne sont pas revalidés ici, contrairement aux
   * déplacements (moveMatches). Avec `expectedChangedAt`, un planning changé
   * depuis la vue de l'écran (déplacement d'un autre organisateur, tirage)
   * répond 409 sans rien écrire : une vue périmée ne publie plus en silence.
   */
  async saveSchedule(
    organizationSlug: string,
    slug: string,
    input: Schedule,
  ): Promise<ScheduleResult> {
    return this.prisma.$transaction(async (tx) => {
      const tournament = await this.lockSchedule(tx, organizationSlug, slug);
      if (input.expectedChangedAt !== undefined) {
        // Lu sous le verrou : l'écriture précédente est déjà visible.
        const { scheduleChangedAt } = await tx.tournament.findUniqueOrThrow({
          where: { id: tournament.id },
          select: { scheduleChangedAt: true },
        });
        const expected =
          input.expectedChangedAt === null
            ? null
            : new Date(input.expectedChangedAt).getTime();
        if ((scheduleChangedAt?.getTime() ?? null) !== expected) {
          throw new ConflictException(SCHEDULE_PROBLEMS.STALE);
        }
      }
      const matches = await tx.match.findMany({
        where: { tournamentId: tournament.id },
        select: {
          id: true,
          code: true,
          field: true,
          startsAt: true,
          status: true,
        },
      });
      const byCode = new Map(matches.map((m) => [m.code, m]));
      const changes: { id: string; field: string; startsAt: Date }[] = [];
      for (const slot of input.slots) {
        const match = byCode.get(slot.match);
        if (!match) {
          throw new NotFoundException(`Match ${slot.match} introuvable.`);
        }
        const startsAt = parisDateTime(
          parisDate(match.startsAt),
          clockTime(slot.minutes),
        );
        if (
          startsAt.getTime() === match.startsAt.getTime() &&
          slot.field === match.field
        ) {
          continue;
        }
        if (match.status !== 'SCHEDULED') {
          throw new ConflictException(
            `Le match ${slot.match} a commencé : il ne change plus de créneau.`,
          );
        }
        changes.push({ id: match.id, field: slot.field, startsAt });
      }
      for (const { id, field, startsAt } of changes) {
        // Coup d'envoi donné entre-temps (table de marque) : rien ne bouge.
        const { count } = await tx.match.updateMany({
          where: { id, status: 'SCHEDULED' },
          data: { field, startsAt },
        });
        if (count !== 1) {
          throw new ConflictException(SCHEDULE_PROBLEMS.LOCKED);
        }
      }
      // Convocations déjà parties : renvoyées une fois le planning stabilisé.
      await tx.tournament.update({
        where: { id: tournament.id },
        data: { scheduleChangedAt: this.clock.now() },
      });
      return { updated: changes.length };
    });
  }

  /** Planning tel qu'en base, pour la grille de l'écran 07. */
  async schedule(
    organizationSlug: string,
    slug: string,
  ): Promise<ScheduleView> {
    const tournament = await this.ownTournament(organizationSlug, slug);
    return this.scheduleView(this.prisma, tournament.id);
  }

  /**
   * Déplace un ou deux matchs par glisser-déposer. Chaque déplacement est
   * conditionnel : le match doit encore être à la position `from` vue par
   * l'écran, sinon 409 ; une relance déjà appliquée (match déjà à `to`) ne
   * réécrit rien. Le planning d'après est validé contre l'état frais de la
   * base (terrain, équipe, ordre, terrain inconnu : 422), sous le verrou du
   * planning du tournoi, puis la vue fraîche est renvoyée.
   */
  async moveMatches(
    organizationSlug: string,
    slug: string,
    input: ScheduleMoves,
  ): Promise<ScheduleView> {
    return this.prisma.$transaction(async (tx) => {
      const { id } = await this.lockSchedule(tx, organizationSlug, slug);
      const tournament = await tx.tournament.findUniqueOrThrow({
        where: { id },
        select: { status: true, matchMinutes: true, fieldCount: true },
      });
      if (CLOSED_STATUSES.has(tournament.status)) {
        throw new ConflictException(SCHEDULE_PROBLEMS.CLOSED);
      }
      const matches = await tx.match.findMany({
        where: { tournamentId: id },
        select: SCHEDULE_MATCH,
      });
      const byCode = new Map(matches.map((m) => [m.code, m]));
      const pending = new Map<
        string,
        { match: ScheduleMatch; field: string; startsAt: Date }
      >();
      for (const move of input.moves) {
        const match = byCode.get(move.match);
        if (!match) {
          throw new NotFoundException('Match introuvable.');
        }
        const minutes = parisMinutes(match.startsAt);
        const at = (p: { field: string; minutes: number }) =>
          p.field === match.field && p.minutes === minutes;
        if (at(move.to)) {
          // Relance d'un déplacement déjà appliqué : rien à écrire.
          continue;
        }
        if (!at(move.from)) {
          throw new ConflictException(SCHEDULE_PROBLEMS.STALE);
        }
        if (match.status !== 'SCHEDULED') {
          throw new ConflictException(SCHEDULE_PROBLEMS.LOCKED);
        }
        if (move.to.minutes + tournament.matchMinutes > 24 * 60) {
          throw new UnprocessableEntityException(SCHEDULE_PROBLEMS.OUT_OF_DAY);
        }
        pending.set(match.code, {
          match,
          field: move.to.field,
          // Le jour du match ne change pas, comme pour le planning complet.
          startsAt: parisDateTime(
            parisDate(match.startsAt),
            clockTime(move.to.minutes),
          ),
        });
      }

      if (pending.size > 0) {
        const dependencies = scheduleDependencies(matches);
        const after: SlotState[] = matches.map((m) => {
          const moved = pending.get(m.code);
          return {
            code: m.code,
            start: (moved?.startsAt ?? m.startsAt).getTime(),
            field: moved?.field ?? m.field,
            teams: knownTeams(m),
            dependsOn: dependencies.get(m.code) ?? [],
          };
        });
        const [violation] = slotViolations(after, new Set(pending.keys()), {
          matchMinutes: tournament.matchMinutes,
          fields: scheduleFields(tournament.fieldCount, matches),
        });
        if (violation) {
          throw new UnprocessableEntityException(
            VIOLATION_PROBLEMS[violation.kind],
          );
        }
        for (const { match, field, startsAt } of pending.values()) {
          // Comparer puis écrire : la ligne doit être restée telle que lue
          // (la table de marque verrouille le match pour un coup d'envoi).
          const { count } = await tx.match.updateMany({
            where: {
              id: match.id,
              status: 'SCHEDULED',
              field: match.field,
              startsAt: match.startsAt,
            },
            data: { field, startsAt },
          });
          if (count !== 1) {
            throw new ConflictException(SCHEDULE_PROBLEMS.STALE);
          }
        }
        // Convocations renvoyées après la période de calme ; le rappel des
        // 15 minutes se recale seul (reminderSentFor).
        await tx.tournament.update({
          where: { id },
          data: { scheduleChangedAt: this.clock.now() },
        });
      }
      return this.scheduleView(tx, id);
    });
  }

  /**
   * Tournoi de l'organisation, puis verrou consultatif de son planning
   * (celui des tirages et des rondes suisses) : les écritures du planning
   * d'un tournoi passent l'une après l'autre, jusqu'à la fin de la
   * transaction.
   */
  private async lockSchedule(
    tx: Prisma.TransactionClient,
    organizationSlug: string,
    slug: string,
  ): Promise<{ id: string }> {
    const tournament = await tx.tournament.findFirst({
      where: { slug, organization: { slug: organizationSlug } },
      select: { id: true },
    });
    if (!tournament) {
      throw new NotFoundException('Tournoi introuvable.');
    }
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${tournament.id}))`;
    return tournament;
  }

  private async scheduleView(
    db: Prisma.TransactionClient,
    tournamentId: string,
  ): Promise<ScheduleView> {
    const tournament = await db.tournament.findUniqueOrThrow({
      where: { id: tournamentId },
      select: {
        status: true,
        matchMinutes: true,
        breakMinutes: true,
        fieldCount: true,
        scheduleChangedAt: true,
        matches: { select: SCHEDULE_MATCH },
      },
    });
    const open = !CLOSED_STATUSES.has(tournament.status);
    const dependencies = scheduleDependencies(tournament.matches);
    const matches = [...tournament.matches].sort(
      (a, b) =>
        a.startsAt.getTime() - b.startsAt.getTime() || byCode(a.code, b.code),
    );
    return {
      matchMinutes: tournament.matchMinutes,
      breakMinutes: tournament.breakMinutes,
      fields: scheduleFields(tournament.fieldCount, matches),
      changedAt: tournament.scheduleChangedAt?.toISOString() ?? null,
      slots: matches.map((m) => ({
        match: m.code,
        field: m.field,
        minutes: parisMinutes(m.startsAt),
        day: parisDate(m.startsAt),
        status: m.status,
        movable: open && m.status === 'SCHEDULED',
        teams: knownTeams(m),
        dependsOn: dependencies.get(m.code) ?? [],
      })),
    };
  }
}

/** Tournoi clos : son planning ne change plus. */
const CLOSED_STATUSES: ReadonlySet<TournamentStatus> = new Set([
  'CANCELLED',
  'COMPLETED',
  'ARCHIVED',
]);

const SCHEDULE_MATCH = {
  id: true,
  code: true,
  group: true,
  homeSource: true,
  awaySource: true,
  field: true,
  startsAt: true,
  status: true,
  homeTeamCode: true,
  awayTeamCode: true,
} as const satisfies Prisma.MatchSelect;

type ScheduleMatch = Prisma.MatchGetPayload<{ select: typeof SCHEDULE_MATCH }>;

const VIOLATION_PROBLEMS: Record<SlotViolationKind, string> = {
  unknownField: SCHEDULE_PROBLEMS.UNKNOWN_FIELD,
  fieldBusy: SCHEDULE_PROBLEMS.FIELD_BUSY,
  teamBusy: SCHEDULE_PROBLEMS.TEAM_BUSY,
  order: SCHEDULE_PROBLEMS.ORDER,
};

const byCode = (a: string, b: string) =>
  a.localeCompare(b, 'fr', { numeric: true });

/** « 09:05 » pour 545 minutes depuis minuit. */
function clockTime(minutes: number): string {
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

/** Minutes depuis minuit, heure de Paris. */
function parisMinutes(instant: Date): number {
  const [hh, mm] = parisTime(instant).split(':').map(Number);
  return hh! * 60 + mm!;
}

/** Terrains des matchs et « Terrain 1 » à « Terrain N » du tournoi, triés. */
function scheduleFields(
  fieldCount: number,
  matches: readonly { field: string }[],
): string[] {
  const fields = new Set(matches.map((m) => m.field));
  for (let n = 1; n <= fieldCount; n += 1) {
    fields.add(`Terrain ${n}`);
  }
  return [...fields].sort(byCode);
}

function knownTeams(match: {
  homeTeamCode: string | null;
  awayTeamCode: string | null;
}): string[] {
  return [match.homeTeamCode, match.awayTeamCode].filter(
    (team): team is string => team !== null,
  );
}
