import { z } from 'zod';
import { pageQuerySchema, pageSchema } from '../common/pagination.js';
import { tournamentSummarySchema } from '../public/public.schemas.js';

export const playerSchema = z.object({
  firstName: z.string().trim().min(1).max(40),
  lastName: z.string().trim().min(1).max(40),
  /** Numéro de maillot, facultatif (« » ou 1 à 999). */
  number: z
    .string()
    .trim()
    .regex(/^\d{0,3}$/)
    .default(''),
});

/** Formulaire d'inscription (écran 08) ; l'email est celui du compte connecté. */
export const registerSchema = z.object({
  teamName: z.string().trim().min(2).max(60),
  club: z.string().trim().max(80).default(''),
  managerName: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(30),
  players: z.array(playerSchema).min(1).max(30),
  /** Règlement du tournoi accepté (enregistré avec sa version, preuve). */
  acceptRules: z.literal(true),
  /**
   * Version du règlement lue avant d'accepter (lien d'inscription) : si le
   * club l'a changé entre-temps, l'inscription est refusée (409) pour
   * relecture. Facultatif : sans elle, la version en vigueur est retenue.
   */
  regulationsVersion: z.number().int().min(0).optional(),
});

export const quoteSchema = z.object({
  feeCents: z.number().int(),
  /** Frais de service de la plateforme, payés par l'équipe. */
  serviceFeeCents: z.number().int(),
  totalCents: z.number().int(),
});

export const registrationInviteSchema = z.object({
  code: z.string(),
  tournament: tournamentSummarySchema,
  quote: quoteSchema,
  /** Inscriptions ouvertes (statut et date de clôture). */
  open: z.boolean(),
  /** Plus de place : une inscription part en liste d'attente. */
  full: z.boolean(),
  /** Gratuit, ou paiements activés par le club. */
  paymentsReady: z.boolean(),
  /**
   * Version du règlement en vigueur (0 : le modèle généré), à renvoyer avec
   * l'inscription ; le texte est sur /public/tournaments/:slug/regulations.
   */
  regulationsVersion: z.number().int(),
});

export const registrationStatusSchema = z.enum([
  'PENDING_PAYMENT',
  'CONFIRMED',
  'WAITLISTED',
  'EXPIRED',
  'CANCELLED',
]);

/**
 * Inscription annulée par le club : désistement ou tournoi annulé, montant
 * rendu (0 : sans remboursement) et date du remboursement chez Stripe.
 */
export const cancellationSchema = z.object({
  kind: z.enum(['WITHDRAWN', 'TOURNAMENT_CANCELLED']),
  at: z.iso.datetime({ offset: true }),
  refundCents: z.number().int(),
  /** Null tant que le remboursement n'est pas passé (quelques minutes). */
  refundedAt: z.iso.datetime({ offset: true }).nullable(),
});

export const registrationSchema = z.object({
  orderId: z.string(),
  code: z.string(),
  tournamentSlug: z.string(),
  tournamentName: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
  teamName: z.string(),
  status: registrationStatusSchema,
  quote: quoteSchema,
  waitlistPosition: z.number().int().optional(),
  /** Page de paiement Stripe, tant que la place est tenue. */
  checkoutUrl: z.url().optional(),
  /** Fin de la place tenue pendant le paiement. */
  expiresAt: z.iso.datetime({ offset: true }).optional(),
  /**
   * Place proposée depuis la liste d'attente : tenue jusqu'à cette date
   * limite de paiement (48 h). Absent pour une inscription directe.
   */
  paymentDueAt: z.iso.datetime({ offset: true }).optional(),
  cancellation: cancellationSchema.optional(),
  /**
   * Équipe inscrite à un tournoi à venir : son code, pour l'ajouter à
   * l'agenda (/t/:slug/agenda?team=, calendrier public de l'équipe).
   */
  teamCode: z.string().optional(),
  /** Jour J : lien d'arrivée de l'équipe (un appui), ouvert 4 h avant le début. */
  arrival: z
    .object({
      token: z.string(),
      open: z.boolean(),
      arrivedAt: z.iso.datetime({ offset: true }).nullable(),
    })
    .optional(),
  createdAt: z.iso.datetime({ offset: true }),
});

export const organizerRegistrationSchema = z.object({
  id: z.string(),
  teamName: z.string(),
  club: z.string(),
  managerName: z.string(),
  /** Vide quand le responsable a supprimé son compte. */
  email: z.string().nullable(),
  phone: z.string(),
  players: z.number().int(),
  status: registrationStatusSchema,
  totalCents: z.number().int(),
  /** Payée en ligne : un désistement peut la rembourser. */
  paid: z.boolean(),
  /** Rang dans la liste d'attente (WAITLISTED). */
  waitlistPosition: z.number().int().optional(),
  /** Place proposée depuis la liste d'attente : date limite du paiement. */
  paymentDueAt: z.iso.datetime({ offset: true }).optional(),
  cancellation: cancellationSchema.optional(),
  /**
   * Acceptation du règlement à l'inscription : date et version (0 : le
   * modèle généré) ; null pour une inscription antérieure au règlement.
   */
  regulations: z
    .object({
      acceptedAt: z.iso.datetime({ offset: true }),
      version: z.number().int(),
    })
    .nullable(),
  createdAt: z.iso.datetime({ offset: true }),
});

/** Mes équipes, plus récentes en tête (createdAt, id). */
export const registrationPageSchema = pageSchema(registrationSchema);

/** Tris du tableau des inscriptions ; « - » en tête : ordre décroissant. */
export const ORGANIZER_REGISTRATION_SORTS = [
  'createdAt',
  '-createdAt',
  'teamName',
  '-teamName',
] as const;

/**
 * Tableau des inscriptions (desktop) : tri et filtre de statut côté serveur,
 * dans l'URL. Le statut filtré est celui affiché (EXPIRED comprend les
 * paiements dont la place a expiré).
 */
export const organizerRegistrationsQuerySchema = pageQuerySchema.extend({
  sort: z.enum(ORGANIZER_REGISTRATION_SORTS).default('createdAt'),
  status: registrationStatusSchema.optional(),
});

export const organizerRegistrationPageSchema = pageSchema(
  organizerRegistrationSchema,
);

export const paymentsStatusSchema = z.object({
  /** Paiements configurés sur la plateforme (clé Stripe). */
  available: z.boolean(),
  /** Compte Stripe du club créé. */
  connected: z.boolean(),
  /** Le club peut encaisser (vérification Stripe terminée). */
  chargesEnabled: z.boolean(),
});

export const onboardingSchema = z.object({ url: z.url() });

export type Register = z.infer<typeof registerSchema>;
export type Quote = z.infer<typeof quoteSchema>;
export type RegistrationInvite = z.infer<typeof registrationInviteSchema>;
export type RegistrationView = z.infer<typeof registrationSchema>;
export type CancellationView = z.infer<typeof cancellationSchema>;
export type OrganizerRegistration = z.infer<typeof organizerRegistrationSchema>;
export type OrganizerRegistrationsQuery = z.infer<
  typeof organizerRegistrationsQuerySchema
>;
export type PaymentsStatus = z.infer<typeof paymentsStatusSchema>;
