import { InjectQueue, Processor, WorkerHost } from '@nestjs/bullmq';
import type { OnApplicationBootstrap } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { REMINDER_QUEUE } from '../queue/queue.module.js';
import {
  MatchRemindersService,
  REMINDER_SWEEP_MS,
} from './match-reminders.service.js';

/** Identifiant de la planification : la redéclarer ne la duplique pas. */
export const REMINDER_SWEEP = 'match-reminder-sweep';

/** Rappels « match dans 15 minutes », cherchés toutes les minutes dans le worker. */
@Processor(REMINDER_QUEUE)
export class MatchRemindersProcessor
  extends WorkerHost
  implements OnApplicationBootstrap
{
  constructor(
    private readonly reminders: MatchRemindersService,
    @InjectQueue(REMINDER_QUEUE) private readonly queue: Queue,
  ) {
    super();
  }

  async onApplicationBootstrap(): Promise<void> {
    await this.queue.upsertJobScheduler(
      REMINDER_SWEEP,
      { every: REMINDER_SWEEP_MS },
      { name: 'sweep' },
    );
  }

  process(): Promise<number> {
    return this.reminders.sweep();
  }
}
