import { Injectable, NotFoundException } from '@nestjs/common';
import { rulesFor } from '@dmoh/tournoi-connect-engine';
import { Clock } from '../common/clock.js';
import { storedRules } from '../common/ranking-rules.schema.js';
import { PrismaService } from '../database/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PUBLIC_STATUSES } from '../public/public-mapping.js';
import { parseRegulations } from './regulations-markdown.js';
import { regulationsTemplate } from './regulations-template.js';
import type {
  OrganizerRegulations,
  PublicRegulations,
  RegulationsVersionView,
  RegulationsView,
  SaveRegulations,
} from './regulations.schemas.js';

const WITH_SETTINGS = {
  venue: { select: { name: true, city: true } },
  organization: { select: { name: true } },
} satisfies Prisma.TournamentInclude;

type Loaded = Prisma.TournamentGetPayload<{ include: typeof WITH_SETTINGS }>;

/** Client Prisma, ou celui d'une transaction en cours. */
type Db = PrismaService | Prisma.TransactionClient;

/** Règlement en vigueur et la version qui désigne ce texte. */
export interface CurrentRegulations {
  text: string;
  version: number;
  /** Vrai : le texte de cette version est déjà figé (RegulationsVersion). */
  frozen: boolean;
}

/** Modèle de règlement tiré des réglages actuels du tournoi. */
export function templateOf(t: Loaded): string {
  return regulationsTemplate({
    name: t.name,
    organization: t.organization.name,
    sport: t.sport,
    format: t.format,
    categories: t.categories,
    startsAt: t.startsAt,
    venue: t.venue,
    fieldCount: t.fieldCount,
    matchMinutes: t.matchMinutes,
    breakMinutes: t.breakMinutes,
    feeCents: t.feeCents,
    rules: rulesFor(t.sport, storedRules(t.rankingRules)),
  });
}

/**
 * Règlement du tournoi : le texte du club s'il en a enregistré un, sinon le
 * modèle généré depuis les réglages. La case « J'accepte le règlement » de
 * l'inscription renvoie donc toujours à un texte réel.
 *
 * Une version désigne un seul texte, figé dans RegulationsVersion dès qu'il
 * peut avoir été accepté : à l'enregistrement par le club (le modèle du
 * moment pour « Revenir au modèle ») et, pour le modèle, à la première
 * inscription. Si le modèle change ensuite (réglages du tournoi, mise à jour
 * du modèle), le nouveau texte prend la version suivante : la version
 * acceptée par une équipe retrouve toujours le texte qu'elle a accepté.
 */
