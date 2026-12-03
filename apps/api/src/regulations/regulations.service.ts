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
  RegulationsView,
  SaveRegulations,
} from './regulations.schemas.js';

const WITH_SETTINGS = {
  venue: { select: { name: true, city: true } },
  organization: { select: { name: true } },
} satisfies Prisma.TournamentInclude;

type Loaded = Prisma.TournamentGetPayload<{ include: typeof WITH_SETTINGS }>;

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
    return { ...this.view(t), tournamentName: t.name };
  }

  async organizerRegulations(
    organizationSlug: string,
    slug: string,
  ): Promise<OrganizerRegulations> {
    const t = await this.ownTournament(organizationSlug, slug);
    return this.organizerView(t);
  }

  /**
   * Enregistre le règlement (null : revenir au modèle). Chaque changement
   * augmente la version ; un texte inchangé la garde. Les équipes déjà
   * inscrites gardent la version qu'elles ont acceptée.
   */
  async save(
    organizationSlug: string,
    slug: string,
    input: SaveRegulations,
  ): Promise<OrganizerRegulations> {
    const t = await this.ownTournament(organizationSlug, slug);
    if (t.regulationsText === input.text) {
      return this.organizerView(t);
    }
    // Ligne du tournoi verrouillée par l'UPDATE : une inscription en cours
    // (SELECT … FOR UPDATE) enregistre l'ancienne ou la nouvelle version,
    // jamais un mélange.
    const updated = await this.prisma.tournament.update({
      where: { id: t.id },
      data: {
        regulationsText: input.text,
        regulationsVersion: { increment: 1 },
        regulationsUpdatedAt: this.clock.now(),
      },
      include: WITH_SETTINGS,
    });
    return this.organizerView(updated);
  }

  private organizerView(t: Loaded): OrganizerRegulations {
    return { ...this.view(t), template: templateOf(t) };
  }

  private view(t: Loaded): RegulationsView {
    const text = t.regulationsText ?? templateOf(t);
    return {
      text,
      blocks: parseRegulations(text),
      generated: t.regulationsText === null,
      version: t.regulationsVersion,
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
