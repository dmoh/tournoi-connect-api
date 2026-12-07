import { z } from 'zod';
import { pageSchema } from '../common/pagination.js';
import { rankingRulesSchema } from '../common/ranking-rules.schema.js';

export const tierSchema = z.enum(['GOLD', 'SILVER', 'BRONZE', 'FIELD']);
export const sponsorStatusSchema = z.enum(['PROSPECT', 'INVITED', 'PAID']);

export const sponsorRowSchema = z.object({
  id: z.string(),
  sponsorId: z.string(),
  name: z.string(),
  email: z.email().optional(),
  status: sponsorStatusSchema,
  tier: tierSchema,
  field: z.string().optional(),
  impressions: z.number().int(),
  clicks: z.number().int(),
  /** Payé en ligne par le sponsor (Stripe) ; faux s'il a été marqué payé à la main. */
  paidOnline: z.boolean(),
  /** Numéro de la facture du club pour ce pack, null tant qu'elle n'est pas émise. */
  invoiceNumber: z.string().nullable(),
  /** Adresse de facturation du sponsor connue (saisie en payant en ligne). */
  billingAddressKnown: z.boolean(),
  /** Bilan du partenariat envoyé le lendemain du tournoi (date), sinon null. */
  reportSentAt: z.iso.datetime({ offset: true }).nullable().optional(),
  /** SENT : bilan parti ; OPTED_OUT : partenaire désinscrit, rien n'est parti. */
  reportStatus: z.enum(['SENT', 'OPTED_OUT']).nullable().optional(),
  /** Pack payé : jeton de la page de bilan (/bilan/:token), à transmettre au partenaire. */
  reportToken: z.string().optional(),
});

/** Sponsor invité : son lien de paiement personnel, montré une seule fois. */
export const invitedSponsorSchema = sponsorRowSchema.extend({
  inviteUrl: z.url(),
  /** Le lien est parti par email (le sponsor a une adresse). */
  emailed: z.boolean(),
});

export const organizerSponsorsSchema = z.object({
  packages: z.array(
    z.object({
      tier: tierSchema,
      priceCents: z.number().int(),
      inventory: z.number().int(),
      /** Packs réservés (invités ou payés). */
      taken: z.number().int(),
    }),
  ),
  sponsors: z.array(sponsorRowSchema),
  /** Sponsors du club pas encore invités sur ce tournoi (jamais affichés d'office). */
  prospects: z.array(
    z.object({ id: z.string(), name: z.string(), email: z.email().optional() }),
  ),
});

export const inviteSponsorSchema = z
  .object({
    /** Sponsor du carnet (prospect du club), ou un nouveau sponsor par son nom. */
    sponsorId: z.string().min(1).optional(),
    name: z.string().trim().min(2).max(80).optional(),
    email: z.email().optional(),
    tier: tierSchema,
    field: z.string().trim().min(1).max(40).optional(),
  })
  .refine((v) => Boolean(v.sponsorId) !== Boolean(v.name), {
    message: 'Indiquer un sponsor du carnet ou le nom d’un nouveau sponsor.',
  })
  .refine((v) => v.tier !== 'FIELD' || Boolean(v.field), {
    message: 'Un sponsor de terrain précise son terrain.',
    path: ['field'],
  });

export const updateSponsorSchema = z.object({
  status: z.enum(['INVITED', 'PAID']),
});

export const createPostSchema = z
  .object({
    kind: z.enum(['announcement', 'poll']),
    title: z.string().trim().min(3).max(120),
    body: z.string().trim().max(1000).default(''),
    options: z.array(z.string().trim().min(1).max(60)).min(2).max(4).optional(),
  })
  .refine((v) => v.kind !== 'poll' || (v.options?.length ?? 0) >= 2, {
    message: 'Un sondage propose de 2 à 4 réponses.',
    path: ['options'],
  });

export const createdPostSchema = z.object({
  id: z.string(),
  publishedAt: z.iso.datetime({ offset: true }),
});

