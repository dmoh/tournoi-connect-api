import { NotFoundException } from '@nestjs/common';
import type { Clock } from '../common/clock.js';
import type { PrismaService } from '../database/prisma.service.js';
import {
  convocation,
  newRegistration,
  refunded,
  registrationConfirmed,
  reportReceived,
  sponsorPaid,
  teamRecap,
  tournamentCancelled,
  waitlistOffer,
  withdrawn,
} from './notification-texts.js';
import { markReadSchema } from './notifications.schemas.js';
import { NotificationsService } from './notifications.service.js';

const NOW = new Date('2026-11-09T10:10:00.000Z');
const event = {
  team: 'Racing du Giffre',
  tournament: "Challenge U13 de l'Arve",
  slug: 'challenge-u13-arve',
};

function setup() {
  const prisma = {
    notification: {
      createMany: vi.fn().mockResolvedValue({ count: 1 }),
      count: vi.fn().mockResolvedValue(0),
      updateMany: vi.fn().mockResolvedValue({ count: 0 }),
      findMany: vi.fn().mockResolvedValue([]),
    },
    membership: {
      findMany: vi
        .fn()
        .mockResolvedValue([{ userId: 'owner' }, { userId: 'admin' }]),
    },
  };
  const service = new NotificationsService(
    prisma as unknown as PrismaService,
    { now: () => new Date(NOW) } as Clock,
  );
  return { prisma, service };
}