@Injectable()
export class RegulationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clock: Clock,
  ) {}

  /** Page publique : tournoi publié et visible, sinon 404. */
  async publicRegulations(slug: string): Promise<PublicRegulations> {
    const t = await this.prisma.tournament.findFirst({
      where: { slug, status: { in: [...PUBLIC_STATUSES] }, hiddenAt: null },
      include: WITH_SETTINGS,
    });
    if (!t) {
      throw new NotFoundException('Tournoi introuvable.');
    }
    return {
      ...this.view(t, await this.current(this.prisma, t)),
      tournamentName: t.name,
    };
  }

  async organizerRegulations(
    organizationSlug: string,
    slug: string,
  ): Promise<OrganizerRegulations> {
    const t = await this.ownTournament(organizationSlug, slug);
    return this.organizerView(t, await this.current(this.prisma, t));
  }

  /**
   * Texte figé d'une version (celle acceptée par une équipe), pour le club ;
   * 404 pour une version jamais figée.
   */
  async organizerVersion(
    organizationSlug: string,
    slug: string,
    version: number,
  ): Promise<RegulationsVersionView> {
    const t = await this.ownTournament(organizationSlug, slug);
    const frozen = await this.prisma.regulationsVersion.findUnique({
      where: { tournamentId_version: { tournamentId: t.id, version } },
    });
    if (!frozen) {
      throw new NotFoundException('Version du règlement introuvable.');
    }
    return {
      version: frozen.version,
      text: frozen.text,
      blocks: parseRegulations(frozen.text),
      createdAt: frozen.createdAt.toISOString(),
    };
  }

  /**
   * Version en vigueur, lue avec le lien d'inscription : celle à renvoyer
   * avec l'inscription.
   */
  async currentVersion(tournamentId: string): Promise<number> {
    const t = await this.prisma.tournament.findUniqueOrThrow({
      where: { id: tournamentId },
      include: WITH_SETTINGS,
    });
    return (await this.current(this.prisma, t)).version;
  }

  /**
   * À l'inscription, sous le verrou du tournoi (SELECT … FOR UPDATE) : fige
   * le texte en vigueur s'il ne l'est pas encore et rend sa version, celle
   * que l'équipe accepte.
   */
  async freeze(
    tx: Prisma.TransactionClient,
    tournamentId: string,
  ): Promise<number> {
    const t = await tx.tournament.findUniqueOrThrow({
      where: { id: tournamentId },
      include: WITH_SETTINGS,
    });
    const current = await this.current(tx, t);
    if (!current.frozen) {
      if (current.version !== t.regulationsVersion) {
        await tx.tournament.update({
          where: { id: t.id },
          data: { regulationsVersion: current.version },
        });
      }
      await tx.regulationsVersion.create({
        data: {
          tournamentId: t.id,
          version: current.version,
          text: current.text,
          createdAt: this.clock.now(),
        },
      });
    }
    return current.version;
  }

  /**
   * Enregistre le règlement (null : revenir au modèle). Chaque changement
   * prend une nouvelle version, dont le texte est figé ; un texte inchangé
   * la garde. Les équipes déjà inscrites gardent la version qu'elles ont
   * acceptée, et son texte.
   */
  async save(
    organizationSlug: string,
    slug: string,
    input: SaveRegulations,
  ): Promise<OrganizerRegulations> {
    const own = await this.ownTournament(organizationSlug, slug);
    const updated = await this.prisma.$transaction(async (tx) => {
      // Verrou du tournoi : une inscription en cours enregistre l'ancienne
      // ou la nouvelle version, jamais un mélange.
      await tx.$queryRaw`SELECT id FROM tournament WHERE id = ${own.id} FOR UPDATE`;
      const t = await tx.tournament.findUniqueOrThrow({
        where: { id: own.id },
        include: WITH_SETTINGS,
      });
      if (t.regulationsText === input.text) {
        return null;
      }
      // Après la version en vigueur, même non figée (modèle changé depuis) :
      // un numéro déjà lu par une équipe ne désigne jamais un autre texte.
      const version =
        Math.max(
          (await this.current(tx, t)).version,
          await this.lastFrozen(tx, t.id),
        ) + 1;
      const saved = await tx.tournament.update({
        where: { id: t.id },
        data: {
          regulationsText: input.text,
          regulationsVersion: version,
          regulationsUpdatedAt: this.clock.now(),
        },
        include: WITH_SETTINGS,
      });
      await tx.regulationsVersion.create({
        data: {
          tournamentId: t.id,
          version,
          // « Revenir au modèle » : le modèle de ce moment, figé.
          text: input.text ?? templateOf(saved),
          createdAt: this.clock.now(),
        },
      });
      return saved;
    });
    const t = updated ?? own;
    return this.organizerView(t, await this.current(this.prisma, t));
  }

  /**
   * Texte en vigueur et sa version : le texte figé de la version actuelle,
   * ou, si le modèle a changé depuis qu'il a été figé, le nouveau modèle
   * sous la version suivante (figée à la prochaine inscription).
   */
  private async current(db: Db, t: Loaded): Promise<CurrentRegulations> {
    const text = t.regulationsText ?? templateOf(t);
    const frozen = await db.regulationsVersion.findUnique({
      where: {
        tournamentId_version: {
          tournamentId: t.id,
          version: t.regulationsVersion,
        },
      },
      select: { text: true },
    });
    if (!frozen) {
      return { text, version: t.regulationsVersion, frozen: false };
    }
    if (frozen.text === text) {
      return { text, version: t.regulationsVersion, frozen: true };
    }
    const last = await this.lastFrozen(db, t.id);
    return {
      text,
      version: Math.max(t.regulationsVersion, last) + 1,
      frozen: false,
    };
  }

  /** Plus haute version figée du tournoi (-1 : aucune). */
  private async lastFrozen(db: Db, tournamentId: string): Promise<number> {
    const { _max } = await db.regulationsVersion.aggregate({
      where: { tournamentId },
      _max: { version: true },
    });
    return _max.version ?? -1;
  }

  private organizerView(
    t: Loaded,
    current: CurrentRegulations,
  ): OrganizerRegulations {
    return { ...this.view(t, current), template: templateOf(t) };
  }

  private view(t: Loaded, current: CurrentRegulations): RegulationsView {
    return {
      text: current.text,
      blocks: parseRegulations(current.text),
      generated: t.regulationsText === null,
      version: current.version,
      updatedAt: t.regulationsUpdatedAt?.toISOString() ?? null,
    };
  }

  /** Tournoi du club, sinon 404 (jamais 403). */
  private async ownTournament(
    organizationSlug: string,
    slug: string,
  ): Promise<Loaded> {
    const t = await this.prisma.tournament.findFirst({
      where: { slug, organization: { slug: organizationSlug } },
      include: WITH_SETTINGS,
    });
    if (!t) {
      throw new NotFoundException('Tournoi introuvable.');
    }
    return t;
  }
}