export type SponsorRow = z.infer<typeof sponsorRowSchema>;
export type InvitedSponsor = z.infer<typeof invitedSponsorSchema>;
export type OrganizerSponsors = z.infer<typeof organizerSponsorsSchema>;
export type InviteSponsor = z.infer<typeof inviteSponsorSchema>;
export type UpdateSponsor = z.infer<typeof updateSponsorSchema>;
export type CreatePost = z.infer<typeof createPostSchema>;
export type CreatedPost = z.infer<typeof createdPostSchema>;

export const sportSchema = z.enum([
  'football',
  'handball',
  'basketball',
  'volleyball',
  'rugby',
]);
export const formatSchema = z.enum([
  'single-group',
  'groups-knockout',
  'knockout',
  'swiss',
]);
const dateSchema = z.iso.date();
const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'HH:MM');

/** Tournoi de l'écran 01 « Tournois » (carte de l'organisateur). */
export const organizerTournamentSchema = z.object({
  slug: z.string(),
  name: z.string(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'IN_PROGRESS', 'CANCELLED']),
  startsAt: z.iso.datetime({ offset: true }),
  city: z.string(),
  teamCount: z.number().int(),
  maxTeams: z.number().int(),
  sport: sportSchema,
  venueName: z.string(),
  categories: z.array(z.string()),
  fields: z.number().int(),
  /** Édition suivante déjà préparée depuis ce tournoi (la plus récente). */
  nextEdition: z
    .object({ slug: z.string(), startsAt: z.iso.datetime({ offset: true }) })
    .nullable()
    .optional(),
  /** Récapitulatifs du lendemain envoyés à toutes les équipes (date), sinon null. */
  teamRecapsSentAt: z.iso.datetime({ offset: true }).nullable().optional(),
});

/**
 * Une catégorie par tournoi : toutes les équipes d'un tournoi partagent les
 * mêmes poules et le même tableau, plusieurs catégories s'y mélangeraient.
 * Les tournois déjà créés avec plusieurs catégories restent lisibles tels quels.
 */
export const ONE_CATEGORY_PER_TOURNAMENT =
  'Une catégorie par tournoi : créez un tournoi par catégorie.';

/**
 * Brouillon de l'assistant de création (écrans 02 à 05), publié d'un coup.
 * La ville arrive avec ses coordonnées (choisie dans la liste de la PWA),
 * pour la découverte par rayon.
 */
export const createTournamentSchema = z
  .object({
    name: z.string().trim().min(3).max(80),
    sport: sportSchema,
    date: dateSchema,
    startTime: timeSchema,
    endTime: timeSchema,
    venueName: z.string().trim().min(2).max(120),
    city: z.string().trim().min(2).max(80),
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    fields: z.number().int().min(1).max(20),
    outdoor: z.boolean(),
    /** Toujours un tableau (contrat de lecture inchangé), d'une seule valeur. */
    categories: z
      .array(z.string().trim().min(1).max(20))
      .min(1, 'Choisissez la catégorie du tournoi.')
      .max(1, ONE_CATEGORY_PER_TOURNAMENT),
    maxTeams: z.number().int().min(2).max(128),
    /** Prix par équipe en euros ; 0 = gratuit, 10 € minimum sinon (section 11). */
    feeEuros: z.number().min(0).max(500),
    registrationDeadline: dateSchema,
    format: formatSchema,
    matchMinutes: z.number().int().min(5).max(120),
    breakMinutes: z.number().int().min(0).max(60),
    /** Points et départages ; absents : les règles du sport. */
    rules: rankingRulesSchema.optional(),
    /**
     * Édition suivante d'un tournoi du club : le lien entre les éditions, et
     * l'invitation des responsables d'équipe de l'édition précédente.
     */
    previousEdition: z
      .object({
        slug: z.string().min(1).max(120),
        inviteTeams: z.boolean(),
        /** Proposer aux partenaires de l'édition précédente de renouveler leur pack. */
        renewSponsors: z.boolean().optional(),
      })
      .optional(),
  })
  .refine((v) => v.endTime > v.startTime, {
    message: 'La fin doit suivre le début.',
    path: ['endTime'],
  })
  .refine((v) => v.feeEuros === 0 || v.feeEuros >= 10, {
    message: '0 € (gratuit) ou 10 € minimum.',
    path: ['feeEuros'],
  })
  .refine((v) => v.registrationDeadline <= v.date, {
    message: 'La clôture doit précéder le tournoi.',
    path: ['registrationDeadline'],
  });

