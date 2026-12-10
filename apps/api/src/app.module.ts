import { Global, Module } from '@nestjs/common';
import { PlacesModule } from './places/places.module.js';
import { ConvocationsModule } from './convocations/convocations.module.js';
import { EditionsModule } from './editions/editions.module.js';
import { SponsorReportsModule } from './reports/sponsor-reports.module.js';
import { MatchdayModule } from './matchday/matchday.module.js';
import { InvoicesModule } from './invoices/invoices.module.js';
import { ConfigModule } from '@nestjs/config';
import { AccountModule } from './account/account.module.js';
import { AuthModule } from './auth/auth.module.js';
import { validateEnv } from './config/env.js';
import { Clock, SystemClock } from './common/clock.js';
import { DatabaseModule } from './database/database.module.js';
import { HealthModule } from './health/health.module.js';
import { BracketModule } from './bracket/bracket.module.js';
import { MailModule } from './mail/mail.module.js';
import {
  SponsorInvitesModule,
  SponsorshipsModule,
} from './sponsorships/sponsorships.module.js';
import { MediaModule } from './media/media.module.js';
import { MaintenanceModule } from './maintenance/maintenance.module.js';
import { DashboardModule } from './dashboard/dashboard.module.js';
import { PlatformModule } from './platform/platform.module.js';
import { ReferralsModule } from './referrals/referrals.module.js';
import { OrganizerModule } from './organizer/organizer.module.js';
import { ClubsModule } from './clubs/clubs.module.js';
import { RegistrationsModule } from './registrations/registrations.module.js';
import { RegulationsModule } from './regulations/regulations.module.js';
import { PushModule } from './push/push.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { PublicModule } from './public/public.module.js';
import { ReporterModule } from './reporter/reporter.module.js';
import { QueueModule } from './queue/queue.module.js';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    DatabaseModule,
    QueueModule.forRoot(),
    MailModule,
    SponsorInvitesModule,
    SponsorshipsModule,
    InvoicesModule,
    PlacesModule,
    ConvocationsModule,
    EditionsModule,
    SponsorReportsModule,
    MatchdayModule,
    BracketModule,
    MediaModule,
    AuthModule,
    AccountModule,
    HealthModule,
    PublicModule,
    OrganizerModule,
    ClubsModule,
    RegistrationsModule,
    RegulationsModule,
    PushModule,
    NotificationsModule,
    ReporterModule,
    MaintenanceModule,
    PlatformModule,
    ReferralsModule,
    DashboardModule,
  ],
  providers: [{ provide: Clock, useClass: SystemClock }],
  exports: [Clock],
})
export class AppModule {}
