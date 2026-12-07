import { Injectable, NotFoundException } from '@nestjs/common';
import { Clock } from '../common/clock.js';
import { keyset, type PageQuery } from '../common/pagination.js';
import { PrismaService } from '../database/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import {
  newRegistration,
  registrationConfirmed,
  type NotificationContent,
} from './notification-texts.js';
import type {
  MarkRead,
  NotificationPage,
  UnreadCount,
} from './notifications.schemas.js';

type Db = PrismaService | Prisma.TransactionClient;

/** Une notification à enregistrer pour un compte. */
export interface NotificationInput extends NotificationContent {
  userId: string;
  /**
   * Événement source (« <inscription>-confirmed ») : un second enregistrement
   * du même événement pour le même compte est ignoré (relance d'une tâche,
   * webhook rejoué).
   */
  eventKey: string;
}

/** Membres du club prévenus : ceux qui gèrent inscriptions, sponsors et page. */
export const CLUB_ROLES = ['OWNER', 'ADMIN'] as const;

/** Bornes des textes stockés (les noms viennent des clubs et des équipes). */
const MAX_TITLE = 200;
const MAX_BODY = 1000;
const MAX_KEY = 200;

const clip = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

/**
 * Notifications in-app des comptes connectés : historique, compteur des non
 * lues et lecture. L'enregistrement est une simple insertion, faite dans la
 * transaction de l'événement quand il y en a une, sinon là où part l'email
 * (souvent le worker) ; le doublon avec l'email ou le push est voulu.
 */
@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clock: Clock,
  ) {}

  /** Enregistre une ou plusieurs notifications ; rend le nombre de nouvelles. */
  async record(
    input: NotificationInput | readonly NotificationInput[],
    db: Db = this.prisma,
  ): Promise<number> {
    const list: readonly NotificationInput[] =
      'userId' in input ? [input] : input;
    if (list.length === 0) {
      return 0;
    }
    const createdAt = this.clock.now();
    const { count } = await db.notification.createMany({
      data: list.map((n) => ({
        userId: n.userId,
        kind: n.kind,
        title: clip(n.title, MAX_TITLE),
        body: clip(n.body, MAX_BODY),
        url: n.url,
        tournamentSlug: n.tournamentSlug,
        eventKey: clip(n.eventKey, MAX_KEY),
        createdAt,
      })),
      skipDuplicates: true,
    });
    return count;
  }

  /** Prévient les propriétaires et admins du club (CLUB_ROLES). */
  async recordForClub(
    organizationId: string,
    content: NotificationContent,
    eventKey: string,
    db: Db = this.prisma,
  ): Promise<number> {
    const members = await db.membership.findMany({
      where: { organizationId, role: { in: [...CLUB_ROLES] } },
      select: { userId: true },
    });
    return this.record(
      members.map((m) => ({ ...content, userId: m.userId, eventKey })),
      db,
    );
  }

  /**
   * Inscription confirmée (directe, payée ou promue) ou mise en liste
   * d'attente : le responsable (confirmée seulement) et le club sont prévenus.
   */
  async recordRegistration(
    db: Db,
    tournament: { organizationId: string; slug: string; name: string },
    registration: {
      id: string;
      managerId: string | null;
      teamName: string;
      status: string;
    },
    { fromWaitlist = false } = {},
  ): Promise<void> {
    const confirmed = registration.status === 'CONFIRMED';
    if (!confirmed && registration.status !== 'WAITLISTED') {
      return;
    }
    const event = {
      team: registration.teamName,
      tournament: tournament.name,
      slug: tournament.slug,
    };
    if (confirmed && registration.managerId) {
      await this.record(
        {
          ...registrationConfirmed({ ...event, fromWaitlist }),
          userId: registration.managerId,
          eventKey: `${registration.id}-confirmed`,
        },
        db,
      );
    }
    await this.recordForClub(
      tournament.organizationId,
      newRegistration({ ...event, waitlisted: !confirmed }),
      `${registration.id}-${confirmed ? 'confirmed' : 'waitlisted'}`,
      db,
    );
  }

  /** Notifications du compte, plus récentes en tête, paginées sur (createdAt, id). */
  async list(userId: string, query: PageQuery): Promise<NotificationPage> {
    const page = keyset(
      {
        scope: 'me:notifications',
        key: 'createdAt',
        kind: 'date',
        direction: 'desc',
      },
      query,
    );
    const rows = await this.prisma.notification.findMany({
      where: { userId, ...page.where },
      orderBy: page.orderBy,
      take: page.take,
    });
    return page.finish(rows, (n) => ({
      id: n.id,
      kind: n.kind,
      title: n.title,
      body: n.body,
      url: n.url,
      tournamentSlug: n.tournamentSlug,
      createdAt: n.createdAt.toISOString(),
      readAt: n.readAt?.toISOString() ?? null,
    }));
  }

  async unreadCount(userId: string): Promise<UnreadCount> {
    const count = await this.prisma.notification.count({
      where: { userId, readAt: null },
    });
    return { count };
  }

  /**
   * Marque lues des notifications du compte (toutes, ou celles de `ids`).
   * Un identifiant inconnu ou d'un autre compte : 404, rien n'est marqué.
   * Une notification déjà lue garde sa date de lecture.
   */
  async markRead(userId: string, input: MarkRead): Promise<UnreadCount> {
    const readAt = this.clock.now();
    if ('all' in input) {
      await this.prisma.notification.updateMany({
        where: { userId, readAt: null },
        data: { readAt },
      });
      return this.unreadCount(userId);
    }
    const ids = [...new Set(input.ids)];
    const owned = await this.prisma.notification.count({
      where: { userId, id: { in: ids } },
    });
    if (owned !== ids.length) {
      throw new NotFoundException('Notification introuvable.');
    }
    await this.prisma.notification.updateMany({
      where: { userId, id: { in: ids }, readAt: null },
      data: { readAt },
    });
    return this.unreadCount(userId);
  }
}
