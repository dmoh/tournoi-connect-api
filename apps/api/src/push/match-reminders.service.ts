import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { Clock } from '../common/clock.js';
import { parisTime } from '../common/paris-time.js';
import { PrismaService } from '../database/prisma.service.js';
import { PushService } from './push.service.js';

/** Avance du rappel sur le coup d'envoi prévu. */
export const REMINDER_LEAD_MS = 15 * 60_000;

/** Période du balayage : un rappel part au plus une minute après son heure. */
export const REMINDER_SWEEP_MS = 60_000;

/**
 * Tournois dont les matchs se jouent : ni brouillon, ni terminé, ni annulé
 * (un tournoi annulé garde ses matchs, qui ne se joueront pas).
 */
const REMINDED_STATUSES = [
  'REGISTRATION_OPEN',
  'REGISTRATION_CLOSED',
  'IN_PROGRESS',
] as const;

interface DueMatch {
  id: string;
  code: string;
  field: string;
  startsAt: Date;
  homeTeamCode: string | null;
  awayTeamCode: string | null;
  homePlaceholder: string | null;
  awayPlaceholder: string | null;
  tournamentId: string;
  slug: string;
}

/**
 * Rappel « match dans 15 minutes » aux appareils qui suivent le tournoi ou
 * l'une des équipes (préférence « coup d'envoi »). Lancé par le worker toutes
 * les minutes.
 */
@Injectable()
export class MatchRemindersService {
  private readonly logger = new Logger('Rappels');

  constructor(
    private readonly prisma: PrismaService,
    private readonly push: PushService,
    private readonly clock: Clock,
  ) {}

  /** Rappels envoyés pour les matchs qui commencent dans les 15 minutes. */
  async sweep(): Promise<number> {
    const now = this.clock.now();
    const until = new Date(now.getTime() + REMINDER_LEAD_MS);
    // Réservation et lecture en une requête : deux balayages qui se croisent
    // (redémarrage du worker) ne rappellent pas deux fois le même match. Un
    // match replanifié change d'horaire et redevient à rappeler.
    const due = await this.prisma.$queryRaw<DueMatch[]>`
      UPDATE match AS m
      SET reminder_sent_for = m.starts_at
      FROM tournament AS t
      WHERE t.id = m.tournament_id
        AND t.status::text IN (${Prisma.join([...REMINDED_STATUSES])})
        AND t.hidden_at IS NULL
        AND m.status = 'SCHEDULED'
        AND m.starts_at > ${now}
        AND m.starts_at <= ${until}
        AND m.reminder_sent_for IS DISTINCT FROM m.starts_at
        AND (m.home_team_code IS NOT NULL OR m.away_team_code IS NOT NULL)
      RETURNING m.id, m.code, m.field,
        m.starts_at AS "startsAt",
        m.home_team_code AS "homeTeamCode",
        m.away_team_code AS "awayTeamCode",
        m.home_placeholder AS "homePlaceholder",
        m.away_placeholder AS "awayPlaceholder",
        m.tournament_id AS "tournamentId",
        t.slug`;
    if (due.length === 0) {
      return 0;
    }
    const names = await this.teamNames(due);
    for (const match of due) {
      const home = names.get(teamKey(match.tournamentId, match.homeTeamCode));
      const away = names.get(teamKey(match.tournamentId, match.awayTeamCode));
      const minutes = Math.max(
        1,
        Math.round((match.startsAt.getTime() - now.getTime()) / 60_000),
      );
      await this.push.notify({
        kind: 'soon',
        tournamentSlug: match.slug,
        matchCode: match.code,
        homeTeam: match.homeTeamCode,
        awayTeam: match.awayTeamCode,
        title: `Match dans ${minutes} min`,
        body: `${home ?? match.homePlaceholder ?? '?'} – ${away ?? match.awayPlaceholder ?? '?'} · ${match.field} · ${parisTime(match.startsAt).replace(':', ' h ')}`,
        // Une tâche par match et par horaire : un renvoi n'arrive qu'une fois.
        eventId: `soon-${match.id}-${match.startsAt.toISOString()}`,
      });
    }
    this.logger.log(`${due.length} rappel(s) de match envoyé(s)`);
    return due.length;
  }

  /** Noms des équipes des matchs, lus en une requête. */
  private async teamNames(due: DueMatch[]): Promise<Map<string, string>> {
    const pairs = due.flatMap((m) =>
      [m.homeTeamCode, m.awayTeamCode]
        .filter((code): code is string => code !== null)
        .map((code) => ({ tournamentId: m.tournamentId, code })),
    );
    const teams = await this.prisma.team.findMany({
      where: { OR: pairs },
      select: { tournamentId: true, code: true, name: true },
    });
    return new Map(
      teams.map((t) => [teamKey(t.tournamentId, t.code), t.name] as const),
    );
  }
}

function teamKey(tournamentId: string, code: string | null): string {
  return `${tournamentId}/${code ?? ''}`;
}
