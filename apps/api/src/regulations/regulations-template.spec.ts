import { SPORT_RULES } from '@dmoh/tournoi-connect-engine';
import { parseRegulations } from './regulations-markdown.js';
import {
  regulationsTemplate,
  type RegulationsSettings,
} from './regulations-template.js';
import { REGULATIONS_MAX_LENGTH } from './regulations.schemas.js';

const football: RegulationsSettings = {
  name: "Challenge U13 de l'Arve",
  organization: "Étoile de l'Arve",
  sport: 'football',
  format: 'GROUPS_KNOCKOUT',
  categories: ['U13'],
  startsAt: new Date('2026-11-09T09:00:00+01:00'),
  venue: { name: 'Stade des Esserts', city: 'Cluses' },
  fieldCount: 2,
  matchMinutes: 15,
  breakMinutes: 5,
  feeCents: 6000,
  rules: SPORT_RULES.football,
};

describe('regulationsTemplate', () => {
  it('donne toujours le même texte pour les mêmes réglages', () => {
    expect(regulationsTemplate(football)).toBe(
      regulationsTemplate({ ...football }),
    );
  });

  it('reprend les réglages : club, date, lieu, format, durée, terrains', () => {
    const text = regulationsTemplate(football);
    expect(text).toContain(
      "# Règlement du tournoi « Challenge U13 de l'Arve »",
    );
    expect(text).toContain("organisé par **Étoile de l'Arve**");
    expect(text).toContain(
      'le lundi 9 novembre 2026 à Stade des Esserts, Cluses',
    );
    expect(text).toContain('Sport : football. Catégories : U13.');
    expect(text).toContain('une phase de poules');
    expect(text).toContain('une séance de tirs au but désigne le vainqueur');
    expect(text).toContain('sur 2 terrains');
    expect(text).toContain('Chaque match dure **15 minutes**');
    expect(text).toContain('Un battement de 5 minutes');
  });

  it('écrit les points, l’ordre des départages et le forfait du sport', () => {
    const text = regulationsTemplate(football);
    expect(text).toContain('- victoire : 3 points ;');
    expect(text).toContain('- match nul : 1 point ;');
    expect(text).toContain('- défaite : 0 point.');
    expect(text).toMatch(
      /1\. les matchs entre les équipes à égalité.*\n2\. la différence générale \(buts marqués − encaissés\) ;\n3\. le plus grand nombre de buts marqués\./,
    );
    expect(text).toContain('sur le score de 3 à 0 (3 buts)');
  });

  it('suit les règles choisies par le club, bonus défensif compris', () => {
    const text = regulationsTemplate({
      ...football,
      sport: 'rugby',
      rules: {
        points: { win: 4, draw: 2, loss: 0 },
        losingBonus: { margin: 7, points: 1 },
        tiebreakers: ['difference'],
      },
    });
    expect(text).toContain('- victoire : 4 points ;');
    expect(text).toContain(
      'Une défaite par 7 points d’écart ou moins rapporte 1 point de bonus.',
    );
    expect(text).toContain(
      '1. la différence générale (points marqués − encaissés).',
    );
    expect(text).not.toMatch(/^2\. /m);
  });

  it('décrit chaque format et le nul des sports sans tirs au but', () => {
    expect(
      regulationsTemplate({ ...football, format: 'SINGLE_GROUP' }),
    ).toContain('poule unique');
    expect(regulationsTemplate({ ...football, format: 'SWISS' })).toContain(
      'système suisse',
    );
    const volley = regulationsTemplate({
      ...football,
      sport: 'volleyball',
      format: 'KNOCKOUT',
      rules: SPORT_RULES.volleyball,
    });
    expect(volley).toContain('élimination directe');
    expect(volley).toContain('il ne peut pas se terminer sur un nul');
    expect(volley).toContain('sur le score de 2 sets à 0');
    expect(volley).toContain('Sport : volley-ball.');
  });

  it('au système suisse, annonce le Buchholz avant les critères du tournoi', () => {
    const swiss = regulationsTemplate({ ...football, format: 'SWISS' });
    // Même ordre que computeSwissStandings : points, Buchholz, puis critères.
    expect(swiss).toMatch(
      /1\. le Buchholz \(total des points des adversaires rencontrés\) ;\n2\. les matchs entre les équipes à égalité/,
    );
    expect(swiss).toContain(
      'en évitant autant que possible d’affronter deux fois la même équipe',
    );
    expect(swiss).not.toContain('sans jamais');
    // Sans critère du club, le Buchholz départage quand même.
    const bare = regulationsTemplate({
      ...football,
      format: 'SWISS',
      rules: { ...SPORT_RULES.football, tiebreakers: [] },
    });
    expect(bare).toContain(
      '1. le Buchholz (total des points des adversaires rencontrés).',
    );
    expect(regulationsTemplate(football)).not.toContain('Buchholz');
  });

  it('reprend les conditions de remboursement des CGV, ou la gratuité', () => {
    const paid = regulationsTemplate(football);
    // Espace insécable avant le symbole (Intl fr-FR).
    expect(paid).toMatch(/\*\*60,00\s€ par équipe\*\*/);
    expect(paid).toContain('décide d’un éventuel remboursement');
    expect(paid).toContain(
      'le droit d’inscription et les frais de service sont remboursés en totalité',
    );
    const free = regulationsTemplate({ ...football, feeCents: 0 });
    expect(free).toContain('L’inscription est **gratuite**.');
    expect(free).not.toContain('frais de service');
  });

  it('couvre retard, arbitrage, droit à l’image et responsabilité', () => {
    const text = regulationsTemplate(football);
    for (const heading of [
      '## 5. Forfait',
      '## 6. Retard',
      '## 7. Arbitrage et comportement',
      '## 8. Inscription, désistement et remboursement',
      '## 9. Droit à l’image',
      '## 10. Responsabilité',
    ]) {
      expect(text).toContain(heading);
    }
    expect(text).toContain('**5 minutes** après l’heure prévue');
  });

  it('se lit en blocs : le nom saisi ne devient jamais du markdown', () => {
    const text = regulationsTemplate({
      ...football,
      name: '**Gras** [lien](javascript:alert(1)) #1',
      categories: [],
      breakMinutes: 0,
    });
    expect(text.length).toBeLessThan(REGULATIONS_MAX_LENGTH);
    expect(text).toContain('Les matchs s’enchaînent sans battement');
    expect(text).not.toContain('Catégories');
    const [title] = parseRegulations(text);
    expect(title).toEqual({
      type: 'heading',
      level: 1,
      content: [
        {
          text: 'Règlement du tournoi « **Gras** [lien](javascript:alert(1)) #1 »',
        },
      ],
    });
    const headings = parseRegulations(text).filter((b) => b.type === 'heading');
    expect(headings).toHaveLength(11);
  });
});
