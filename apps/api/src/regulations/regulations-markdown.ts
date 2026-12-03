/**
 * Markdown limité du règlement, lu en blocs structurés : titres (#, ##, ###),
 * paragraphes, listes à puces ou numérotées, gras (**…**) et liens
 * ([texte](https://…)). Rien d'autre n'est interprété : du HTML saisi reste du
 * texte, et un lien d'un autre protocole (javascript:, data:…) reste du texte.
 * La page publique affiche ces blocs sans jamais injecter de HTML.
 */

/** Segment de texte : gras ou lien éventuels. */
export interface RegulationsInline {
  text: string;
  strong?: true;
  href?: string;
}

export type RegulationsBlock =
  | { type: 'heading'; level: 1 | 2 | 3; content: RegulationsInline[] }
  | { type: 'paragraph'; content: RegulationsInline[] }
  | { type: 'list'; ordered: boolean; items: RegulationsInline[][] };

const HEADING = /^(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/;
const BULLET = /^\s{0,3}[-*+]\s+(.*)$/;
const ORDERED = /^\s{0,3}\d{1,3}[.)]\s+(.*)$/;
const ESCAPABLE = '\\*[]()#_-+.!`>';
const MAX_URL = 2000;

/** Liens acceptés : web, email, ou chemin du site (« /t/… »). */
export function safeHref(url: string): string | null {
  const trimmed = url.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_URL || /\s/.test(trimmed)) {
    return null;
  }
  if (/^https?:\/\/[^/]/i.test(trimmed) || /^mailto:[^/]/i.test(trimmed)) {
    return trimmed;
  }
  return /^\/(?!\/)/.test(trimmed) ? trimmed : null;
}

/** Ajoute un segment, fusionné au précédent s'il a la même mise en forme. */
function push(out: RegulationsInline[], span: RegulationsInline): void {
  if (span.text.length === 0) {
    return;
  }
  const last = out.at(-1);
  if (last && last.strong === span.strong && last.href === span.href) {
    last.text += span.text;
    return;
  }
  out.push({ ...span });
}

/** Texte d'une ligne : échappements, gras et liens (pas de gras imbriqué). */
export function parseInline(
  source: string,
  strong = false,
): RegulationsInline[] {
  const out: RegulationsInline[] = [];
  const plain = (text: string) =>
    push(out, strong ? { text, strong: true } : { text });
  let i = 0;
  while (i < source.length) {
    const char = source[i]!;
    if (char === '\\' && ESCAPABLE.includes(source[i + 1] ?? '')) {
      plain(source[i + 1]!);
      i += 2;
      continue;
    }
    if (!strong && source.startsWith('**', i)) {
      const end = source.indexOf('**', i + 2);
      if (end > i + 2) {
        for (const span of parseInline(source.slice(i + 2, end), true)) {
          push(out, span);
        }
        i = end + 2;
        continue;
      }
    }
    if (char === '[') {
      const close = source.indexOf('](', i + 1);
      const end = close === -1 ? -1 : source.indexOf(')', close + 2);
      if (close > i + 1 && end !== -1) {
        const href = safeHref(source.slice(close + 2, end));
        const label = source.slice(i + 1, close);
        if (href) {
          for (const span of parseInline(label, strong)) {
            push(out, { ...span, href });
          }
        } else {
          // Lien refusé : son texte seul reste.
          for (const span of parseInline(label, strong)) {
            push(out, span);
          }
        }
        i = end + 1;
        continue;
      }
    }
    plain(char);
    i += 1;
  }
  return out;
}

/** Lit le markdown limité en blocs ; une ligne vide sépare les blocs. */
export function parseRegulations(markdown: string): RegulationsBlock[] {
  const blocks: RegulationsBlock[] = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flush = () => {
    if (paragraph.length > 0) {
      const content = parseInline(paragraph.join(' '));
      if (content.length > 0) {
        blocks.push({ type: 'paragraph', content });
      }
      paragraph = [];
    }
    if (list) {
      const items = list.items
        .map((item) => parseInline(item))
        .filter((item) => item.length > 0);
      if (items.length > 0) {
        blocks.push({ type: 'list', ordered: list.ordered, items });
      }
      list = null;
    }
  };

  for (const raw of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.replace(/\t/g, '  ');
    if (line.trim().length === 0) {
      flush();
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      flush();
      const content = parseInline(heading[2]!);
      if (content.length > 0) {
        const level = Math.min(heading[1]!.length, 3) as 1 | 2 | 3;
        blocks.push({ type: 'heading', level, content });
      }
      continue;
    }
    const bullet = BULLET.exec(line);
    const ordered = bullet ? null : ORDERED.exec(line);
    const item = bullet ?? ordered;
    if (item) {
      const isOrdered = ordered !== null;
      if (paragraph.length > 0 || (list && list.ordered !== isOrdered)) {
        flush();
      }
      list ??= { ordered: isOrdered, items: [] };
      list.items.push(item[1]!.trim());
      continue;
    }
    if (list && /^\s+/.test(line)) {
      // Ligne indentée : suite de l'élément de liste en cours.
      const items = list.items;
      items[items.length - 1] = `${items.at(-1)!} ${line.trim()}`;
      continue;
    }
    if (list) {
      flush();
    }
    paragraph.push(line.trim());
  }
  flush();
  return blocks;
}
