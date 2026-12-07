import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import { randomBytes } from 'node:crypto';
import type { PrismaService } from '../src/database/prisma.service.js';
import { MaintenanceService } from '../src/maintenance/maintenance.service.js';
import { DEMO_NOW, createTestApp, login } from './setup-app.js';

/** Tournoi du club « Stade du Mont-Blanc » (propriétaire : multi@example.org). */
const SLUG = 'tournoi-11-novembre-u15';
const CLUB = 'stade-du-mont-blanc';
const DAY = 24 * 60 * 60 * 1000;

interface Item {
  id: string;
  kind: string;
  title: string;
  body: string;
  url: string;
  tournamentSlug: string | null;
  createdAt: string;
  readAt: string | null;
}

describe('Notifications in-app (e2e)', () => {
  let app: NestFastifyApplication;
  let prisma: PrismaService;
  let reset: () => Promise<void>;

  beforeAll(async () => {
    const ctx = await createTestApp();
    app = ctx.app;
    prisma = ctx.prisma;
    reset = ctx.reset;
  });
  beforeEach(() => reset());
  afterAll(() => app.close());

  const as = (token: string) => ({ authorization: `Bearer ${token}` });
  const list = (token: string, query = '') =>
    app.inject({
      method: 'GET',
      url: `/api/v1/me/notifications${query}`,
      headers: as(token),
    });
  const items = async (token: string) =>
    (await list(token, '?limit=50')).json<{ items: Item[] }>().items;
  /**
   * Notifications d'un même instant (horloge figée des tests) : leur ordre
   * entre elles n'est pas fixé, on les compare triées par titre.
   */
  const byTitle = async (token: string) =>
    (await items(token)).sort((a, b) => a.title.localeCompare(b.title));
  const unread = async (token: string) =>
    (
      await app.inject({
        method: 'GET',
        url: '/api/v1/me/notifications/unread-count',
        headers: as(token),
      })
    ).json<{ count: number }>().count;
  const read = (token: string, payload: object) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/me/notifications/read',
      headers: as(token),
      payload,
    });

  it('liste les notifications du compte, plus récentes en tête, par pages', async () => {
    const orga = await login(app);
    const first = await list(orga, '?limit=2');
    expect(first.statusCode).toBe(200);
    const page = first.json<{ items: Item[]; nextCursor: string | null }>();
    expect(page.items.map((n) => n.kind)).toEqual([
      'REPORT_RECEIVED',
      'NEW_REGISTRATION',
    ]);
    expect(page.items[0]).toEqual({
      id: expect.any(String),
      kind: 'REPORT_RECEIVED',
      title: "Signalement : Challenge U13 de l'Arve",
      body: expect.stringContaining('publicité abusive'),
      url: '/t/challenge-u13-arve',
      tournamentSlug: 'challenge-u13-arve',
      createdAt: '2026-11-09T09:45:00.000Z',
      readAt: null,
    });
    expect(page.nextCursor).toEqual(expect.any(String));
    const second = (
      await list(orga, `?limit=2&cursor=${page.nextCursor}`)
    ).json<{ items: Item[]; nextCursor: string | null }>();
    expect(second.items.map((n) => n.kind)).toEqual(['SPONSOR_PAID']);
    expect(second.items[0]!.readAt).toBe('2026-10-25T08:00:00.000Z');
    expect(second.nextCursor).toBeNull();
    expect(await unread(orga)).toBe(2);

    expect((await list(orga, '?limit=51')).statusCode).toBe(400);
    expect((await list(orga, '?cursor=pas-un-curseur')).statusCode).toBe(400);
    const anonymous = await app.inject({
      method: 'GET',
      url: '/api/v1/me/notifications',
    });
    expect(anonymous.statusCode).toBe(401);
    expect(
      (
        await app.inject({
          method: 'GET',
          url: '/api/v1/me/notifications/unread-count',
        })
      ).statusCode,
    ).toBe(401);
  });

  it('marque lues les notifications du compte seulement (sinon 404)', async () => {
    const orga = await login(app);
    const spectator = await login(app, 'spectateur@example.org');
    const [report, registration, sponsor] = await items(orga);
    const own = await items(spectator);
    expect(own.map((n) => n.kind)).toEqual(['SCHEDULE_CHANGED', 'CONVOCATION']);

    // Une notification d'un autre compte : 404, et rien n'est marqué.
    const foreign = await read(spectator, { ids: [own[0]!.id, report!.id] });
    expect(foreign.statusCode).toBe(404);
    expect(foreign.headers['content-type']).toContain(
      'application/problem+json',
    );
    expect(await unread(spectator)).toBe(1);
    expect(await unread(orga)).toBe(2);
    expect((await read(orga, { ids: ['inconnue'] })).statusCode).toBe(404);

    const one = await read(orga, { ids: [report!.id, report!.id] });
    expect(one.statusCode).toBe(200);
    expect(one.json()).toEqual({ count: 1 });
    const after = await items(orga);
    expect(after[0]!.readAt).toBe(DEMO_NOW.toISOString());
    expect(after[1]!.readAt).toBeNull();

    // Relire n'avance pas la date de lecture ; « all » ne touche que ce compte.
    expect((await read(orga, { all: true })).json()).toEqual({ count: 0 });
    const all = await items(orga);
    expect(all.find((n) => n.id === registration!.id)!.readAt).toBe(
      DEMO_NOW.toISOString(),
    );
    expect(all.find((n) => n.id === sponsor!.id)!.readAt).toBe(
      '2026-10-25T08:00:00.000Z',
    );
    expect(await unread(spectator)).toBe(1);
    // L'admin du club garde ses propres notifications non lues.
    expect(await unread(await login(app, 'admin@example.org'))).toBe(2);

    for (const payload of [
      {},
      { ids: [] },
      { all: false },
      { ids: [report!.id], all: true },
      { ids: Array.from({ length: 51 }, (_, i) => `n${i}`) },
    ]) {
      expect((await read(orga, payload)).statusCode).toBe(400);
    }
    expect(
      (
        await app.inject({
          method: 'POST',
          url: '/api/v1/me/notifications/read',
          payload: { all: true },
        })
      ).statusCode,
    ).toBe(401);
  });

  describe('événements enregistrés', () => {
    const register = async (email: string, teamName: string) => {
      const token = await login(app, email);
      const response = await app.inject({
        method: 'POST',
        url: `/api/v1/tournaments/${SLUG}/registrations`,
        headers: {
          ...as(token),
          'idempotency-key': randomBytes(8).toString('hex'),
        },
        payload: {
          teamName,
          club: '',
          managerName: 'Responsable',
          phone: '06 12 34 56 78',
          players: [{ firstName: 'Tom', lastName: 'Roux', number: '9' }],
          acceptRules: true,
        },
      });
      expect(response.statusCode).toBe(201);
      return {
        token,
        ...response.json<{ orderId: string; status: string }>(),
      };
    };
    const organizer = async (url: string, payload: object) =>
      app.inject({
        method: 'POST',
        url: `/api/v1/organizer${url}`,
        headers: {
          ...as(await login(app, 'multi@example.org')),
          'x-organization': CLUB,
          'idempotency-key': randomBytes(8).toString('hex'),
        },
        payload,
      });

    beforeEach(async () => {
      // Tournoi gratuit, une seule place restante (10 équipes sur 11).
      await prisma.tournament.update({
        where: { slug: SLUG },
        data: { feeCents: 0, maxTeams: 11 },
      });
    });

    it('inscription, liste d’attente, désistement, promotion et annulation', async () => {
      const lea = await register('lea@example.com', 'Les Aigles d’Annecy');
      const marc = await register('marc@example.com', 'Marmottes de Megève');
      expect([lea.status, marc.status]).toEqual(['CONFIRMED', 'WAITLISTED']);
      expect(await items(lea.token)).toMatchObject([
        {
          kind: 'REGISTRATION_CONFIRMED',
          title: 'Les Aigles d’Annecy est inscrite',
          body: 'Inscription confirmée au Tournoi du 11-Novembre U15.',
          url: '/my-teams',
          tournamentSlug: SLUG,
          readAt: null,
        },
      ]);
      expect(await items(marc.token)).toEqual([]);
      const owner = await login(app, 'multi@example.org');
      expect(
        (await byTitle(owner)).map((n) => [n.kind, n.title, n.url]),
      ).toEqual([
        [
          'NEW_REGISTRATION',
          'Liste d’attente : Marmottes de Megève',
          `/organizer/t/${SLUG}/registrations`,
        ],
        [
          'NEW_REGISTRATION',
          'Nouvelle inscription : Les Aigles d’Annecy',
          `/organizer/t/${SLUG}/registrations`,
        ],
      ]);
      // Les membres d'un autre club ne sont pas prévenus.
      expect(
        (await items(await login(app, 'benevole@example.org'))).length,
      ).toBe(0);

      const withdrawn = await organizer(
        `/tournaments/${SLUG}/registrations/${lea.orderId}/withdraw`,
        { refund: false },
      );
      expect(withdrawn.statusCode).toBe(200);
      expect(await byTitle(lea.token)).toMatchObject([
        {
          kind: 'WITHDRAWN',
          title: 'Inscription de Les Aigles d’Annecy annulée',
          body: 'L’organisateur du Tournoi du 11-Novembre U15 a annulé l’inscription.',
        },
        { kind: 'REGISTRATION_CONFIRMED' },
      ]);
      // La place rendue confirme Marc (tournoi gratuit).
      expect(await items(marc.token)).toMatchObject([
        {
          kind: 'REGISTRATION_CONFIRMED',
          body: 'Une place s’est libérée au Tournoi du 11-Novembre U15 : votre équipe est inscrite.',
        },
      ]);
      expect((await byTitle(owner)).map((n) => n.title)).toEqual([
        'Liste d’attente : Marmottes de Megève',
        'Nouvelle inscription : Les Aigles d’Annecy',
        'Nouvelle inscription : Marmottes de Megève',
      ]);

      const cancelled = await organizer(`/tournaments/${SLUG}/cancel`, {
        reason: 'Terrains enneigés, aucune date de report possible.',
      });
      expect(cancelled.statusCode).toBe(200);
      expect(await byTitle(marc.token)).toMatchObject([
        { kind: 'REGISTRATION_CONFIRMED' },
        {
          kind: 'TOURNAMENT_CANCELLED',
          title: 'Tournoi du 11-Novembre U15 est annulé',
          body: 'Motif : Terrains enneigés, aucune date de report possible.',
          url: `/t/${SLUG}`,
        },
      ]);
      // Léa, déjà désistée, n'est pas prévenue une seconde fois.
      expect((await items(lea.token)).length).toBe(2);
      expect(await unread(marc.token)).toBe(2);
    });

    it('signalement : propriétaire et admins du club, sans le détail', async () => {
      const reported = await app.inject({
        method: 'POST',
        url: '/api/v1/public/tournaments/challenge-u13-arve/reports',
        payload: {
          reason: 'PRIVACY',
          details: 'Photo d’un joueur mineur.',
          contactEmail: 'temoin@example.com',
        },
      });
      expect(reported.statusCode).toBe(201);
      for (const email of ['orga@example.org', 'admin@example.org']) {
        // La plus récente (horloge des tests : 11 h 10, après la démo).
        const [latest] = await items(await login(app, email));
        expect(latest).toMatchObject({
          kind: 'REPORT_RECEIVED',
          body: expect.stringContaining('atteinte à la vie privée'),
        });
        expect(JSON.stringify(latest)).not.toContain('temoin@example.com');
        expect(JSON.stringify(latest)).not.toContain('mineur');
      }
      expect(
        (await items(await login(app, 'benevole@example.org'))).length,
      ).toBe(0);
    });
  });

  it('purge les notifications de plus de 90 jours et les exporte avec le compte', async () => {
    const orga = await login(app);
    const user = await prisma.user.findUniqueOrThrow({
      where: { email: 'orga@example.org' },
    });
    const old = (days: number) => ({
      userId: user.id,
      kind: 'NEW_REGISTRATION' as const,
      title: `Il y a ${days} jours`,
      body: '',
      url: '/organizer',
      eventKey: `old-${days}`,
      createdAt: new Date(DEMO_NOW.getTime() - days * DAY),
    });
    await prisma.notification.createMany({ data: [old(91), old(89)] });

    const report = await app.get(MaintenanceService).purge();
    expect(report.notifications).toBe(1);
    const titles = (await items(orga)).map((n) => n.title);
    expect(titles).toContain('Il y a 89 jours');
    expect(titles).not.toContain('Il y a 91 jours');

    const exported = await app.inject({
      method: 'GET',
      url: '/api/v1/me/export',
      headers: as(orga),
    });
    expect(
      exported
        .json<{ notifications: { kind: string }[] }>()
        .notifications.map((n) => n.kind),
    ).toEqual([
      'NEW_REGISTRATION',
      'SPONSOR_PAID',
      'NEW_REGISTRATION',
      'REPORT_RECEIVED',
    ]);
  });
});
