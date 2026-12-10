import { REASON_LABEL, packLabel } from '../mail/templates.js';
import type { NotificationKind } from './notifications.schemas.js';

/**
 * Textes des notifications in-app, en français comme les emails : un titre
 * court (cloche) et une phrase (liste). Chaque fonction rend aussi la page
 * ouverte au clic.
 */
export interface NotificationContent {
  kind: NotificationKind;
  title: string;
  body: string;
  url: string;
  tournamentSlug: string | null;
}

const enc = encodeURIComponent;
const tournamentPage = (slug: string, tab = '') =>
  `/t/${enc(slug)}${tab ? `/${tab}` : ''}`;

interface TeamEvent {
  team: string;
  tournament: string;
  slug: string;
}

/** Responsable : inscription confirmée (directe, payée, ou place libérée). */
export function registrationConfirmed(
  info: TeamEvent & { fromWaitlist?: boolean },
): NotificationContent {
  return {
    kind: 'REGISTRATION_CONFIRMED',
    title: `${info.team} est inscrite`,
    body: info.fromWaitlist
      ? `Une place s’est libérée au ${info.tournament} : votre équipe est inscrite.`
      : `Inscription confirmée au ${info.tournament}.`,
    url: '/my-teams',
    tournamentSlug: info.slug,
  };
}

/** Responsable : place proposée depuis la liste d'attente, à payer avant l'échéance. */
export function waitlistOffer(
  info: TeamEvent & { dueDate: string },
): NotificationContent {
  return {
    kind: 'WAITLIST_OFFER',
    title: `Une place s’est libérée pour ${info.team}`,
    body: `${info.tournament} : payez votre place avant le ${info.dueDate}.`,
    url: '/my-teams',
    tournamentSlug: info.slug,
  };
}

/**
 * Responsable : paiement remboursé. `full` : tournoi complet à la réception
 * du paiement ; `duplicate` : second paiement ; `club` : remboursement passé
 * après une annulation par le club.
 */
export function refunded(
  info: TeamEvent & { amount: string; reason: 'full' | 'duplicate' | 'club' },
): NotificationContent {
  const why = {
    full: `Le ${info.tournament} est complet : votre paiement de ${info.amount} est remboursé.`,
    duplicate: `Paiement en double au ${info.tournament} : ${info.amount} remboursés.`,
    club: `Remboursement de ${info.amount} effectué (${info.tournament}).`,
  }[info.reason];
  return {
    kind: 'REFUNDED',
    title: `${info.team} : paiement remboursé`,
    body: `${why} Comptez 5 à 10 jours selon votre banque.`,
    url: '/my-teams',
    tournamentSlug: info.slug,
  };
}

/** Responsable : équipe retirée par l'organisateur. */
export function withdrawn(
  info: TeamEvent & { refund: string | null },
): NotificationContent {
  return {
    kind: 'WITHDRAWN',
    title: `Inscription de ${info.team} annulée`,
    body: info.refund
      ? `L’organisateur du ${info.tournament} a annulé l’inscription. ${info.refund} vous sont remboursés.`
      : `L’organisateur du ${info.tournament} a annulé l’inscription.`,
    url: '/my-teams',
    tournamentSlug: info.slug,
  };
}

/** Responsable : tournoi annulé par le club. */
export function tournamentCancelled(
  info: TeamEvent & { reason: string; refund: string | null },
): NotificationContent {
  const reason = info.reason.trim();
  return {
    kind: 'TOURNAMENT_CANCELLED',
    title: `${info.tournament} est annulé`,
    body: [
      reason
        ? `Motif : ${reason}`
        : 'Le club organisateur a annulé le tournoi.',
      info.refund ? `${info.refund} vous sont remboursés.` : '',
    ]
      .filter(Boolean)
      .join(' '),
    url: tournamentPage(info.slug),
    tournamentSlug: info.slug,
  };
}

/**
 * Responsable : convocation envoyée (`update` : planning modifié après un
 * premier envoi). `first` : premier match de l'équipe (« 9 h 00 · Terrain 1 »).
 */
export function convocation(
  info: TeamEvent & { date: string; first: string | null; update: boolean },
): NotificationContent {
  const first = info.first ? ` Premier match : ${info.first}.` : '';
  return info.update
    ? {
        kind: 'SCHEDULE_CHANGED',
        title: `Planning modifié : ${info.tournament}`,
        body: `Nouveaux horaires pour ${info.team}, le ${info.date}.${first}`,
        url: tournamentPage(info.slug, 'matches'),
        tournamentSlug: info.slug,
      }
    : {
        kind: 'CONVOCATION',
        title: `Convocation de ${info.team}`,
        body: `${info.tournament}, le ${info.date}.${first} Détails dans votre email.`,
        url: tournamentPage(info.slug, 'matches'),
        tournamentSlug: info.slug,
      };
}

const PLACE = { 1: '1re', 2: '2e', 3: '3e' } as const;

/** Responsable : récapitulatif du lendemain (résultats, podium, photos). */
export function teamRecap(
  info: TeamEvent & { place: 1 | 2 | 3 | null },
): NotificationContent {
  return {
    kind: 'TEAM_RECAP',
    title: `Récapitulatif : ${info.tournament}`,
    body: info.place
      ? `${info.team} termine ${PLACE[info.place]} ! Résultats, podium et photos.`
      : `Résultats de ${info.team}, podium et photos du tournoi.`,
    url: tournamentPage(info.slug, 'palmares'),
    tournamentSlug: info.slug,
  };
}

/** Club : nouvelle équipe inscrite, ou entrée en liste d'attente. */
export function newRegistration(
  info: TeamEvent & { waitlisted: boolean },
): NotificationContent {
  return {
    kind: 'NEW_REGISTRATION',
    title: info.waitlisted
      ? `Liste d’attente : ${info.team}`
      : `Nouvelle inscription : ${info.team}`,
    body: info.waitlisted
      ? `${info.team} rejoint la liste d’attente du ${info.tournament}.`
      : `${info.team} est inscrite au ${info.tournament}.`,
    url: `/organizer/t/${enc(info.slug)}/registrations`,
    tournamentSlug: info.slug,
  };
}

/** Club : pack partenaire réglé en ligne. */
export function sponsorPaid(info: {
  sponsor: string;
  tier: Parameters<typeof packLabel>[0];
  amount: string;
  tournament: string;
  slug: string;
}): NotificationContent {
  return {
    kind: 'SPONSOR_PAID',
    title: `Pack partenaire payé : ${info.sponsor}`,
    body: `${packLabel(info.tier)} · ${info.amount} · ${info.tournament}.`,
    url: `/organizer/sponsors?t=${enc(info.slug)}`,
    tournamentSlug: info.slug,
  };
}

/** Club : contenu public du tournoi signalé (la modération l'examine). */
export function reportReceived(info: {
  tournament: string;
  slug: string;
  reason: keyof typeof REASON_LABEL;
}): NotificationContent {
  return {
    kind: 'REPORT_RECEIVED',
    title: `Signalement : ${info.tournament}`,
    body: `Un contenu du tournoi a été signalé (${REASON_LABEL[info.reason]}). La modération de Tournoi Connect l’examine.`,
    url: tournamentPage(info.slug),
    tournamentSlug: info.slug,
  };
}
