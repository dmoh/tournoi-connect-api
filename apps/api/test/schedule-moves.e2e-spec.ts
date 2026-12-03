import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import type { PrismaService } from '../src/database/prisma.service.js';
import { SCHEDULE_PROBLEMS } from '../src/organizer/organizer.schemas.js';
import { createTestApp, DEMO_NOW, login } from './setup-app.js';

const SLUG = 'challenge-u13-arve';
const URL = `/api/v1/organizer/tournaments/${SLUG}/schedule`;

type Position = { field: string; minutes: number };
const T1 = 'Terrain 1';
const T2 = 'Terrain 2';
const pos = (field: string, hh: number, mm = 0): Position => ({
  field,
  minutes: hh * 60 + mm,
});

interface Slot {
  match: string;
  field: string;
  minutes: number;
  day: string;
  status: string;
  movable: boolean;
  teams: string[];
  dependsOn: string[];
}

describe('Planning glisser-déposer (e2e)', () => {
  let app: NestFastifyApplication;
  let reset: () => Promise<void>;
  let prisma: PrismaService;
  let token = '';

  beforeAll(async () => {
    const ctx = await createTestApp();
    app = ctx.app;
    reset = ctx.reset;
    prisma = ctx.prisma;
  });
  beforeEach(async () => {
    await reset();
    token = await login(app);
  });
  afterAll(() => app.close());

  const get = (slug = SLUG, auth = token) =>
    app.inject({
      method: 'GET',
      url: `/api/v1/organizer/tournaments/${slug}/schedule`,
      headers: { authorization: `Bearer ${auth}` },
    });
  const patch = (payload: object, auth = token) =>
    app.inject({
      method: 'PATCH',
      url: URL,
      headers: { authorization: `Bearer ${auth}` },
      payload,
    });
  const move = (match: string, from: Position, to: Position) =>
    patch({ moves: [{ match, from, to }] });
  const dbMatch = (code: string) =>
    prisma.match.findFirstOrThrow({
      where: { code, tournament: { slug: SLUG } },
    });
  const changedAt = async () =>
    (await prisma.tournament.findUniqueOrThrow({ where: { slug: SLUG } }))
      .scheduleChangedAt;
  const expectProblem = (
    res: Awaited<ReturnType<typeof patch>>,
    status: number,
    detail: string,
  ) => {
    expect(res.statusCode).toBe(status);
    expect(res.headers['content-type']).toContain('application/problem+json');
    expect(res.json()).toMatchObject({ status, detail });
  };

  it('lit le planning tel qu’en base, jamais mis en cache', async () => {
    const res = await get();
    expect(res.statusCode).toBe(200);
    expect(res.headers['cache-control']).toBe('no-store');
    const view = res.json<{
      matchMinutes: number;
      breakMinutes: number;
      fields: string[];
      changedAt: string | null;
      slots: Slot[];
    }>();
    expect(view).toMatchObject({
      matchMinutes: 15,
      breakMinutes: 5,
      fields: [T1, T2],
      changedAt: null,
    });
    expect(view.slots.map((s) => s.match)).toEqual([
      'a1',
      'b1',
      'a2',
      'b2',
      'a3',
      'b3',
      'a4',
      'b4',
      'a5',
      'b5',
      'a6',
      'b6',
      'df1',
      'df2',
      'f',
    ]);
    const slot = (code: string) => view.slots.find((s) => s.match === code)!;
    expect(slot('a6')).toEqual({
      match: 'a6',
      field: T1,
      minutes: 11 * 60 + 30,
      day: '2026-11-09',
      status: 'SCHEDULED',
      movable: true,
      teams: ['rdg', 'adb'],
      dependsOn: [],
    });
    expect(slot('a5')).toMatchObject({ status: 'LIVE', movable: false });
    expect(slot('a1')).toMatchObject({ status: 'FINISHED', movable: false });
    expect(slot('df1')).toMatchObject({
      teams: [],
      dependsOn: [
        'a1',
        'a2',
        'a3',
        'a4',
        'a5',
        'a6',
        'b1',
        'b2',
        'b3',
        'b4',
        'b5',
        'b6',
      ],
    });
    expect(slot('f').dependsOn).toEqual(['df1', 'df2']);
  });

  it('cache le planning à un bénévole et à un autre club (404)', async () => {
    const staff = await login(app, 'benevole@example.org');
    expect((await get(SLUG, staff)).statusCode).toBe(404);
    expect(
      (
        await patch(
          { moves: [{ match: 'a6', from: pos(T1, 11, 30), to: pos(T1, 12) }] },
          staff,
        )
      ).statusCode,
    ).toBe(404);
    expect((await get('tournoi-11-novembre-u15')).statusCode).toBe(404);
  });

  it('déplace un match, pose scheduleChangedAt et renvoie la vue fraîche', async () => {
    const res = await move('a6', pos(T1, 11, 30), pos(T2, 12, 5));
    expect(res.statusCode).toBe(200);
    const view = res.json<{ changedAt: string; slots: Slot[] }>();
    expect(view.changedAt).toBe(DEMO_NOW.toISOString());
    expect(view.slots.find((s) => s.match === 'a6')).toMatchObject({
      field: T2,
      minutes: 12 * 60 + 5,
    });
    const moved = await dbMatch('a6');
    expect(moved.field).toBe(T2);
    // 12 h 05 à Paris (UTC+1 en novembre), le même jour.
    expect(moved.startsAt.toISOString()).toBe('2026-11-09T11:05:00.000Z');
    expect(await changedAt()).toEqual(DEMO_NOW);
  });

  it('une relance identique répond 200 sans rien réécrire', async () => {
    expect((await move('a6', pos(T1, 11, 30), pos(T1, 12))).statusCode).toBe(
      200,
    );
    // Marque : une réécriture reposerait scheduleChangedAt à l'horloge figée.
    const marker = new Date('2026-11-01T00:00:00Z');
    await prisma.tournament.update({
      where: { slug: SLUG },
      data: { scheduleChangedAt: marker },
    });
    const replay = await move('a6', pos(T1, 11, 30), pos(T1, 12));
    expect(replay.statusCode).toBe(200);
    expect(await changedAt()).toEqual(marker);
    expect((await dbMatch('a6')).startsAt.toISOString()).toBe(
      '2026-11-09T11:00:00.000Z',
    );
  });

  it('annule un déplacement : même route, origine et destination inversées', async () => {
    const origin = await dbMatch('a6');
    expect((await move('a6', pos(T1, 11, 30), pos(T2, 12))).statusCode).toBe(
      200,
    );
    expect((await move('a6', pos(T2, 12), pos(T1, 11, 30))).statusCode).toBe(
      200,
    );
    const back = await dbMatch('a6');
    expect(back.field).toBe(origin.field);
    expect(back.startsAt).toEqual(origin.startsAt);
  });

  it('échange deux matchs en une seule requête', async () => {
    const res = await patch({
      moves: [
        { match: 'a6', from: pos(T1, 11, 30), to: pos(T2, 11, 30) },
        { match: 'b6', from: pos(T2, 11, 30), to: pos(T1, 11, 30) },
      ],
    });
    expect(res.statusCode).toBe(200);
    expect((await dbMatch('a6')).field).toBe(T2);
    expect((await dbMatch('b6')).field).toBe(T1);
  });

  it('refuse une position `from` périmée (409)', async () => {
    expectProblem(
      await move('a6', pos(T1, 10), pos(T1, 12)),
      409,
      SCHEDULE_PROBLEMS.STALE,
    );
  });

  it('refuse un match commencé ou terminé (409)', async () => {
    expectProblem(
      await move('a5', pos(T1, 11), pos(T1, 13)),
      409,
      SCHEDULE_PROBLEMS.LOCKED,
    );
    expectProblem(
      await move('a1', pos(T1, 9), pos(T1, 13)),
      409,
      SCHEDULE_PROBLEMS.LOCKED,
    );
  });

  it('refuse un tournoi annulé (409)', async () => {
    await prisma.tournament.update({
      where: { slug: SLUG },
      data: { status: 'CANCELLED' },
    });
    expectProblem(
      await move('a6', pos(T1, 11, 30), pos(T1, 12)),
      409,
      SCHEDULE_PROBLEMS.CLOSED,
    );
    const view = (await get()).json<{ slots: Slot[] }>();
    expect(view.slots.every((s) => !s.movable)).toBe(true);
  });

  it('refuse un terrain occupé (422)', async () => {
    expectProblem(
      await move('a6', pos(T1, 11, 30), pos(T2, 11, 35)),
      422,
      SCHEDULE_PROBLEMS.FIELD_BUSY,
    );
    expect((await dbMatch('a6')).field).toBe(T1);
  });

  it('refuse une équipe qui joue déjà sur ce créneau (422)', async () => {
    const tournament = await prisma.tournament.findUniqueOrThrow({
      where: { slug: SLUG },
    });
    // Match amical de rdg sur le Terrain 2 à 12 h.
    await prisma.match.create({
      data: {
        tournamentId: tournament.id,
        code: 'x1',
        phase: 'groups',
        field: T2,
        startsAt: new Date('2026-11-09T12:00:00+01:00'),
        homeTeamCode: 'rdg',
        awayTeamCode: 'smb',
      },
    });
    expectProblem(
      await move('a6', pos(T1, 11, 30), pos(T1, 12, 5)),
      422,
      SCHEDULE_PROBLEMS.TEAM_BUSY,
    );
  });

  it('refuse une demi-finale avant la fin de sa poule (422)', async () => {
    // Créneau libre du Terrain 1 entre a5 (11 h) et a6 (11 h 30).
    expectProblem(
      await move('df1', pos(T1, 14), pos(T1, 11, 15)),
      422,
      SCHEDULE_PROBLEMS.ORDER,
    );
    // Et une poule après la demi-finale qui l'attend.
    expectProblem(
      await move('a6', pos(T1, 11, 30), pos(T1, 14, 30)),
      422,
      SCHEDULE_PROBLEMS.ORDER,
    );
  });

  it('refuse un terrain inconnu du tournoi (422)', async () => {
    expectProblem(
      await move('a6', pos(T1, 11, 30), pos('Terrain 9', 12)),
      422,
      SCHEDULE_PROBLEMS.UNKNOWN_FIELD,
    );
  });

  it('refuse un match qui finirait après minuit (422)', async () => {
    expectProblem(
      await move('a6', pos(T1, 11, 30), pos(T1, 23, 50)),
      422,
      SCHEDULE_PROBLEMS.OUT_OF_DAY,
    );
  });

  it('ne bloque pas sur un défaut préexistant qui n’implique pas le match déplacé', async () => {
    // df2 posée sur la finale (terrain et ordre) avant le déplacement.
    await prisma.match.updateMany({
      where: { code: 'df2', tournament: { slug: SLUG } },
      data: { field: T1, startsAt: new Date('2026-11-09T16:00:00+01:00') },
    });
    expect((await move('a6', pos(T1, 11, 30), pos(T1, 12))).statusCode).toBe(
      200,
    );
  });

  it('répond 404 pour un match inconnu', async () => {
    expect((await move('zz9', pos(T1, 10), pos(T1, 12))).statusCode).toBe(404);
  });

  it('sérialise deux déplacements simultanés vers le même créneau', async () => {
    const [first, second] = await Promise.all([
      move('a6', pos(T1, 11, 30), pos(T1, 12)),
      move('b6', pos(T2, 11, 30), pos(T1, 12)),
    ]);
    const statuses = [first.statusCode, second.statusCode].sort(
      (a, b) => a - b,
    );
    expect(statuses).toEqual([200, 422]);
    const refused = first.statusCode === 422 ? first : second;
    expect(refused.json()).toMatchObject({
      detail: SCHEDULE_PROBLEMS.FIELD_BUSY,
    });
    const atNoon = await prisma.match.count({
      where: {
        tournament: { slug: SLUG },
        field: T1,
        startsAt: new Date('2026-11-09T12:00:00+01:00'),
      },
    });
    expect(atNoon).toBe(1);
  });

  describe('publication (PUT) avec expectedChangedAt', () => {
    const put = (payload: object) =>
      app.inject({
        method: 'PUT',
        url: URL,
        headers: { authorization: `Bearer ${token}` },
        payload,
      });

    it('refuse une vue périmée (409) sans défaire le déplacement d’un autre', async () => {
      // A lit le planning (jamais changé), puis B déplace b6.
      const seen = (await get()).json<{ changedAt: string | null }>();
      expect(seen.changedAt).toBeNull();
      expect((await move('b6', pos(T2, 11, 30), pos(T2, 12))).statusCode).toBe(
        200,
      );
      // A publie sa vue d'avant : b6 reviendrait à 11 h 30 sans le refus.
      expectProblem(
        await put({
          expectedChangedAt: seen.changedAt,
          slots: [{ match: 'b6', ...pos(T2, 11, 30) }],
        }),
        409,
        SCHEDULE_PROBLEMS.STALE,
      );
      expect((await dbMatch('b6')).startsAt.toISOString()).toBe(
        '2026-11-09T11:00:00.000Z',
      );
    });

    it('publie quand la vue est à jour, et sans précondition (anciens clients)', async () => {
      expect((await move('b6', pos(T2, 11, 30), pos(T2, 12))).statusCode).toBe(
        200,
      );
      const fresh = (await get()).json<{ changedAt: string }>();
      expect(fresh.changedAt).toBe(DEMO_NOW.toISOString());
      const res = await put({
        expectedChangedAt: fresh.changedAt,
        slots: [{ match: 'b6', ...pos(T2, 12, 30) }],
      });
      expect(res.statusCode).toBe(200);
      expect(res.json()).toEqual({ updated: 1 });
      expect(
        (await put({ slots: [{ match: 'b6', ...pos(T2, 13) }] })).statusCode,
      ).toBe(200);
      expect((await dbMatch('b6')).startsAt.toISOString()).toBe(
        '2026-11-09T12:00:00.000Z',
      );
    });
  });

  it('valide la requête : un match une fois, 20 déplacements au plus (400)', async () => {
    const twice = await patch({
      moves: [
        { match: 'a6', from: pos(T1, 11, 30), to: pos(T1, 12) },
        { match: 'a6', from: pos(T1, 12), to: pos(T1, 12, 30) },
      ],
    });
    expect(twice.statusCode).toBe(400);
    const many = await patch({
      moves: Array.from({ length: 21 }, (_, i) => ({
        match: `m${i}`,
        from: pos(T1, 10),
        to: pos(T1, 12),
      })),
    });
    expect(many.statusCode).toBe(400);
    expect((await patch({ moves: [] })).statusCode).toBe(400);
  });
});
