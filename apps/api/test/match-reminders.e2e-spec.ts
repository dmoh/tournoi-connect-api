import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import type { PrismaService } from '../src/database/prisma.service.js';
import { MatchRemindersService } from '../src/push/match-reminders.service.js';
import { PushSender, type PushTarget } from '../src/push/push-sender.js';
import { createTestApp, DEMO_NOW } from './setup-app.js';

/** Faux service push : garde les notifications reçues par adresse. */
class FakePushSender {
  publicKey = 'BPublicKeyForTests';
  inbox = new Map<string, { title: string; body: string; url: string }[]>();
  send = vi.fn(
    (
      target: PushTarget,
      payload: { notification: Record<string, unknown> },
    ) => {
      const n = payload.notification as {
        title: string;
        body: string;
        data: { onActionClick: { default: { url: string } } };
      };
      const list = this.inbox.get(target.endpoint) ?? [];
      list.push({
        title: n.title,
        body: n.body,
        url: n.data.onActionClick.default.url,
      });
      this.inbox.set(target.endpoint, list);
      return Promise.resolve('sent' as const);
    },
  );
}

const minutes = (n: number) => new Date(DEMO_NOW.getTime() + n * 60_000);

describe('Rappels « match dans 15 minutes » (e2e)', () => {
  const sender = new FakePushSender();
  let app: NestFastifyApplication;
  let prisma: PrismaService;
  let reset: () => Promise<void>;
  let reminders: MatchRemindersService;

  beforeAll(async () => {
    const ctx = await createTestApp([
      { provide: PushSender, useValue: sender },
    ]);
    app = ctx.app;
    prisma = ctx.prisma;
    reset = ctx.reset;
    reminders = app.get(MatchRemindersService);
  });
  beforeEach(async () => {
    await reset();
    await prisma.pushSubscription.deleteMany();
    sender.inbox.clear();
    sender.send.mockClear();
  });
  afterAll(() => app.close());

  const keys = { p256dh: 'B'.repeat(87), auth: 'a'.repeat(22) };
  const subscribe = (
    endpoint: string,
    follows: { tournaments: string[]; teams: string[] },
    preferences = { kickoff: true, goals: true, results: true },
  ) =>
    app.inject({
      method: 'PUT',
      url: '/api/v1/push/subscriptions',
      payload: { endpoint, keys, follows, preferences },
    });

  /**
   * Un match à venir d'un tournoi qui se joue, ses deux équipes connues, placé
   * à `startsIn` minutes de l'horloge des tests ; les autres matchs à venir
   * sont repoussés d'une journée pour que seul celui-ci soit dans la fenêtre.
   */
  async function upcomingMatch(startsIn: number) {
    const match = await prisma.match.findFirstOrThrow({
      where: {
        status: 'SCHEDULED',
        homeTeamCode: { not: null },
        awayTeamCode: { not: null },
        tournament: {
          status: { in: ['REGISTRATION_CLOSED', 'IN_PROGRESS'] },
          hiddenAt: null,
        },
      },
      include: { tournament: { select: { slug: true } } },
      orderBy: { startsAt: 'asc' },
    });
    await prisma.match.updateMany({
      where: { status: 'SCHEDULED', id: { not: match.id } },
      data: { startsAt: minutes(24 * 60) },
    });
    await prisma.match.update({
      where: { id: match.id },
      data: { startsAt: minutes(startsIn) },
    });
    const teams = await prisma.team.findMany({
      where: {
        tournamentId: match.tournamentId,
        code: { in: [match.homeTeamCode!, match.awayTeamCode!] },
      },
    });
    const name = (code: string | null) =>
      teams.find((t) => t.code === code)!.name;
    return {
      ...match,
      slug: match.tournament.slug,
      home: name(match.homeTeamCode),
      away: name(match.awayTeamCode),
    };
  }

  it('prévient les suiveurs du tournoi et des équipes, une seule fois', async () => {
    const match = await upcomingMatch(12);
    await subscribe('https://fcm.googleapis.com/fcm/send/tournoi', {
      tournaments: [match.slug],
      teams: [],
    });
    await subscribe('https://fcm.googleapis.com/fcm/send/equipe', {
      tournaments: [],
      teams: [`${match.slug}/${match.homeTeamCode}`],
    });
    await subscribe('https://fcm.googleapis.com/fcm/send/ailleurs', {
      tournaments: ['un-autre-tournoi'],
      teams: [],
    });

    expect(await reminders.sweep()).toBe(1);
    const received = sender.inbox.get(
      'https://fcm.googleapis.com/fcm/send/tournoi',
    );
    expect(received).toEqual([
      {
        title: 'Match dans 12 min',
        body: expect.stringContaining(
          `${match.home} – ${match.away} · ${match.field} · `,
        ) as string,
        url: `/t/${match.slug}/m/${match.code}`,
      },
    ]);
    expect(
      sender.inbox.get('https://fcm.googleapis.com/fcm/send/equipe'),
    ).toHaveLength(1);
    expect(
      sender.inbox.has('https://fcm.googleapis.com/fcm/send/ailleurs'),
    ).toBe(false);

    // Balayage suivant : déjà rappelé, rien ne repart.
    expect(await reminders.sweep()).toBe(0);
    expect(sender.send).toHaveBeenCalledTimes(2);
  });

  it('rappelle de nouveau un match replanifié, à son nouvel horaire', async () => {
    const match = await upcomingMatch(10);
    await subscribe('https://fcm.googleapis.com/fcm/send/tournoi', {
      tournaments: [match.slug],
      teams: [],
    });
    expect(await reminders.sweep()).toBe(1);

    // Retard : l'organisateur décale le match de cinq minutes.
    await prisma.match.update({
      where: { id: match.id },
      data: { startsAt: minutes(15) },
    });
    expect(await reminders.sweep()).toBe(1);
    expect(
      sender.inbox
        .get('https://fcm.googleapis.com/fcm/send/tournoi')
        ?.map((n) => n.title),
    ).toEqual(['Match dans 10 min', 'Match dans 15 min']);
  });

  it('ne rappelle ni trop tôt, ni un match commencé, ni sans la préférence', async () => {
    const match = await upcomingMatch(16);
    await subscribe(
      'https://fcm.googleapis.com/fcm/send/sans-coup-envoi',
      { tournaments: [match.slug], teams: [] },
      { kickoff: false, goals: true, results: true },
    );
    await subscribe('https://fcm.googleapis.com/fcm/send/tournoi', {
      tournaments: [match.slug],
      teams: [],
    });

    // À 16 minutes : hors de la fenêtre.
    expect(await reminders.sweep()).toBe(0);

    // Commencé en avance : plus de rappel.
    await prisma.match.update({
      where: { id: match.id },
      data: { startsAt: minutes(5), status: 'LIVE' },
    });
    expect(await reminders.sweep()).toBe(0);

    // À l'heure prévue mais tournoi masqué par la modération : rien non plus.
    await prisma.match.update({
      where: { id: match.id },
      data: { status: 'SCHEDULED' },
    });
    await prisma.tournament.update({
      where: { slug: match.slug },
      data: { hiddenAt: DEMO_NOW },
    });
    expect(await reminders.sweep()).toBe(0);

    // Visible de nouveau : seul l'appareil qui veut le coup d'envoi est prévenu.
    await prisma.tournament.update({
      where: { slug: match.slug },
      data: { hiddenAt: null },
    });
    expect(await reminders.sweep()).toBe(1);
    expect(sender.send).toHaveBeenCalledTimes(1);
    expect(
      sender.inbox.has('https://fcm.googleapis.com/fcm/send/sans-coup-envoi'),
    ).toBe(false);
  });

  it('n’envoie rien pour un tournoi annulé', async () => {
    const match = await upcomingMatch(8);
    await prisma.tournament.update({
      where: { slug: match.slug },
      data: { status: 'CANCELLED', cancelledAt: DEMO_NOW },
    });
    await subscribe('https://fcm.googleapis.com/fcm/send/tournoi', {
      tournaments: [match.slug],
      teams: [],
    });
    expect(await reminders.sweep()).toBe(0);
    expect(sender.send).not.toHaveBeenCalled();
  });
});
