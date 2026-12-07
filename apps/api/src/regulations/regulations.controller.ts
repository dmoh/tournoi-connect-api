import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiHeader,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { openApi } from '../common/openapi-schema.js';
import { PublicCache } from '../common/public-cache.js';
import {
  OrganizerGuard,
  type OrganizerRequest,
} from '../organizer/organizer.guard.js';
import {
  organizerRegulationsSchema,
  publicRegulationsSchema,
  regulationsVersionParamSchema,
  regulationsVersionSchema,
  saveRegulationsSchema,
  type OrganizerRegulations,
  type PublicRegulations,
  type RegulationsVersionView,
  type SaveRegulations,
} from './regulations.schemas.js';
import { RegulationsService } from './regulations.service.js';

/** Règlement d'un tournoi publié, lu sans connexion (page rendue côté serveur). */
@ApiTags('public')
@Controller('public')
export class PublicRegulationsController {
  constructor(private readonly service: RegulationsService) {}

  @Get('tournaments/:slug/regulations')
  @PublicCache()
  @ApiOperation({
    summary:
      'Règlement du tournoi : celui du club, sinon le modèle généré depuis les réglages (cache 2 s, ETag)',
  })
  @ApiOkResponse({ schema: openApi(publicRegulationsSchema) })
  @ApiNotFoundResponse({ description: 'Tournoi inconnu ou non publié' })
  regulations(@Param('slug') slug: string): Promise<PublicRegulations> {
    return this.service.publicRegulations(slug);
  }
}

/** Règlement du tournoi, rédigé par un administrateur du club. */
@ApiTags('organizer')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ description: 'Connexion requise' })
@ApiHeader({
  name: 'X-Organization',
  required: false,
  description: 'Club concerné (slug), si le compte en a plusieurs',
})
@UseGuards(OrganizerGuard)
@Controller('organizer')
export class OrganizerRegulationsController {
  constructor(private readonly service: RegulationsService) {}

  @Get('tournaments/:slug/regulations')
  @ApiOperation({
    summary:
      'Règlement du tournoi et modèle généré depuis les réglages (administrateur)',
  })
  @ApiOkResponse({ schema: openApi(organizerRegulationsSchema) })
  @ApiNotFoundResponse({ description: 'Tournoi hors de l’organisation' })
  regulations(
    @Req() req: OrganizerRequest,
    @Param('slug') slug: string,
  ): Promise<OrganizerRegulations> {
    return this.service.organizerRegulations(req.organizationSlug!, slug);
  }

  @Get('tournaments/:slug/regulations/versions/:version')
  @ApiOperation({
    summary:
      'Texte figé d’une version du règlement, celle qu’une équipe a acceptée à son inscription (administrateur)',
  })
  @ApiOkResponse({ schema: openApi(regulationsVersionSchema) })
  @ApiBadRequestResponse({ description: 'Version invalide' })
  @ApiNotFoundResponse({
    description: 'Tournoi hors de l’organisation, ou version jamais figée',
  })
  version(
    @Req() req: OrganizerRequest,
    @Param('slug') slug: string,
    @Param('version', { schema: regulationsVersionParamSchema })
    version: number,
  ): Promise<RegulationsVersionView> {
    return this.service.organizerVersion(req.organizationSlug!, slug, version);
  }

  @Put('tournaments/:slug/regulations')
  @ApiOperation({
    summary:
      'Enregistrer le règlement (null : revenir au modèle) ; chaque changement augmente la version',
  })
  @ApiBody({ schema: openApi(saveRegulationsSchema) })
  @ApiOkResponse({ schema: openApi(organizerRegulationsSchema) })
  @ApiBadRequestResponse({
    description: 'Texte vide ou de plus de 20 000 caractères',
  })
  @ApiNotFoundResponse({ description: 'Tournoi hors de l’organisation' })
  save(
    @Req() req: OrganizerRequest,
    @Param('slug') slug: string,
    @Body({ schema: saveRegulationsSchema }) body: SaveRegulations,
  ): Promise<OrganizerRegulations> {
    return this.service.save(req.organizationSlug!, slug, body);
  }
}
