import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthGuard, CurrentUser, type AuthUser } from '../auth/auth.guard.js';
import { openApi } from '../common/openapi-schema.js';
import { pageQuerySchema, type PageQuery } from '../common/pagination.js';
import {
  markReadSchema,
  notificationPageSchema,
  unreadCountSchema,
  type MarkRead,
  type NotificationPage,
  type UnreadCount,
} from './notifications.schemas.js';
import { NotificationsService } from './notifications.service.js';

/** Notifications in-app du compte connecté (cloche, page « Notifications »). */
@ApiTags('notifications')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ description: 'Connexion requise' })
@UseGuards(AuthGuard)
@Controller('me/notifications')
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Get()
  @ApiOperation({
    summary:
      'Notifications du compte, plus récentes en tête (paginées, 90 jours)',
  })
  @ApiOkResponse({ schema: openApi(notificationPageSchema) })
  @ApiBadRequestResponse({ description: 'Limite ou curseur invalide' })
  list(
    @CurrentUser() user: AuthUser,
    @Query({ schema: pageQuerySchema }) query: PageQuery,
  ): Promise<NotificationPage> {
    return this.notifications.list(user.id, query);
  }

  @Get('unread-count')
  @ApiOperation({ summary: 'Nombre de notifications non lues (badge)' })
  @ApiOkResponse({ schema: openApi(unreadCountSchema) })
  unreadCount(@CurrentUser() user: AuthUser): Promise<UnreadCount> {
    return this.notifications.unreadCount(user.id);
  }

  @Post('read')
  @HttpCode(200)
  @ApiOperation({
    summary:
      'Marquer lues des notifications précises (ids) ou toutes (all) ; rend le nombre restant',
  })
  @ApiBody({ schema: openApi(markReadSchema) })
  @ApiOkResponse({ schema: openApi(unreadCountSchema) })
  @ApiBadRequestResponse({ description: 'Corps invalide' })
  @ApiNotFoundResponse({
    description: 'Une notification est inconnue ou d’un autre compte',
  })
  markRead(
    @CurrentUser() user: AuthUser,
    @Body({ schema: markReadSchema }) body: MarkRead,
  ): Promise<UnreadCount> {
    return this.notifications.markRead(user.id, body);
  }
}
