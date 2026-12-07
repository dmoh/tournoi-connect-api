import {
  FORFEIT_SCORE,
  type RankingRules,
  type Sport,
  type Tiebreaker,
} from '@dmoh/tournoi-connect-engine';
import type { TournamentFormat } from '../generated/prisma/enums.js';

/** Réglages du tournoi dont le modèle de règlement est tiré. */
export interface RegulationsSettings {
  name: string;
  organization: string;
  sport: Sport;
  format: TournamentFormat;
  categories: readonly string[];
  startsAt: Date;
  venue: { name: string; city: string };
  fieldCount: number;
  matchMinutes: number;
  breakMinutes: number;
  feeCents: number;
  /** Règles de classement en vigueur (celles du sport ou du club). */
  rules: RankingRules;
}

/** Retard toléré à l'appel d'un match, en minutes. */
export const LATE_TOLERANCE_MINUTES = 5;

const SPORT_LABEL: Record<Sport, string> = {
  football: 'football',
  handball: 'handball',
  basketball: 'basket-ball',
  volleyball: 'volley-ball',
  rugby: 'rugby',
};

/** Ce que compte le score, au pluriel et au singulier. */
const SCORE_UNIT: Record<Sport, [plural: string, singular: string]> = {
  football: ['buts', 'but'],
  handball: ['buts', 'but'],
  basketball: ['points', 'point'],
  volleyball: ['sets', 'set'],
  rugby: ['points', 'point'],
};

/** Match nul en phase à élimination directe. */
const KNOCKOUT_DRAW: Record<Sport, string> = {
  football: 'une séance de tirs au but désigne le vainqueur',
  handball: 'une séance de jets de 7 mètres désigne le vainqueur',
  basketball: 'une prolongation désigne le vainqueur',
  volleyball:
    'le match se joue en sets gagnants : il ne peut pas se terminer sur un nul',
  rugby:
    'le vainqueur est désigné selon les modalités annoncées par l’organisateur avant la compétition',
};

type TiebreakLabel = Tiebreaker | 'buchholz';

const TIEBREAKER_LABEL: Record<
  TiebreakLabel,
  (unit: [string, string]) => string
> = {
  buchholz: () => 'le Buchholz (total des points des adversaires rencontrés)',
  headToHead: () =>
    'les matchs entre les équipes à égalité (points, puis différence, puis total marqué dans ces seuls matchs)',
  difference: ([unit]) =>
    `la différence générale (${unit} marqués − encaissés)`,
  scored: ([unit]) => `le plus grand nombre de ${unit} marqués`,
  wins: () => 'le plus grand nombre de victoires',
  conceded: ([unit]) => `le plus petit nombre de ${unit} encaissés`,
};

const DAY = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const EUROS = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
});

const plural = (n: number, singular: string, pluralForm = `${singular}s`) =>
  `${n} ${n > 1 ? pluralForm : singular}`;

