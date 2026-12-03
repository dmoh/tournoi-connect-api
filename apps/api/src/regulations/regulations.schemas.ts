import { z } from 'zod';

/** Longueur maximale du règlement (markdown limité). */
export const REGULATIONS_MAX_LENGTH = 20_000;

const inlineSchema = z.object({
  text: z.string(),
  /** Texte en gras. */
  strong: z.literal(true).optional(),
  /** Lien sûr (https, http, mailto ou chemin du site). */
  href: z.string().optional(),
});

/**
 * Bloc du règlement lu depuis le markdown limité : la page l'affiche tel quel,
 * sans jamais interpréter de HTML.
 */
export const regulationsBlockSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('heading'),
    level: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    content: z.array(inlineSchema),
  }),
  z.object({
    type: z.literal('paragraph'),
    content: z.array(inlineSchema),
  }),
  z.object({
    type: z.literal('list'),
    ordered: z.boolean(),
    items: z.array(z.array(inlineSchema)),
  }),
]);

/** Règlement en vigueur : celui du club, sinon le modèle généré. */
export const regulationsSchema = z.object({
  /** Texte en markdown limité (titres, listes, gras, liens). */
  text: z.string(),
  /** Le même texte en blocs, à afficher sans HTML. */
  blocks: z.array(regulationsBlockSchema),
  /** Vrai : rien n'est enregistré, c'est le modèle tiré des réglages. */
  generated: z.boolean(),
  /** Version acceptée à l'inscription ; 0 : le modèle, jamais enregistré. */
  version: z.number().int(),
  /** Dernier enregistrement par le club, null pour le modèle jamais modifié. */
  updatedAt: z.iso.datetime({ offset: true }).nullable(),
});

/** Page publique du règlement. */
export const publicRegulationsSchema = regulationsSchema.extend({
  tournamentName: z.string(),
});

/** Écran organisateur : le règlement et le modèle, pour y revenir. */
export const organizerRegulationsSchema = regulationsSchema.extend({
  /** Modèle tiré des réglages actuels du tournoi. */
  template: z.string(),
});

/**
 * Enregistrement du règlement par le club ; null : revenir au modèle généré.
 * Un texte identique au texte enregistré ne change pas la version.
 */
export const saveRegulationsSchema = z.object({
  text: z.string().trim().min(1).max(REGULATIONS_MAX_LENGTH).nullable(),
});

export type RegulationsView = z.infer<typeof regulationsSchema>;
export type PublicRegulations = z.infer<typeof publicRegulationsSchema>;
export type OrganizerRegulations = z.infer<typeof organizerRegulationsSchema>;
export type SaveRegulations = z.infer<typeof saveRegulationsSchema>;
