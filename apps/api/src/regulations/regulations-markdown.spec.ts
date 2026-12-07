import {
  parseInline,
  parseRegulations,
  safeHref,
} from './regulations-markdown.js';

describe('parseRegulations', () => {
  it('lit titres, paragraphes et listes séparés par des lignes vides', () => {
    expect(
      parseRegulations(
        [
          '# Règlement',
          '## 1. Format',
          'Poules puis',
          'phase finale.',
          '',
          '- victoire : 3 points ;',
          '- nul : 1 point.',
          '1. confrontation directe',
          '2. différence',
          '#### Détail',
        ].join('\r\n'),
      ),
    ).toEqual([
      { type: 'heading', level: 1, content: [{ text: 'Règlement' }] },
      { type: 'heading', level: 2, content: [{ text: '1. Format' }] },
      { type: 'paragraph', content: [{ text: 'Poules puis phase finale.' }] },
      {
        type: 'list',
        ordered: false,
        items: [
          [{ text: 'victoire : 3 points ;' }],
          [{ text: 'nul : 1 point.' }],
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [[{ text: 'confrontation directe' }], [{ text: 'différence' }]],
      },
      { type: 'heading', level: 3, content: [{ text: 'Détail' }] },
    ]);
  });

  it('rattache une ligne indentée à l’élément de liste en cours', () => {
    expect(parseRegulations('- premier\n  suite\nparagraphe')).toEqual([
      { type: 'list', ordered: false, items: [[{ text: 'premier suite' }]] },
      { type: 'paragraph', content: [{ text: 'paragraphe' }] },
    ]);
  });

  it('laisse le HTML saisi en texte, sans l’interpréter', () => {
    expect(
      parseRegulations('<script>alert(1)</script>\n<img src=x onerror=y>'),
    ).toEqual([
      {
        type: 'paragraph',
        content: [{ text: '<script>alert(1)</script> <img src=x onerror=y>' }],
      },
    ]);
  });

  it('ignore les lignes vides et les titres sans texte', () => {
    expect(parseRegulations('\n\n#   \n\n')).toEqual([]);
    expect(parseRegulations('# Titre ##')).toEqual([
      { type: 'heading', level: 1, content: [{ text: 'Titre' }] },
    ]);
    expect(parseRegulations('# C#')).toEqual([
      { type: 'heading', level: 1, content: [{ text: 'C#' }] },
    ]);
  });
});

describe('parseInline', () => {
  it('lit le gras et les liens sûrs', () => {
    expect(
      parseInline(
        'Voir **le club** et [les CGV](https://tournoi-connect.fr/legal/cgv).',
      ),
    ).toEqual([
      { text: 'Voir ' },
      { text: 'le club', strong: true },
      { text: ' et ' },
      { text: 'les CGV', href: 'https://tournoi-connect.fr/legal/cgv' },
      { text: '.' },
    ]);
    expect(parseInline('**[écrire](mailto:club@example.org)**')).toEqual([
      { text: 'écrire', strong: true, href: 'mailto:club@example.org' },
    ]);
  });

  it('garde le texte d’un lien refusé et les marques non fermées', () => {
    // L'URL s'arrête à la première parenthèse fermante : il en reste une.
    expect(parseInline('[clic](javascript:alert(1))')).toEqual([
      { text: 'clic)' },
    ]);
    expect(parseInline('[site](data:text/html,x)')).toEqual([{ text: 'site' }]);
    expect(parseInline('3 ** 2 et [pas un lien')).toEqual([
      { text: '3 ** 2 et [pas un lien' },
    ]);
  });

  it('lit les échappements', () => {
    expect(parseInline('\\*\\*pas gras\\*\\* \\[x\\](y)')).toEqual([
      { text: '**pas gras** [x](y)' },
    ]);
  });
});

describe('safeHref', () => {
  it('accepte web, email et chemins du site, refuse le reste', () => {
    expect(safeHref('https://example.org/a')).toBe('https://example.org/a');
    expect(safeHref('HTTP://example.org')).toBe('HTTP://example.org');
    expect(safeHref('mailto:a@b.fr')).toBe('mailto:a@b.fr');
    expect(safeHref('/t/coupe/reglement')).toBe('/t/coupe/reglement');
    for (const bad of [
      'javascript:alert(1)',
      'JaVaScRiPt:alert(1)',
      'data:text/html,x',
      '//evil.example',
      'https://',
      'https://a b',
      'vbscript:x',
      'relatif',
      `https://e.org/${'a'.repeat(2001)}`,
    ]) {
      expect(safeHref(bad)).toBeNull();
    }
  });
});