/** Échappe ce que le markdown limité interpréterait dans un réglage saisi. */
const literal = (value: string) => value.replace(/([*[\]\\#])/g, '\\$1');

function formatSection(s: RegulationsSettings): string[] {
  const draw = KNOCKOUT_DRAW[s.sport];
  switch (s.format) {
    case 'SINGLE_GROUP':
      return [
        'Toutes les équipes se rencontrent une fois, dans une poule unique. Le classement final est celui de la poule.',
      ];
    case 'GROUPS_KNOCKOUT':
      return [
        'Le tournoi se joue en deux phases :',
        '',
        '- une phase de poules, où chaque équipe rencontre les autres équipes de sa poule ;',
        '- une phase finale à élimination directe, entre les équipes qualifiées à l’issue des poules.',
        '',
        `En phase finale, en cas d’égalité à la fin du temps réglementaire, ${draw}.`,
      ];
    case 'KNOCKOUT':
      return [
        `Le tournoi se joue à élimination directe : l’équipe qui perd un match est éliminée. En cas d’égalité à la fin du temps réglementaire, ${draw}.`,
      ];
    case 'SWISS':
      return [
        'Le tournoi se joue au système suisse : à chaque ronde, chaque équipe rencontre une équipe au bilan proche du sien, en évitant autant que possible d’affronter deux fois la même équipe. Une équipe sans adversaire lors d’une ronde est exempte et compte une victoire.',
      ];
  }
}

function rankingSection(s: RegulationsSettings): string[] {
  const unit = SCORE_UNIT[s.sport];
  const { points, losingBonus } = s.rules;
  // Le système suisse départage d'abord au Buchholz, puis par les critères
  // du tournoi (moteur : computeSwissStandings).
  const tiebreakers: TiebreakLabel[] = [
    ...(s.format === 'SWISS' ? (['buchholz'] as const) : []),
    ...s.rules.tiebreakers,
  ];
  const lines = [
    'Chaque match rapporte :',
    '',
    `- victoire : ${plural(points.win, 'point')} ;`,
    `- match nul : ${plural(points.draw, 'point')} ;`,
    `- défaite : ${plural(points.loss, 'point')}.`,
    '',
  ];
  if (losingBonus) {
    lines.push(
      `Une défaite par ${plural(losingBonus.margin, unit[1], unit[0])} d’écart ou moins rapporte ${plural(losingBonus.points, 'point')} de bonus.`,
      '',
    );
  }
  if (tiebreakers.length > 0) {
    lines.push(
      'En cas d’égalité de points, les équipes sont départagées, dans cet ordre, par :',
      '',
      ...tiebreakers.map(
        (t, i) =>
          `${i + 1}. ${TIEBREAKER_LABEL[t](unit)}${i === tiebreakers.length - 1 ? '.' : ' ;'}`,
      ),
      '',
      'Si l’égalité persiste, l’ordre alphabétique du nom des équipes s’applique.',
    );
  } else {
    lines.push(
      'En cas d’égalité de points, l’ordre alphabétique du nom des équipes s’applique.',
    );
  }
  return lines;
}

function forfeitScore(sport: Sport): string {
  const score = FORFEIT_SCORE[sport];
  return sport === 'volleyball'
    ? `${score} sets à 0`
    : `${score} à 0 (${plural(score, SCORE_UNIT[sport][1], SCORE_UNIT[sport][0])})`;
}

/**
 * Modèle de règlement, en markdown limité (titres, listes, gras), tiré des
 * seuls réglages du tournoi : les mêmes réglages donnent toujours le même
 * texte. Proposé tant que le club n'a pas enregistré le sien, et point de
 * départ de son édition. Les conditions de désistement et de remboursement
 * reprennent celles des CGV.
 */
export function regulationsTemplate(s: RegulationsSettings): string {
  const categories = s.categories.map(literal).join(', ');
  const fields = plural(s.fieldCount, 'terrain');
  const fee =
    s.feeCents > 0
      ? `Le droit d’inscription est de **${EUROS.format(s.feeCents / 100)} par équipe**, auquel s’ajoutent les frais de service de la plateforme Tournoi Connect, affichés avant le paiement.`
      : 'L’inscription est **gratuite**.';
  const refund =
    s.feeCents > 0
      ? [
          '- **Désistement d’une équipe** : la demande est adressée au club organisateur, qui décide d’un éventuel remboursement. S’il l’accorde, le montant payé est rendu en totalité (droit d’inscription et frais de service).',
          '- **Annulation du tournoi par le club** : le droit d’inscription et les frais de service sont remboursés en totalité, sans démarche de l’équipe.',
        ]
      : [
          '- **Désistement d’une équipe** : prévenez le club organisateur au plus tôt, pour libérer la place à une équipe en liste d’attente.',
          '- **Annulation du tournoi par le club** : les équipes inscrites sont prévenues par email.',
        ];

  return [
    `# Règlement du tournoi « ${literal(s.name)} »`,
    '',
    '## 1. Organisation',
    '',
    `Le tournoi « ${literal(s.name)} » est organisé par **${literal(s.organization)}**. Il se déroule le ${DAY.format(s.startsAt)} à ${literal(s.venue.name)}, ${literal(s.venue.city)}.`,
    '',
    `Sport : ${SPORT_LABEL[s.sport]}.${categories ? ` Catégories : ${categories}.` : ''}`,
    '',
    'Chaque responsable d’équipe accepte le présent règlement en inscrivant son équipe, et le fait respecter par ses joueurs et ses accompagnateurs.',
    '',
    '## 2. Format de la compétition',
    '',
    ...formatSection(s),
    '',
    `Les matchs se jouent sur ${fields}. Le programme (terrains et horaires) est publié sur la page du tournoi et peut évoluer le jour même : seule la version en ligne fait foi.`,
    '',
    '## 3. Durée des matchs',
    '',
    `Chaque match dure **${plural(s.matchMinutes, 'minute')}**, sans prolongation sauf mention contraire. ${s.breakMinutes > 0 ? `Un battement de ${plural(s.breakMinutes, 'minute')} sépare deux matchs sur un même terrain.` : 'Les matchs s’enchaînent sans battement sur un même terrain.'}`,
    '',
    '## 4. Classement',
    '',
    ...rankingSection(s),
    '',
    '## 5. Forfait',
    '',
    `Une équipe absente ou qui ne peut aligner un effectif suffisant au coup d’envoi perd le match par forfait, sur le score de ${forfeitScore(s.sport)}. Une équipe déclarée forfait pour le tournoi perd tous ses matchs restants sur ce même score.`,
    '',
    '## 6. Retard',
    '',
    `Les équipes signalent leur arrivée le jour du tournoi (lien reçu dans la convocation) et se présentent au terrain avant l’heure de leur match. Une équipe qui n’est pas prête **${plural(LATE_TOLERANCE_MINUTES, 'minute')}** après l’heure prévue peut être déclarée forfait pour ce match.`,
    '',
    '## 7. Arbitrage et comportement',
    '',
    'Les matchs sont arbitrés par les personnes désignées par le club organisateur. Leurs décisions sont sans appel.',
    '',
    'Tout comportement antisportif, violent ou discriminatoire, d’un joueur comme d’un accompagnateur, peut entraîner l’exclusion du joueur ou de l’équipe, sans remboursement.',
    '',
    '## 8. Inscription, désistement et remboursement',
    '',
    fee,
    '',
    ...refund,
    '',
    '## 9. Droit à l’image',
    '',
    'Des photos peuvent être prises pendant le tournoi et publiées sur sa page. Un participant, ou son représentant légal pour un mineur, qui ne souhaite pas y figurer le signale au club organisateur, qui retire la photo.',
    '',
    '## 10. Responsabilité',
    '',
    'Chaque joueur doit être couvert par une assurance (licence fédérale ou assurance personnelle). Les équipes mineures sont placées sous la responsabilité de leurs accompagnateurs. Le club organisateur décline toute responsabilité en cas de perte ou de vol.',
    '',
  ].join('\n');
}
