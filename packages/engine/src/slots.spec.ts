import { describe, expect, it } from 'vitest';
import {
  scheduleDependencies,
  slotViolations,
  type SlotState,
} from './slots.js';

const MINUTE = 60_000;
const at = (hh: number, mm = 0) => (hh * 60 + mm) * MINUTE;
const slot = (
  code: string,
  start: number,
  field: string,
  teams: string[] = [],
  dependsOn: string[] = [],
): SlotState => ({ code, start, field, teams, dependsOn });

const input = { matchMinutes: 15, fields: ['Terrain 1', 'Terrain 2'] };

describe('slotViolations', () => {
  it('terrain occupé : un autre match chevauche sur le même terrain', () => {
    const after = [
      slot('a1', at(9), 'Terrain 1', ['x', 'y']),
      slot('a2', at(9, 10), 'Terrain 1', ['z', 'w']),
    ];
    expect(slotViolations(after, new Set(['a2']), input)).toEqual([
      { kind: 'fieldBusy', match: 'a2', other: 'a1' },
    ]);
  });

  it('accepte des matchs bout à bout sur le même terrain', () => {
    const after = [
      slot('a1', at(9), 'Terrain 1', ['x', 'y']),
      slot('a2', at(9, 15), 'Terrain 1', ['x', 'z']),
    ];
    expect(slotViolations(after, new Set(['a2']), input)).toEqual([]);
  });

  it('équipe en double : une équipe connue joue déjà sur ce créneau', () => {
    const after = [
      slot('a1', at(9), 'Terrain 1', ['x', 'y']),
      slot('a2', at(9, 5), 'Terrain 2', ['y', 'z']),
    ];
    expect(slotViolations(after, new Set(['a2']), input)).toEqual([
      { kind: 'teamBusy', match: 'a2', other: 'a1' },
    ]);
  });

  it('ignore les places sans équipe connue', () => {
    const after = [
      slot('df1', at(14), 'Terrain 1'),
      slot('df2', at(14), 'Terrain 2'),
    ];
    expect(slotViolations(after, new Set(['df2']), input)).toEqual([]);
  });

  it('ordre : un match ne commence pas avant la fin de ses dépendances', () => {
    const after = [
      slot('a1', at(11, 30), 'Terrain 1', ['x', 'y']),
      slot('df1', at(11, 40), 'Terrain 2', [], ['a1']),
    ];
    expect(slotViolations(after, new Set(['df1']), input)).toEqual([
      { kind: 'order', match: 'df1', other: 'a1' },
    ]);
    // Juste après la fin : accepté.
    const ok = [after[0]!, slot('df1', at(11, 45), 'Terrain 2', [], ['a1'])];
    expect(slotViolations(ok, new Set(['df1']), input)).toEqual([]);
  });

  it('ordre : une dépendance ne se joue pas après le match qui l’attend', () => {
    const after = [
      slot('a1', at(14, 30), 'Terrain 2', ['x', 'y']),
      slot('df1', at(14), 'Terrain 1', [], ['a1']),
    ];
    expect(slotViolations(after, new Set(['a1']), input)).toEqual([
      { kind: 'order', match: 'a1', other: 'df1' },
    ]);
  });

  it('ignore une violation préexistante qui n’implique pas le match déplacé', () => {
    const after = [
      // Deux matchs déjà en conflit sur le Terrain 1.
      slot('a1', at(9), 'Terrain 1', ['x', 'y']),
      slot('a2', at(9), 'Terrain 1', ['z', 'w']),
      slot('b1', at(10), 'Terrain 2', ['u', 'v']),
    ];
    expect(slotViolations(after, new Set(['b1']), input)).toEqual([]);
  });

  it('échange de deux matchs déplacés ensemble, sans faux positif', () => {
    const after = [
      slot('a6', at(11, 30), 'Terrain 2', ['r', 'd']),
      slot('b6', at(11, 30), 'Terrain 1', ['s', 'e']),
    ];
    expect(slotViolations(after, new Set(['a6', 'b6']), input)).toEqual([]);
  });

  it('signale une seule fois le conflit entre deux matchs déplacés', () => {
    const after = [
      slot('a6', at(12), 'Terrain 1', ['r', 'd']),
      slot('b6', at(12), 'Terrain 1', ['s', 'e']),
    ];
    expect(slotViolations(after, new Set(['b6', 'a6']), input)).toEqual([
      { kind: 'fieldBusy', match: 'a6', other: 'b6' },
    ]);
  });

  it('terrain inconnu du tournoi', () => {
    const after = [slot('a1', at(9), 'Terrain 9', ['x', 'y'])];
    expect(slotViolations(after, new Set(['a1']), input)).toEqual([
      { kind: 'unknownField', match: 'a1', other: null },
    ]);
  });

  it('trie par code et suit l’ordre terrain inconnu, terrain, équipe, ordre', () => {
    const after = [
      slot('a1', at(9), 'Terrain 1', ['x', 'y']),
      slot('a10', at(9), 'Terrain 1', ['x', 'z'], ['a1']),
      slot('a2', at(9), 'Terrain 9', ['w', 'v']),
    ];
    expect(slotViolations(after, new Set(['a10', 'a2']), input)).toEqual([
      { kind: 'unknownField', match: 'a2', other: null },
      { kind: 'fieldBusy', match: 'a10', other: 'a1' },
      { kind: 'teamBusy', match: 'a10', other: 'a1' },
      { kind: 'order', match: 'a10', other: 'a1' },
    ]);
  });
});

describe('scheduleDependencies', () => {
  it('poule entière pour un qualifié, match source pour un vainqueur ou un perdant', () => {
    const deps = scheduleDependencies([
      { code: 'a2', group: 'A', homeSource: null, awaySource: null },
      { code: 'a10', group: 'A', homeSource: null, awaySource: null },
      { code: 'a1', group: 'A', homeSource: null, awaySource: null },
      { code: 'b1', group: 'B', homeSource: null, awaySource: null },
      {
        code: 'df1',
        group: null,
        homeSource: 'group:A:1',
        awaySource: 'group:B:2',
      },
      {
        code: 'df2',
        group: null,
        homeSource: 'group:A:2',
        awaySource: 'group:A:1',
      },
      {
        code: 'f',
        group: null,
        homeSource: 'winner:df2',
        awaySource: 'winner:df1',
      },
      {
        code: 'pf',
        group: null,
        homeSource: 'loser:df1',
        awaySource: 'loser:df1',
      },
      { code: 's1', group: null, homeSource: null, awaySource: null },
    ]);
    expect(deps.get('a1')).toEqual([]);
    expect(deps.get('df1')).toEqual(['a1', 'a2', 'a10', 'b1']);
    expect(deps.get('df2')).toEqual(['a1', 'a2', 'a10']);
    expect(deps.get('f')).toEqual(['df1', 'df2']);
    expect(deps.get('pf')).toEqual(['df1']);
    expect(deps.get('s1')).toEqual([]);
  });
});