/**
 * Édition suivante préparée depuis un tournoi : les réglages de l'assistant,
 * date décalée de 52 semaines (même jour de la semaine), année du nom
 * avancée ; et ce que l'invitation toucherait.
 */
export const nextEditionSchema = z.object({
  draft: z.object({
    name: z.string(),
    sport: sportSchema,
    date: dateSchema,
    startTime: timeSchema,
    endTime: timeSchema,
    venueName: z.string(),
    city: z.string(),
    lat: z.number(),
    lng: z.number(),
    fields: z.number().int(),
    outdoor: z.boolean(),
    /**
     * Catégories du tournoi source, telles quelles. Une ancienne édition peut
     * en compter plusieurs : l'organisateur en choisit alors une, la création
     * refusant plus d'une catégorie (aucun choix fait à sa place).
     */
    categories: z.array(z.string()),
    maxTeams: z.number().int(),
    feeEuros: z.number(),
    registrationDeadline: dateSchema,
    format: formatSchema,
    matchMinutes: z.number().int(),
    breakMinutes: z.number().int(),
    rules: rankingRulesSchema.optional(),
  }),
  previous: z.object({
    slug: z.string(),
    name: z.string(),
    startsAt: z.iso.datetime({ offset: true }),
    /** Responsables d'équipe à inviter (adresses distinctes, désinscrits exclus). */
    teams: z.number().int(),
    /** Une autre édition a déjà invité ces équipes : pas de seconde invitation. */
    invited: z.boolean(),
    /** Partenaires de l'édition précédente (pack payé, adresse connue), à relancer. */
    sponsors: z.number().int(),
    /** Qui recevra la proposition : le pack le plus haut de chacun, frais compris. */
    partners: z.array(
      z.object({
        name: z.string(),
        tier: z.enum(['BRONZE', 'SILVER', 'GOLD', 'FIELD']),
        field: z.string().nullable(),
        totalCents: z.number().int(),
      }),
    ),
    /** Une autre édition a déjà relancé ces partenaires. */
    sponsorsRenewed: z.boolean(),
    /** Packs de l'édition précédente, repris tels quels par l'édition suivante. */
    packages: z.array(
      z.object({
        tier: z.enum(['BRONZE', 'SILVER', 'GOLD', 'FIELD']),
        priceCents: z.number().int(),
      }),
    ),
  }),
  /** Édition suivante déjà créée depuis ce tournoi (la plus récente). */
  existing: z.object({ slug: z.string(), name: z.string() }).nullable(),
});

/** Écran 01 paginé : les plus proches en premier (startsAt, id). */
export const organizerTournamentPageSchema = pageSchema(
  organizerTournamentSchema,
);

export type OrganizerTournament = z.infer<typeof organizerTournamentSchema>;
export type CreateTournament = z.infer<typeof createTournamentSchema>;
export type NextEdition = z.infer<typeof nextEditionSchema>;

/**
 * Planning publié depuis l'écran 07 : pour chaque match à venir, son terrain
 * et son heure de début en minutes depuis minuit (heure de Paris), le jour du
 * match restant le même.
 */
export const scheduleSchema = z.object({
  /**
   * `changedAt` de la vue sur laquelle le planning a été préparé (GET
   * …/schedule), null si elle n'en avait pas. Si le planning a changé depuis,
   * la publication est refusée (409) au lieu de défaire les changements des
   * autres. Absent : pas de comparaison (anciens clients).
   */
  expectedChangedAt: z.iso.datetime({ offset: true }).nullable().optional(),
  slots: z
    .array(
      z.object({
        /** Identifiant court du match (« a5 »). */
        match: z.string().min(1).max(20),
        field: z.string().trim().min(1).max(40),
        minutes: z
          .number()
          .int()
          .min(0)
          .max(24 * 60 - 1),
      }),
    )
    .min(1)
    .max(500),
});