describe('NotificationsService', () => {
  it('enregistre à l’heure de l’horloge et ignore un événement déjà enregistré', async () => {
    const { prisma, service } = setup();
    await service.record({
      ...registrationConfirmed(event),
      userId: 'u1',
      eventKey: 'r1-confirmed',
    });
    expect(prisma.notification.createMany).toHaveBeenCalledWith({
      data: [
        {
          userId: 'u1',
          kind: 'REGISTRATION_CONFIRMED',
          title: 'Racing du Giffre est inscrite',
          body: "Inscription confirmée au Challenge U13 de l'Arve.",
          url: '/my-teams',
          tournamentSlug: 'challenge-u13-arve',
          eventKey: 'r1-confirmed',
          createdAt: NOW,
        },
      ],
      skipDuplicates: true,
    });
  });

  it('n’écrit rien pour une liste vide et utilise la transaction fournie', async () => {
    const { prisma, service } = setup();
    expect(await service.record([])).toBe(0);
    expect(prisma.notification.createMany).not.toHaveBeenCalled();
    const tx = { notification: { createMany: vi.fn() } };
    tx.notification.createMany.mockResolvedValue({ count: 2 });
    const content = withdrawn({ ...event, refund: null });
    expect(
      await service.record(
        [
          { ...content, userId: 'a', eventKey: 'k' },
          { ...content, userId: 'b', eventKey: 'k' },
        ],
        tx as never,
      ),
    ).toBe(2);
    expect(prisma.notification.createMany).not.toHaveBeenCalled();
  });

  it('borne les textes stockés', async () => {
    const { prisma, service } = setup();
    await service.record({
      ...registrationConfirmed({ ...event, team: 'x'.repeat(400) }),
      userId: 'u1',
      eventKey: 'k',
    });
    const [row] = prisma.notification.createMany.mock.calls[0]![0].data;
    expect(row.title).toHaveLength(200);
    expect(row.title.endsWith('…')).toBe(true);
  });

  it('prévient propriétaires et admins du club', async () => {
    const { prisma, service } = setup();
    await service.recordForClub(
      'org1',
      newRegistration({ ...event, waitlisted: false }),
      'r1-confirmed',
    );
    expect(prisma.membership.findMany).toHaveBeenCalledWith({
      where: { organizationId: 'org1', role: { in: ['OWNER', 'ADMIN'] } },
      select: { userId: true },
    });
    const data = prisma.notification.createMany.mock.calls[0]![0].data;
    expect(data.map((d: { userId: string }) => d.userId)).toEqual([
      'owner',
      'admin',
    ]);
    expect(data[0].url).toBe('/organizer/t/challenge-u13-arve/registrations');
  });

  describe('inscription', () => {
    const tournament = {
      organizationId: 'org1',
      slug: event.slug,
      name: event.tournament,
    };
    const registration = {
      id: 'r1',
      managerId: 'manager',
      teamName: event.team,
    };

    it('confirmée : le responsable et le club', async () => {
      const { prisma, service } = setup();
      await service.recordRegistration(prisma as never, tournament, {
        ...registration,
        status: 'CONFIRMED',
      });
      const calls = prisma.notification.createMany.mock.calls.map(
        (c) => c[0].data,
      );
      expect(calls[0]).toMatchObject([
        { userId: 'manager', kind: 'REGISTRATION_CONFIRMED' },
      ]);
      expect(calls[1]).toMatchObject([
        { userId: 'owner', kind: 'NEW_REGISTRATION', eventKey: 'r1-confirmed' },
        { userId: 'admin', kind: 'NEW_REGISTRATION' },
      ]);
    });

    it('en liste d’attente : le club seulement ; en paiement : personne', async () => {
      const { prisma, service } = setup();
      await service.recordRegistration(prisma as never, tournament, {
        ...registration,
        status: 'WAITLISTED',
      });
      expect(prisma.notification.createMany).toHaveBeenCalledTimes(1);
      expect(
        prisma.notification.createMany.mock.calls[0]![0].data[0],
      ).toMatchObject({
        title: 'Liste d’attente : Racing du Giffre',
        eventKey: 'r1-waitlisted',
      });
      await service.recordRegistration(prisma as never, tournament, {
        ...registration,
        status: 'PENDING_PAYMENT',
      });
      expect(prisma.notification.createMany).toHaveBeenCalledTimes(1);
    });

    it('compte supprimé : seul le club est prévenu', async () => {
      const { prisma, service } = setup();
      await service.recordRegistration(prisma as never, tournament, {
        ...registration,
        managerId: null,
        status: 'CONFIRMED',
      });
      expect(prisma.notification.createMany).toHaveBeenCalledTimes(1);
    });
  });

  describe('lecture', () => {
    it('marque tout le compte, puis rend le compteur', async () => {
      const { prisma, service } = setup();
      expect(await service.markRead('u1', { all: true })).toEqual({
        count: 0,
      });
      expect(prisma.notification.updateMany).toHaveBeenCalledWith({
        where: { userId: 'u1', readAt: null },
        data: { readAt: NOW },
      });
    });

    it('refuse en 404 un identifiant qui n’est pas au compte, sans rien marquer', async () => {
      const { prisma, service } = setup();
      prisma.notification.count.mockResolvedValueOnce(1);
      await expect(
        service.markRead('u1', { ids: ['mine', 'other'] }),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(prisma.notification.updateMany).not.toHaveBeenCalled();
    });

    it('marque des identifiants précis (doublons tolérés), jamais deux fois', async () => {
      const { prisma, service } = setup();
      prisma.notification.count
        .mockResolvedValueOnce(1)
        .mockResolvedValueOnce(4);
      expect(await service.markRead('u1', { ids: ['a', 'a'] })).toEqual({
        count: 4,
      });
      expect(prisma.notification.updateMany).toHaveBeenCalledWith({
        where: { userId: 'u1', id: { in: ['a'] }, readAt: null },
        data: { readAt: NOW },
      });
    });

    it('valide le corps : ids (1 à 50) ou all, pas les deux', () => {
      expect(markReadSchema.safeParse({ all: true }).success).toBe(true);
      expect(markReadSchema.safeParse({ ids: ['a'] }).success).toBe(true);
      expect(markReadSchema.safeParse({ ids: [] }).success).toBe(false);
      expect(
        markReadSchema.safeParse({ ids: Array(51).fill('a') }).success,
      ).toBe(false);
      expect(markReadSchema.safeParse({ all: false }).success).toBe(false);
      expect(markReadSchema.safeParse({ ids: ['a'], all: true }).success).toBe(
        false,
      );
      expect(markReadSchema.safeParse({}).success).toBe(false);
    });
  });
});

describe('textes des notifications', () => {
  it('responsable : liens vers Mes équipes ou la page du tournoi', () => {
    expect(registrationConfirmed({ ...event, fromWaitlist: true }).body).toBe(
      "Une place s’est libérée au Challenge U13 de l'Arve : votre équipe est inscrite.",
    );
    expect(
      waitlistOffer({ ...event, dueDate: 'mercredi 11 novembre' }),
    ).toEqual({
      kind: 'WAITLIST_OFFER',
      title: 'Une place s’est libérée pour Racing du Giffre',
      body: "Challenge U13 de l'Arve : payez votre place avant le mercredi 11 novembre.",
      url: '/my-teams',
      tournamentSlug: 'challenge-u13-arve',
    });
    expect(
      refunded({ ...event, amount: '15,00 €', reason: 'full' }).body,
    ).toContain('est complet');
    expect(
      refunded({ ...event, amount: '15,00 €', reason: 'club' }).body,
    ).toContain('Remboursement de 15,00 € effectué');
    expect(withdrawn({ ...event, refund: '15,00 €' }).body).toContain(
      '15,00 € vous sont remboursés',
    );
    const cancelled = tournamentCancelled({
      ...event,
      reason: '  Terrains inondés ',
      refund: null,
    });
    expect(cancelled.body).toBe('Motif : Terrains inondés');
    expect(cancelled.url).toBe('/t/challenge-u13-arve');
    expect(
      tournamentCancelled({ ...event, reason: '', refund: '9,00 €' }).body,
    ).toBe(
      'Le club organisateur a annulé le tournoi. 9,00 € vous sont remboursés.',
    );
  });

  it('convocation, planning modifié et récapitulatif', () => {
    const info = {
      ...event,
      date: 'lundi 9 novembre',
      first: '9 h 00 · Terrain 2',
    };
    expect(convocation({ ...info, update: false })).toMatchObject({
      kind: 'CONVOCATION',
      url: '/t/challenge-u13-arve/matches',
    });
    expect(convocation({ ...info, update: true })).toMatchObject({
      kind: 'SCHEDULE_CHANGED',
      title: "Planning modifié : Challenge U13 de l'Arve",
    });
    expect(convocation({ ...info, first: null, update: true }).body).toBe(
      'Nouveaux horaires pour Racing du Giffre, le lundi 9 novembre.',
    );
    expect(teamRecap({ ...event, place: 2 }).body).toContain('termine 2e');
    expect(teamRecap({ ...event, place: null }).url).toBe(
      '/t/challenge-u13-arve/palmares',
    );
  });

  it('club : pack payé et signalement, sans détail du signalant', () => {
    expect(
      sponsorPaid({
        sponsor: 'Fromagerie des Aravis',
        tier: 'FIELD',
        amount: '90,00 €',
        tournament: event.tournament,
        slug: 'slug avec espace',
      }),
    ).toMatchObject({
      body: "Sponsor de terrain · 90,00 € · Challenge U13 de l'Arve.",
      url: '/organizer/sponsors?t=slug%20avec%20espace',
    });
    expect(
      reportReceived({
        tournament: event.tournament,
        slug: event.slug,
        reason: 'SPAM',
      }).body,
    ).toContain('publicité abusive ou arnaque');
  });
});
