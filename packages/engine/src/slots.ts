/** Position d'un match dans le planning, après les déplacements demandés. */
export interface SlotState {
  code: string;
  /** Début (millisecondes depuis l'époque). */
  start: number;
  field: string;
  /** Codes des équipes connues (une place du tableau encore vide n'en a pas). */
  teams: readonly string[];
  /** Matchs qui doivent être terminés avant celui-ci (voir scheduleDependencies). */
  dependsOn: readonly string[];
}

export type SlotViolationKind =
  'unknownField' | 'fieldBusy' | 'teamBusy' | 'order';

export interface SlotViolation {
  kind: SlotViolationKind;
  /** Match déplacé en cause. */
  match: string;
  /** Match avec lequel il entre en conflit (null pour un terrain inconnu). */
  other: string | null;
}

const byCode = (a: string, b: string) =>
  a.localeCompare(b, 'fr', { numeric: true });

/**
 * Conflits « durs » d'un planning après déplacement : terrain inconnu,
 * terrain occupé, équipe à deux endroits, ordre poule → tableau. Un match
 * occupe [start, start + matchMinutes) : des matchs bout à bout ne sont pas
 * en conflit. Seules comptent les violations qui impliquent un match de
 * `moved` ; un défaut déjà présent ailleurs ne bloque pas. Pour chaque match
 * déplacé (trié par code), les violations sortent dans l'ordre terrain
 * inconnu, terrain occupé, équipe occupée, ordre. Fonction pure et
 * déterministe.
 */
export function slotViolations(
  after: readonly SlotState[],
  moved: ReadonlySet<string>,
  input: { matchMinutes: number; fields: readonly string[] },
): SlotViolation[] {
  const length = input.matchMinutes * 60_000;
  const fields = new Set(input.fields);
  const sorted = [...after].sort((a, b) => byCode(a.code, b.code));
  const states = new Map(sorted.map((s) => [s.code, s]));
  const overlaps = (a: SlotState, b: SlotState) =>
    a.start < b.start + length && b.start < a.start + length;
  const violations: SlotViolation[] = [];
  // Un conflit entre deux matchs déplacés n'est signalé qu'une fois.
  const seen = new Set<string>();
  const report = (kind: SlotViolationKind, match: string, other: string) => {
    const key = [kind, ...[match, other].sort(byCode)].join('|');
    if (!seen.has(key)) {
      seen.add(key);
      violations.push({ kind, match, other });
    }
  };

  for (const code of [...moved].sort(byCode)) {
    const match = states.get(code);
    if (!match) {
      continue;
    }
    if (!fields.has(match.field)) {
      violations.push({ kind: 'unknownField', match: code, other: null });
    }
    for (const other of sorted) {
      if (
        other.code !== code &&
        other.field === match.field &&
        overlaps(match, other)
      ) {
        report('fieldBusy', code, other.code);
      }
    }
    for (const other of sorted) {
      if (
        other.code !== code &&
        overlaps(match, other) &&
        other.teams.some((team) => match.teams.includes(team))
      ) {
        report('teamBusy', code, other.code);
      }
    }
    for (const dependency of [...match.dependsOn].sort(byCode)) {
      const before = states.get(dependency);
      if (before && before.start + length > match.start) {
        report('order', code, dependency);
      }
    }
    for (const other of sorted) {
      if (
        other.dependsOn.includes(code) &&
        match.start + length > other.start
      ) {
        report('order', code, other.code);
      }
    }
  }
  return violations;
}

/**
 * Matchs dont chaque match dépend, d'après les origines de ses places :
 * « winner:X » et « loser:X » attendent X, « group:A:n » toute la poule A.
 * Une place sans origine (poule, système suisse) n'attend rien. Chaque liste
 * est dédupliquée et triée par code.
 */
export function scheduleDependencies(
  matches: readonly {
    code: string;
    group: string | null;
    homeSource: string | null;
    awaySource: string | null;
  }[],
): Map<string, string[]> {
  const groups = new Map<string, string[]>();
  for (const match of matches) {
    if (match.group !== null) {
      groups.set(match.group, [...(groups.get(match.group) ?? []), match.code]);
    }
  }
  const result = new Map<string, string[]>();
  for (const match of matches) {
    const dependencies = new Set<string>();
    for (const source of [match.homeSource, match.awaySource]) {
      if (!source) {
        continue;
      }
      const [kind, ref] = source.split(':');
      if (!ref) {
        continue;
      }
      if (kind === 'winner' || kind === 'loser') {
        dependencies.add(ref);
      } else if (kind === 'group') {
        for (const code of groups.get(ref) ?? []) {
          dependencies.add(code);
        }
      }
    }
    dependencies.delete(match.code);
    result.set(match.code, [...dependencies].sort(byCode));
  }
  return result;
}