export const scheduleResultSchema = z.object({
  /** Matchs dont l'heure ou le terrain a changé. */
  updated: z.number().int(),
});

export type Schedule = z.infer<typeof scheduleSchema>;
export type ScheduleResult = z.infer<typeof scheduleResultSchema>;

/** Créneau d'un match : terrain et heure de début en minutes depuis minuit (heure de Paris). */
const slotPositionSchema = z.object({
  field: z.string().trim().min(1).max(40),
  minutes: z
    .number()
    .int()
    .min(0)
    .max(24 * 60 - 1),
});

/**
 * Déplacements du planning par glisser-déposer : chaque match quitte `from`
 * (la position que l'écran a vue) pour `to`, le jour du match restant le
 * même. Une annulation est le même déplacement, origine et destination
 * inversées ; un échange de deux matchs part en une seule requête.
 */
export const scheduleMovesSchema = z.object({
  moves: z
    .array(
      z.object({
        /** Identifiant court du match (« a5 »). */
        match: z.string().min(1).max(20),
        from: slotPositionSchema,
        to: slotPositionSchema,
      }),
    )
    .min(1)
    .max(20)
    .refine(
      (moves) => new Set(moves.map((m) => m.match)).size === moves.length,
      'Un match ne figure qu’une fois.',
    ),
});

/** Planning d'un tournoi tel qu'en base, pour la grille de l'écran 07. */
export const scheduleViewSchema = z.object({
  matchMinutes: z.number().int(),
  breakMinutes: z.number().int(),
  /** Terrains des matchs et « Terrain 1 » à « Terrain N » du tournoi, triés. */
  fields: z.array(z.string()),
  /** Dernier changement du planning, sinon null. */
  changedAt: z.iso.datetime({ offset: true }).nullable(),
  /** Matchs triés par heure de début, puis par code. */
  slots: z.array(
    z.object({
      match: z.string(),
      field: z.string(),
      /** Heure de début en minutes depuis minuit, heure de Paris. */
      minutes: z.number().int(),
      /** Jour du match (AAAA-MM-JJ), heure de Paris. */
      day: z.string(),
      status: z.enum(['SCHEDULED', 'LIVE', 'FINISHED']),
      /** Match à venir d'un tournoi ni annulé, ni terminé, ni archivé. */
      movable: z.boolean(),
      /** Codes des équipes connues du match. */
      teams: z.array(z.string()),
      /** Matchs qui doivent être terminés avant celui-ci. */
      dependsOn: z.array(z.string()),
    }),
  ),
});

export type ScheduleMoves = z.infer<typeof scheduleMovesSchema>;
export type ScheduleView = z.infer<typeof scheduleViewSchema>;

/**
 * Détails problem+json des déplacements du planning, repris mot pour mot
 * par la PWA pour reconnaître chaque refus (statut et détail exacts).
 */
export const SCHEDULE_PROBLEMS = {
  STALE: 'Le planning a changé entre-temps : rechargez-le.',
  LOCKED: 'Un match commencé ou terminé ne change plus de créneau.',
  CLOSED: 'Ce tournoi est clos : son planning ne change plus.',
  FIELD_BUSY: 'Ce terrain est déjà occupé sur ce créneau.',
  TEAM_BUSY: 'Une équipe de ce match joue déjà sur ce créneau.',
  ORDER:
    'Ce match doit se jouer après les matchs dont il dépend et avant ceux qui en dépendent.',
  UNKNOWN_FIELD: 'Ce terrain n’existe pas dans ce tournoi.',
  OUT_OF_DAY: 'Le match doit finir avant minuit.',
} as const;
