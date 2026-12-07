import { z } from 'zod';
import { pageSchema } from '../common/pagination.js';

/** Événements enregistrés (voir NotificationKind dans le schéma Prisma). */
export const NOTIFICATION_KINDS = [
  'REGISTRATION_CONFIRMED',
  'WAITLIST_OFFER',
  'REFUNDED',
  'WITHDRAWN',
  'TOURNAMENT_CANCELLED',
  'CONVOCATION',
  'SCHEDULE_CHANGED',
  'TEAM_RECAP',
  'NEW_REGISTRATION',
  'SPONSOR_PAID',
  'REPORT_RECEIVED',
] as const;

export const notificationKindSchema = z.enum(NOTIFICATION_KINDS);

export const notificationSchema = z.object({
  id: z.string(),
  kind: notificationKindSchema,
  /** Titre et texte en français, générés par l'API. */
  title: z.string(),
  body: z.string(),
  /** Page de l'application ouverte au clic (chemin commençant par « / »). */
  url: z.string(),
  tournamentSlug: z.string().nullable(),
  createdAt: z.iso.datetime({ offset: true }),
  /** Date de lecture ; null tant que la notification n'est pas lue. */
  readAt: z.iso.datetime({ offset: true }).nullable(),
});

export const notificationPageSchema = pageSchema(notificationSchema);

export const unreadCountSchema = z.object({
  /** Notifications non lues du compte. */
  count: z.number().int().min(0),
});

/** Au plus 50 notifications marquées lues par requête (une page). */
export const MAX_READ_IDS = 50;

/**
 * Marquer lues des notifications précises (`ids`), ou toutes celles du
 * compte (`all: true`).
 */
export const markReadSchema = z.union([
  z
    .object({
      ids: z.array(z.string().min(1).max(64)).min(1).max(MAX_READ_IDS),
    })
    .strict(),
  z.object({ all: z.literal(true) }).strict(),
]);

export type NotificationKind = z.infer<typeof notificationKindSchema>;
export type NotificationView = z.infer<typeof notificationSchema>;
export type NotificationPage = z.infer<typeof notificationPageSchema>;
export type UnreadCount = z.infer<typeof unreadCountSchema>;
export type MarkRead = z.infer<typeof markReadSchema>;
