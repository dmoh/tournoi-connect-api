import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import { randomBytes } from 'node:crypto';
import { PUBLIC_CACHE_CONTROL } from '../src/common/public-cache.js';
import type { PrismaService } from '../src/database/prisma.service.js';
import { DEMO_NOW, createTestApp, login } from './setup-app.js';

/** Tournoi du club de démonstration, sans règlement enregistré. */
const OWN = 'challenge-u13-arve';
/** Tournoi d'un autre club, avec un règlement enregistré (version 1). */
const SAVED = 'tournoi-11-novembre-u15';

describe('Règlement du tournoi (e2e)', () => {
  let app: NestFastifyApplication;
  let prisma: PrismaService;
  let reset: () => Promise<void>;
  let owner = '';

  beforeAll(async () => {
    const ctx = await createTestApp();
    app = ctx.app;
    prisma = ctx.prisma;
    reset = ctx.reset;
  });
  beforeEach(async () => {
    await reset();
    owner = await login(app);
  });
  afterAll(() => app.close());

  const publicRegulations = (slug: string, headers = {}) =>
    app.inject({
      method: 'GET',
      url: `/api/v1/public/tournaments/${slug}/regulations`,
      headers,
    });
  const organizer = (
    method: 'GET' | 'PUT',
    slug: string,
    token: string,
    payload?: object,
    headers = {},
  ) =>
    app.inject({
      method,
      url: `/api/v1/organizer/tournaments/${slug}/regulations`,
      headers: token
        ? { authorization: `Bearer ${token}`, ...headers }
        : headers,
      ...(payload ? { payload } : {}),
    });

  describe('page publique', () => {
    it('sert le modèle généré tant que le club n’a rien enregistré', async () => {
      const res = await publicRegulations(OWN);
      expect(res.statusCode).toBe(200);
      const body = res.json();
      expect(body).toMatchObject({
        tournamentName: "Challenge U13 de l'Arve",
        generated: true,
        version: 0,
        updatedAt: null,
      });
      expect(body.text).toMatch(
        /^# Règlement du tournoi « Challenge U13 de l'Arve »/,
      );
      expect(body.text).toContain("organisé par **Étoile de l'Arve**");
      expect(body.text).toContain('- victoire : 3 points ;');
      expect(body.blocks[0]).toEqual({
        type: 'heading',
        level: 1,
        content: [{ text: "Règlement du tournoi « Challenge U13 de l'Arve »" }],
      });
      expect(body.blocks).toContainEqual({
        type: 'heading',
        level: 2,
        content: [{ text: '9. Droit à l’image' }],
      });
    });

    it('sert le règlement enregistré par le club, liens sûrs en blocs', async () => {
      const body = (await publicRegulations(SAVED)).json();
      expect(body).toMatchObject({
        generated: false,
        version: 1,
        updatedAt: '2026-10-20T16:00:00.000Z',
      });
      expect(body.text).toContain('# Règlement du Tournoi du 11-Novembre U15');
      expect(body.blocks).toContainEqual({
        type: 'paragraph',
        content: [
          {
            text: 'Des photos sont publiées sur la page du tournoi. Pour en retirer une : ',
          },
          {
            text: 'contact@stade-du-mont-blanc.example',
            href: 'mailto:contact@stade-du-mont-blanc.example',
          },
          { text: '.' },
        ],
      });
    });

    it('lit sans connexion, en cache court avec ETag (304 à la revalidation)', async () => {
      const first = await publicRegulations(OWN);
      expect(first.headers['cache-control']).toBe(PUBLIC_CACHE_CONTROL);
      expect(first.headers['set-cookie']).toBeUndefined();
      const etag = first.headers['etag'] as string;
      expect(etag).toMatch(/^"[\w-]+"$/);
      const again = await publicRegulations(OWN, { 'if-none-match': etag });
      expect(again.statusCode).toBe(304);
      expect(again.body).toBe('');
    });

    it('répond 404, sans cache, pour un tournoi inconnu, brouillon ou masqué', async () => {
      const unknown = await publicRegulations('tournoi-inconnu');
      expect(unknown.statusCode).toBe(404);
      expect(unknown.headers['content-type']).toContain(
        'application/problem+json',
      );
      expect(unknown.headers['cache-control']).toBeUndefined();

      await prisma.tournament.update({
        where: { slug: OWN },
        data: { status: 'DRAFT' },
      });
      expect((await publicRegulations(OWN)).statusCode).toBe(404);
      await prisma.tournament.update({
        where: { slug: SAVED },
        data: { hiddenAt: DEMO_NOW },
      });
      expect((await publicRegulations(SAVED)).statusCode).toBe(404);
    });
  });

  describe('espace organisateur', () => {
    it('montre le règlement et le modèle à un administrateur du club', async () => {
      const res = await organizer('GET', OWN, owner);
      expect(res.statusCode).toBe(200);
      const body = res.json();
      expect(body).toMatchObject({ generated: true, version: 0 });
      expect(body.template).toBe(body.text);

      const admin = await login(app, 'admin@example.org');
      expect((await organizer('GET', OWN, admin)).statusCode).toBe(200);
    });

    it('refuse sans connexion, cache aux bénévoles et aux autres clubs (404)', async () => {
      expect((await organizer('GET', OWN, '')).statusCode).toBe(401);
      const staff = await login(app, 'benevole@example.org');
      expect((await organizer('GET', OWN, staff)).statusCode).toBe(404);
      expect(
        (await organizer('PUT', OWN, staff, { text: 'Règlement' })).statusCode,
      ).toBe(404);
      expect((await organizer('GET', SAVED, owner)).statusCode).toBe(404);
      expect(
        (await organizer('PUT', SAVED, owner, { text: 'Règlement' }))
          .statusCode,
      ).toBe(404);
      expect(
        (await prisma.tournament.findUniqueOrThrow({ where: { slug: SAVED } }))
          .regulationsVersion,
      ).toBe(1);
    });

    it('enregistre, versionne chaque changement et revient au modèle', async () => {
      const text =
        '# Règlement\n\n**Matchs de 12 minutes.**\n\n<script>alert(1)</script>';
      const saved = await organizer('PUT', OWN, owner, { text: `  ${text}\n` });
      expect(saved.statusCode).toBe(200);
      expect(saved.json()).toMatchObject({
        text,
        generated: false,
        version: 1,
        updatedAt: DEMO_NOW.toISOString(),
      });
      expect(saved.json().template).toMatch(/^# Règlement du tournoi/);
      // Le HTML saisi reste du texte.
      expect(saved.json().blocks).toEqual([
        { type: 'heading', level: 1, content: [{ text: 'Règlement' }] },
        {
          type: 'paragraph',
          content: [{ text: 'Matchs de 12 minutes.', strong: true }],
        },
        {
          type: 'paragraph',
          content: [{ text: '<script>alert(1)</script>' }],
        },
      ]);
      expect((await publicRegulations(OWN)).json()).toMatchObject({
        text,
        version: 1,
        generated: false,
      });

      // Même texte : la version ne bouge pas.
      const same = await organizer('PUT', OWN, owner, { text });
      expect(same.json().version).toBe(1);

      const admin = await login(app, 'admin@example.org');
      const edited = await organizer('PUT', OWN, admin, {
        text: `${text}\n\n- Forfait : 3-0.`,
      });
      expect(edited.json().version).toBe(2);

      const back = await organizer('PUT', OWN, owner, { text: null });
      expect(back.json()).toMatchObject({ generated: true, version: 3 });
      expect(back.json().text).toBe(back.json().template);
      expect((await publicRegulations(OWN)).json()).toMatchObject({
        generated: true,
        version: 3,
      });
      // Chaque version, le modèle du moment compris, est figée.
      const versions = await prisma.regulationsVersion.findMany({
        where: { tournament: { slug: OWN } },
        orderBy: { version: 'asc' },
      });
      expect(versions.map((v) => [v.version, v.text])).toEqual([
        [1, text],
        [2, `${text}\n\n- Forfait : 3-0.`],
        [3, back.json().template],
      ]);
    });

    it('refuse un texte vide, trop long ou mal formé (400)', async () => {
      for (const payload of [
        { text: '   ' },
        { text: 'a'.repeat(20_001) },
        { text: 42 },
        {},
      ]) {
        const res = await organizer('PUT', OWN, owner, payload);
        expect(res.statusCode, JSON.stringify(payload).slice(0, 40)).toBe(400);
      }
      expect(
        (await organizer('PUT', OWN, owner, { text: 'a'.repeat(20_000) }))
          .statusCode,
      ).toBe(200);
    });
  });

  describe('acceptation à l’inscription', () => {
    const form = {
      teamName: 'Les Aigles',
      club: '',
      managerName: 'Léa Martin',
      phone: '06 12 34 56 78',
      players: [{ firstName: 'Tom', lastName: 'Roux', number: '9' }],
      acceptRules: true,
    };
    const register = (token: string, payload: object = form) =>
      app.inject({
        method: 'POST',
        url: `/api/v1/tournaments/${SAVED}/registrations`,
        headers: {
          authorization: `Bearer ${token}`,
          'idempotency-key': randomBytes(8).toString('hex'),
        },
        payload,
      });

    beforeEach(async () => {
      // Tournoi gratuit : l'inscription est confirmée sans paiement.
      await prisma.tournament.update({
        where: { slug: SAVED },
        data: { feeCents: 0 },
      });
    });

    it('donne la version en vigueur sur le lien d’inscription', async () => {
      const invite = await app.inject({
        method: 'GET',
        url: `/api/v1/public/registrations/${SAVED}`,
      });
      expect(invite.json().regulationsVersion).toBe(1);
    });

    it('enregistre la date et la version acceptées, visibles du club', async () => {
      const lea = await login(app, 'lea@example.com');
      const created = await register(lea, { ...form, regulationsVersion: 1 });
      expect(created.statusCode, created.body).toBe(201);
      const stored = await prisma.registration.findUniqueOrThrow({
        where: { id: created.json<{ orderId: string }>().orderId },
      });
      expect(stored.regulationsAcceptedAt).toEqual(DEMO_NOW);
      expect(stored.regulationsVersion).toBe(1);

      const multi = await login(app, 'multi@example.org');
      const list = await app.inject({
        method: 'GET',
        url: `/api/v1/organizer/tournaments/${SAVED}/registrations`,
        headers: {
          authorization: `Bearer ${multi}`,
          'x-organization': 'stade-du-mont-blanc',
        },
      });
      expect(list.json().items).toEqual([
        expect.objectContaining({
          teamName: 'Les Aigles',
          regulations: { acceptedAt: DEMO_NOW.toISOString(), version: 1 },
        }),
      ]);
    });

    it('retient la version en vigueur sans version lue, le modèle compris', async () => {
      await prisma.tournament.update({
        where: { slug: SAVED },
        data: { regulationsText: null, regulationsVersion: 0 },
      });
      const lea = await login(app, 'lea@example.com');
      const created = await register(lea);
      expect(created.statusCode, created.body).toBe(201);
      const stored = await prisma.registration.findUniqueOrThrow({
        where: { id: created.json<{ orderId: string }>().orderId },
      });
      expect(stored.regulationsVersion).toBe(0);
      expect(stored.regulationsAcceptedAt).toEqual(DEMO_NOW);
    });

    it('refuse une inscription sur un règlement modifié depuis sa lecture (409)', async () => {
      await prisma.tournament.update({
        where: { slug: SAVED },
        data: { regulationsVersion: 2 },
      });
      const lea = await login(app, 'lea@example.com');
      const stale = await register(lea, { ...form, regulationsVersion: 1 });
      expect(stale.statusCode).toBe(409);
      expect(stale.json().detail).toContain('règlement');
      expect(
        await prisma.registration.count({
          where: { tournament: { slug: SAVED }, teamName: 'Les Aigles' },
        }),
      ).toBe(0);
      expect(
        (await register(lea, { ...form, regulationsVersion: 2 })).statusCode,
      ).toBe(201);
    });

    /** Texte figé d'une version, lu par un administrateur du club de SAVED. */
    const frozenVersion = async (version: number | string, token?: string) =>
      app.inject({
        method: 'GET',
        url: `/api/v1/organizer/tournaments/${SAVED}/regulations/versions/${version}`,
        headers: {
          authorization: `Bearer ${token ?? (await login(app, 'multi@example.org'))}`,
          'x-organization': 'stade-du-mont-blanc',
        },
      });

    it('retrouve le texte accepté en v1 après l’enregistrement d’une v2', async () => {
      const lea = await login(app, 'lea@example.com');
      const v1 = (await publicRegulations(SAVED)).json<{ text: string }>().text;
      expect(
        (await register(lea, { ...form, regulationsVersion: 1 })).statusCode,
      ).toBe(201);

      const multi = await login(app, 'multi@example.org');
      const saved = await app.inject({
        method: 'PUT',
        url: `/api/v1/organizer/tournaments/${SAVED}/regulations`,
        headers: {
          authorization: `Bearer ${multi}`,
          'x-organization': 'stade-du-mont-blanc',
        },
        payload: { text: '# Nouveau règlement\n\nAucun remboursement.' },
      });
      expect(saved.json().version).toBe(2);

      const accepted = await frozenVersion(1, multi);
      expect(accepted.statusCode, accepted.body).toBe(200);
      expect(accepted.json()).toMatchObject({
        version: 1,
        text: v1,
        createdAt: '2026-10-20T16:00:00.000Z',
      });
      expect(accepted.json().blocks[0]).toMatchObject({ type: 'heading' });
      expect((await frozenVersion(2, multi)).json().text).toBe(
        '# Nouveau règlement\n\nAucun remboursement.',
      );
      // Version jamais figée, invalide, ou tournoi d'un autre club.
      expect((await frozenVersion(3, multi)).statusCode).toBe(404);
      expect((await frozenVersion('x', multi)).statusCode).toBe(400);
      expect((await frozenVersion(1, owner)).statusCode).toBe(404);
    });

    it('fige le modèle à la première inscription ; modifié, il prend la version suivante', async () => {
      await prisma.tournament.update({
        where: { slug: SAVED },
        data: { regulationsText: null, regulationsVersion: 0 },
      });
      await prisma.regulationsVersion.deleteMany({
        where: { tournament: { slug: SAVED } },
      });
      const lea = await login(app, 'lea@example.com');
      const template = (await publicRegulations(SAVED)).json<{
        text: string;
      }>().text;
      expect(
        (await register(lea, { ...form, regulationsVersion: 0 })).statusCode,
      ).toBe(201);
      expect((await frozenVersion(0)).json().text).toBe(template);

      // Réglage modifié : le modèle change, donc sa version aussi.
      await prisma.tournament.update({
        where: { slug: SAVED },
        data: { matchMinutes: 25 },
      });
      const changed = (await publicRegulations(SAVED)).json();
      expect(changed).toMatchObject({ generated: true, version: 1 });
      expect(changed.text).toContain('**25 minutes**');
      const invite = await app.inject({
        method: 'GET',
        url: `/api/v1/public/registrations/${SAVED}`,
      });
      expect(invite.json().regulationsVersion).toBe(1);

      const tom = await login(app, 'tom@example.com');
      expect(
        (
          await register(tom, {
            ...form,
            teamName: 'Les Lynx',
            regulationsVersion: 0,
          })
        ).statusCode,
      ).toBe(409);
      expect(
        (
          await register(tom, {
            ...form,
            teamName: 'Les Lynx',
            regulationsVersion: 1,
          })
        ).statusCode,
      ).toBe(201);
      // La v0 garde le texte accepté par la première équipe.
      expect((await frozenVersion(0)).json().text).toBe(template);
      expect((await frozenVersion(1)).json().text).toBe(changed.text);
    });

    it('exige toujours l’acceptation du règlement (400)', async () => {
      const lea = await login(app, 'lea@example.com');
      expect(
        (await register(lea, { ...form, acceptRules: false })).statusCode,
      ).toBe(400);
      expect(
        (await register(lea, { ...form, regulationsVersion: -1 })).statusCode,
      ).toBe(400);
    });
  });
});
