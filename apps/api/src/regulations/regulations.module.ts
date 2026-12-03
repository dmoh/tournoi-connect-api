import { Module } from '@nestjs/common';
import { OrganizerGuard } from '../organizer/organizer.guard.js';
import {
  OrganizerRegulationsController,
  PublicRegulationsController,
} from './regulations.controller.js';
import { RegulationsService } from './regulations.service.js';

@Module({
  controllers: [PublicRegulationsController, OrganizerRegulationsController],
  providers: [RegulationsService, OrganizerGuard],
})
export class RegulationsModule {}
