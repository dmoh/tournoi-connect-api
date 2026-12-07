// Fichier généré par `pnpm openapi` — ne pas modifier à la main.

export interface paths {
    "/api/v1/public/sponsor-invitations/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Pack proposé au sponsor, prix et état du paiement */
        get: operations["PublicSponsorshipsController_view_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/sponsor-invitations/{token}/checkout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Page de paiement Stripe du pack (versé au club) */
        post: operations["PublicSponsorshipsController_checkout_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournament-sponsors/{id}/invite-link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Nouveau lien de paiement (l’ancien ne marche plus), envoyé par email au sponsor */
        post: operations["OrganizerSponsorshipsController_inviteLink_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/registrations/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Écran 08 : tournoi, prix, places et paiements du lien */
        get: operations["PublicRegistrationsController_invite_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tournaments/{code}/registrations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Inscrire son équipe : confirmée (gratuit), en attente de paiement (Stripe Checkout) ou en liste d’attente */
        post: operations["RegistrationsController_register_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/registrations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Mes équipes : mes inscriptions, plus récentes en tête */
        get: operations["RegistrationsController_mine_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/registrations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Une de mes inscriptions (retour du paiement) */
        get: operations["RegistrationsController_one_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/registrations/{id}/checkout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Payer une place proposée depuis la liste d’attente, ou reprendre un paiement expiré s’il reste une place */
        post: operations["RegistrationsController_retry_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/registrations/{id}/decline": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Renoncer : quitter la liste d’attente ou refuser la place proposée (l’équipe suivante est promue) */
        post: operations["RegistrationsController_decline_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/registrations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Inscriptions d’un tournoi du club : tri, filtre de statut, pagination */
        get: operations["OrganizerRegistrationsController_list_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/registrations/{id}/promote": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Promouvoir une équipe de la liste d’attente : inscrite (gratuit) ou place proposée 48 h (payant) */
        post: operations["OrganizerRegistrationsController_promote_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Paiements en ligne du club (Stripe Connect) */
        get: operations["OrganizerRegistrationsController_payments_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/payments/onboarding": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Activer les paiements : lien vers la vérification Stripe */
        post: operations["OrganizerRegistrationsController_onboarding_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/registrations/{id}/withdraw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Désister une équipe (inscrite, en paiement ou en liste d’attente), remboursée ou non ; la place va à la liste d’attente */
        post: operations["CancellationsController_withdraw_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/cancellation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Avant d’annuler le tournoi : inscriptions annulées, remboursements, packs sponsors payés */
        get: operations["CancellationsController_preview_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Annuler le tournoi : équipes remboursées, responsables et suiveurs prévenus, motif affiché au public */
        post: operations["CancellationsController_cancel_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/billing": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Identité de facturation du club et prochain numéro de facture */
        get: operations["OrganizerInvoicesController_profile_v1"];
        /** Renseigne l’identité légale du club (raison sociale, siège, SIRET ou RNA, TVA) */
        put: operations["OrganizerInvoicesController_updateProfile_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/invoices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Factures du club, les plus récentes en premier */
        get: operations["OrganizerInvoicesController_list_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/invoices/{number}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Une facture du club */
        get: operations["OrganizerInvoicesController_get_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournament-sponsors/{id}/invoice": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Établit la facture d’un pack payé (ou rend celle déjà émise) et l’envoie au sponsor */
        post: operations["OrganizerInvoicesController_issue_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/invoices/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Facture d’un pack sponsor (lien personnel) */
        get: operations["PublicInvoicesController_view_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/places": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Communes de France dont le nom commence ou ressemble à q */
        get: operations["PlacesController_search_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/places/nearest": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Commune la plus proche d’une position (arrondie au kilomètre, jamais gardée) */
        get: operations["PlacesController_nearest_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/places/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Une commune par son identifiant d’URL (« megeve-74173 ») */
        get: operations["PlacesController_bySlug_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/calendar.ics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Calendrier iCalendar des matchs d’une équipe (team), ou du tournoi : à ajouter en abonnement (webcal) */
        get: operations["PublicCalendarController_calendar_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/convocations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Convocations : envoyées ou date de l’envoi automatique (48 h avant, 24 h sans tirage), équipes prévenues */
        get: operations["OrganizerConvocationsController_status_v1"];
        put?: never;
        /** Envoyer les convocations maintenant (ou de nouveau, après un changement d’horaires) */
        post: operations["OrganizerConvocationsController_send_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/edition-invites/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Club et état d’un lien de désinscription */
        get: operations["PublicEditionInvitesController_info_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/edition-invites/{token}/opt-out": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ne plus recevoir les invitations aux nouvelles éditions du club (rejouable) */
        post: operations["PublicEditionInvitesController_optOut_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/sponsor-reports/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bilan d’un partenariat (affichages, clics) */
        get: operations["PublicSponsorReportsController_report_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/arrivals/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Équipe et tournoi d’un lien d’arrivée */
        get: operations["PublicArrivalsController_view_v1"];
        put?: never;
        /** Signaler l’arrivée de l’équipe (jour J, un appui, rejouable) */
        post: operations["PublicArrivalsController_arrive_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/matchday": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Équipes du jour J : arrivées, forfaits, prochain match */
        get: operations["OrganizerMatchdayController_view_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/teams/{code}/arrival": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Pointer l’arrivée d’une équipe (ou la retirer) */
        put: operations["OrganizerMatchdayController_setArrival_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/teams/{code}/forfeit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Déclarer une équipe forfait : ses matchs à venir sont gagnés par l’adversaire (score de forfait du sport) */
        post: operations["OrganizerMatchdayController_forfeit_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/draw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Équipes inscrites, poules tirées et calendrier */
        get: operations["BracketController_view_v1"];
        put?: never;
        /** Tire les poules et génère le calendrier (refait le tirage tant qu’aucun match n’a commencé) */
        post: operations["BracketController_draw_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/matches/{code}/winner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Vainqueur d’un match à élimination terminé sur un nul */
        put: operations["BracketController_winner_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/palmares": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Palmarès : podium une fois le tournoi joué, meilleurs buteurs */
        get: operations["PalmaresController_view_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/photos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Photos publiées du tournoi, les plus récentes d’abord (paginé) */
        get: operations["ClubPhotosController_list_v1"];
        put?: never;
        /** URL d’envoi signée d’une photo (JPEG ou WebP, 2 Mo au plus, sans métadonnées) */
        post: operations["ClubPhotosController_upload_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/photos/{photoId}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Publie la photo une fois envoyée et vérifiée */
        post: operations["ClubPhotosController_confirm_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/photos/{photoId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Retire une photo (un bénévole : seulement les siennes) */
        delete: operations["ClubPhotosController_remove_v1"];
        options?: never;
        head?: never;
        /** Temps fort (mise en avant) ou légende */
        patch: operations["ClubPhotosController_update_v1"];
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/photos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Photos du tournoi ou d’un match, les plus récentes d’abord (paginé) */
        get: operations["PublicPhotosController_list_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/providers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fournisseurs de connexion en un clic configurés */
        get: operations["AuthController_providers_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/code": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Envoyer un code de connexion à 6 chiffres par email */
        post: operations["AuthController_requestCode_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ouvrir une session avec le code reçu (crée le compte au besoin) */
        post: operations["AuthController_verify_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Nouveau jeton d’accès depuis le cookie de session */
        post: operations["AuthController_refresh_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Fermer la session de cet appareil */
        post: operations["AuthController_logout_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Mon compte : profil, moyens de connexion, clubs et sponsors */
        get: operations["AuthController_me_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Compléter son prénom et son nom */
        patch: operations["AuthController_updateMe_v1"];
        trace?: never;
    };
    "/api/v1/me/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Télécharger mes données (JSON) */
        get: operations["AccountController_export_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/me/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Supprimer mon compte (confirmé par la saisie de mon adresse) */
        post: operations["AccountController_delete_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health/live": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Sonde de vie */
        get: operations["HealthController_live"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health/ready": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Sonde de disponibilité */
        get: operations["HealthController_ready"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tournois en cours ou à venir autour d’un point, par distance, date puis id (paginé) */
        get: operations["PublicController_search_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/sitemap": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tournois publiés à référencer (sitemap) */
        get: operations["PublicController_sitemap_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Page publique d’un tournoi : équipes, matchs, classements */
        get: operations["PublicController_detail_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/matches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Matchs d’une journée (heure de Paris), par créneau puis par phase, et journées du tournoi */
        get: operations["PublicController_matches_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/live": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Direct du tournoi : scores des matchs en cours ou terminés depuis moins de 30 min (sondage léger, cache 2 s, ETag) */
        get: operations["PublicController_live_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/matches/{matchId}/live": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Direct d’un match : score, statut, minute, dernier événement (sondage léger, cache 2 s, ETag) */
        get: operations["PublicController_matchLive_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/news": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fil News paginé, plus récent en tête ; une carte sponsorisée au plus pour quatre éléments */
        get: operations["PublicController_news_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/sponsors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Sponsors affichés : bannière Or, bandeau partagé, terrains */
        get: operations["PublicController_sponsors_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/matches/{matchId}/feed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fil du direct d’un match : événements, réactions, mise à jour */
        get: operations["PublicController_matchFeed_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/matches/{matchId}/reactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Réaction anonyme d’un spectateur, une par appareil et par emoji */
        post: operations["PublicController_react_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/posts/{postId}/votes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Vote anonyme à un sondage du fil News */
        post: operations["PublicController_vote_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/audience": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Impression ou clic d’un sponsor, cumulé par heure */
        post: operations["PublicController_audience_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/matches/{matchId}/reporter-link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Lien de la table de marque d’un match, valable 24 heures */
        post: operations["OrganizerController_reporterLink_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Écran 01 : les tournois de l’organisation (lecture dès bénévole) */
        get: operations["OrganizerController_tournaments_v1"];
        put?: never;
        /** Publier le tournoi de l’assistant de création (écrans 02 à 05) */
        post: operations["OrganizerController_createTournament_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/next-edition": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Édition suivante : brouillon complet de l’assistant (52 semaines plus tard) et équipes à inviter */
        get: operations["OrganizerController_nextEdition_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/schedule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Écran 07 : planning tel qu’en base (terrains, créneaux, matchs déplaçables, dépendances) */
        get: operations["OrganizerController_schedule_v1"];
        /** Écran 07 : publier le planning (terrain et heure des matchs à venir) */
        put: operations["OrganizerController_saveSchedule_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Écran 07 : déplacer un ou deux matchs (glisser-déposer, annulation), validé contre le planning en base */
        patch: operations["OrganizerController_moveMatches_v1"];
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/sponsors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Écran 09 : packs, sponsors du tournoi et prospects du club */
        get: operations["OrganizerController_sponsors_v1"];
        put?: never;
        /** Inviter un sponsor à prendre un pack */
        post: operations["OrganizerController_invite_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournament-sponsors/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Marquer un sponsor payé (paiement hors Stripe) ou de nouveau invité */
        patch: operations["OrganizerController_update_v1"];
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/posts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Publier une annonce ou un sondage dans le fil News */
        post: operations["OrganizerController_createPost_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reporter/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Match ouvert par le lien du rapporteur, avec les effectifs */
        get: operations["ReporterController_match_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reporter/{token}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Saisie du rapporteur (but, carton, arrêt, photo, période, annulation) */
        post: operations["ReporterController_record_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reporter/{token}/photos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** URL d’envoi signée d’une photo du match (JPEG ou WebP, 2 Mo au plus, sans métadonnées) */
        post: operations["ReporterController_requestPhoto_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reporter/{token}/photos/{photoId}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Publie la photo une fois envoyée et vérifiée (à joindre ensuite à un événement PHOTO) */
        post: operations["ReporterController_confirmPhoto_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/matches/{matchId}/reporter-links": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Révoquer tous les liens de la table de marque d’un match */
        delete: operations["ReporterLinksController_revoke_v1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clubs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Créer un club (on en devient propriétaire) */
        post: operations["ClubsController_create_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Membres du club (paginés, par rôle puis arrivée) et invitations en attente */
        get: operations["MembersController_members_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Inviter par email (admin ; propriétaire pour inviter un propriétaire) */
        post: operations["MembersController_invite_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/invitations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Annuler une invitation en attente */
        delete: operations["MembersController_revoke_v1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/members/{userId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Retirer un membre, ou quitter le club (son propre identifiant) */
        delete: operations["MembersController_remove_v1"];
        options?: never;
        head?: never;
        /** Changer le rôle d’un membre (propriétaire) */
        patch: operations["MembersController_updateRole_v1"];
        trace?: never;
    };
    "/api/v1/invitations/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Invitation lue par son lien (sans connexion) */
        get: operations["InvitationsController_invitation_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/invitations/{token}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rejoindre le club avec le compte de l’adresse invitée */
        post: operations["InvitationsController_accept_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/regulations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Règlement du tournoi : celui du club, sinon le modèle généré depuis les réglages (cache 2 s, ETag) */
        get: operations["PublicRegulationsController_regulations_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/regulations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Règlement du tournoi et modèle généré depuis les réglages (administrateur) */
        get: operations["OrganizerRegulationsController_regulations_v1"];
        /** Enregistrer le règlement (null : revenir au modèle) ; chaque changement augmente la version */
        put: operations["OrganizerRegulationsController_save_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/regulations/versions/{version}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Texte figé d’une version du règlement, celle qu’une équipe a acceptée à son inscription (administrateur) */
        get: operations["OrganizerRegulationsController_version_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/push/config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Clé publique VAPID pour s’abonner (null sans notifications) */
        get: operations["PushController_config_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/push/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Abonner ce navigateur avec ses suivis et préférences ; relié au compte si le jeton est fourni */
        put: operations["PushController_subscribe_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/push/subscriptions/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Désabonner ce navigateur */
        post: operations["PushController_unsubscribe_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/me/follows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tournois et équipes suivis par le compte */
        get: operations["FollowsController_get_v1"];
        /** Remplacer les suivis du compte */
        put: operations["FollowsController_replace_v1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/me/follows/merge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ajouter les suivis de l’appareil à ceux du compte (connexion) */
        post: operations["FollowsController_merge_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/me/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Notifications du compte, plus récentes en tête (paginées, 90 jours) */
        get: operations["NotificationsController_list_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/me/notifications/unread-count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nombre de notifications non lues (badge) */
        get: operations["NotificationsController_unreadCount_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/me/notifications/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Marquer lues des notifications précises (ids) ou toutes (all) ; rend le nombre restant */
        post: operations["NotificationsController_markRead_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/tournaments/{slug}/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Signaler la page d’un tournoi ou l’une de ses actualités */
        post: operations["PublicReportsController_report_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/platform/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Indicateurs et état des services */
        get: operations["PlatformController_overview_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/platform/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Signalements (ouverts par défaut) */
        get: operations["PlatformController_reports_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/platform/reports/{id}/hide": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Masquer le contenu signalé et prévenir le club */
        post: operations["PlatformController_hide_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/platform/reports/{id}/dismiss": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Écarter le signalement (rien à retirer) */
        post: operations["PlatformController_dismiss_v1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/referral": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lien de parrainage du club et clubs parrainés */
        get: operations["OrganizerReferralController_referral_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/referrals/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Club qui a partagé ce lien de parrainage */
        get: operations["PublicReferralController_lookup_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/dashboard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tableau de bord : remplissage, encaissements, audience, versements */
        get: operations["DashboardController_get_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/export/registrations.csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Inscriptions du tournoi (CSV, Excel) */
        get: operations["DashboardController_registrations_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organizer/tournaments/{slug}/export/players.csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Effectifs des équipes du tournoi (CSV, Excel) */
        get: operations["DashboardController_players_v1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: never;
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    PublicSponsorshipsController_view_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        tournament: {
                            slug: string;
                            name: string;
                            /** Format: date-time */
                            startsAt: string;
                            city: string;
                        };
                        club: string;
                        sponsor: {
                            name: string;
                            email: string | null;
                        };
                        /** @enum {string} */
                        tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                        field: string | null;
                        priceCents: number;
                        serviceFeeCents: number;
                        totalCents: number;
                        /** @enum {string} */
                        status: "INVITED" | "PAID";
                        /** Format: date-time */
                        paidAt: string | null;
                        paymentsReady: boolean;
                    };
                };
            };
            /** @description Lien invalide ou remplacé */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicSponsorshipsController_checkout_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    email: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uri */
                        url: string;
                    };
                };
            };
            /** @description Lien invalide ou remplacé */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Pack déjà payé ou plus proposé */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Le club n’encaisse pas en ligne */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerSponsorshipsController_inviteLink_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uri */
                        url: string;
                        emailed: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Sponsor hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Sponsor déjà payé */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicRegistrationsController_invite_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        code: string;
                        tournament: {
                            slug: string;
                            name: string;
                            /** @enum {string} */
                            sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                            organizer: string;
                            /** Format: date-time */
                            startsAt: string;
                            /** Format: date-time */
                            endsAt: string;
                            venue: {
                                name: string;
                                city: string;
                                lat: number;
                                lng: number;
                                outdoor: boolean;
                            };
                            categories: string[];
                            teamCount: number;
                            maxTeams: number;
                            feeCents: number;
                            /** @enum {string} */
                            status: "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                            cancellation?: {
                                /** Format: date-time */
                                at: string;
                                reason: string;
                            };
                        };
                        quote: {
                            feeCents: number;
                            serviceFeeCents: number;
                            totalCents: number;
                        };
                        open: boolean;
                        full: boolean;
                        paymentsReady: boolean;
                        regulationsVersion: number;
                    };
                };
            };
            /** @description Lien inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RegistrationsController_register_v1: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    teamName: string;
                    /** @default  */
                    club?: string;
                    managerName: string;
                    phone: string;
                    players: {
                        firstName: string;
                        lastName: string;
                        /** @default  */
                        number?: string;
                    }[];
                    /** @enum {boolean} */
                    acceptRules: true;
                    regulationsVersion?: number;
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        orderId: string;
                        code: string;
                        tournamentSlug: string;
                        tournamentName: string;
                        /** Format: date-time */
                        startsAt: string;
                        teamName: string;
                        /** @enum {string} */
                        status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                        quote: {
                            feeCents: number;
                            serviceFeeCents: number;
                            totalCents: number;
                        };
                        waitlistPosition?: number;
                        /** Format: uri */
                        checkoutUrl?: string;
                        /** Format: date-time */
                        expiresAt?: string;
                        /** Format: date-time */
                        paymentDueAt?: string;
                        cancellation?: {
                            /** @enum {string} */
                            kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                            /** Format: date-time */
                            at: string;
                            refundCents: number;
                            /** Format: date-time */
                            refundedAt: string | null;
                        };
                        teamCode?: string;
                        arrival?: {
                            token: string;
                            open: boolean;
                            /** Format: date-time */
                            arrivedAt: string | null;
                        };
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Inscriptions fermées, ou règlement modifié depuis sa lecture */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Paiements du club non activés */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RegistrationsController_mine_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            orderId: string;
                            code: string;
                            tournamentSlug: string;
                            tournamentName: string;
                            /** Format: date-time */
                            startsAt: string;
                            teamName: string;
                            /** @enum {string} */
                            status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                            quote: {
                                feeCents: number;
                                serviceFeeCents: number;
                                totalCents: number;
                            };
                            waitlistPosition?: number;
                            /** Format: uri */
                            checkoutUrl?: string;
                            /** Format: date-time */
                            expiresAt?: string;
                            /** Format: date-time */
                            paymentDueAt?: string;
                            cancellation?: {
                                /** @enum {string} */
                                kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                                /** Format: date-time */
                                at: string;
                                refundCents: number;
                                /** Format: date-time */
                                refundedAt: string | null;
                            };
                            teamCode?: string;
                            arrival?: {
                                token: string;
                                open: boolean;
                                /** Format: date-time */
                                arrivedAt: string | null;
                            };
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RegistrationsController_one_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        orderId: string;
                        code: string;
                        tournamentSlug: string;
                        tournamentName: string;
                        /** Format: date-time */
                        startsAt: string;
                        teamName: string;
                        /** @enum {string} */
                        status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                        quote: {
                            feeCents: number;
                            serviceFeeCents: number;
                            totalCents: number;
                        };
                        waitlistPosition?: number;
                        /** Format: uri */
                        checkoutUrl?: string;
                        /** Format: date-time */
                        expiresAt?: string;
                        /** Format: date-time */
                        paymentDueAt?: string;
                        cancellation?: {
                            /** @enum {string} */
                            kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                            /** Format: date-time */
                            at: string;
                            refundCents: number;
                            /** Format: date-time */
                            refundedAt: string | null;
                        };
                        teamCode?: string;
                        arrival?: {
                            token: string;
                            open: boolean;
                            /** Format: date-time */
                            arrivedAt: string | null;
                        };
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Inscription introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RegistrationsController_retry_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        orderId: string;
                        code: string;
                        tournamentSlug: string;
                        tournamentName: string;
                        /** Format: date-time */
                        startsAt: string;
                        teamName: string;
                        /** @enum {string} */
                        status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                        quote: {
                            feeCents: number;
                            serviceFeeCents: number;
                            totalCents: number;
                        };
                        waitlistPosition?: number;
                        /** Format: uri */
                        checkoutUrl?: string;
                        /** Format: date-time */
                        expiresAt?: string;
                        /** Format: date-time */
                        paymentDueAt?: string;
                        cancellation?: {
                            /** @enum {string} */
                            kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                            /** Format: date-time */
                            at: string;
                            refundCents: number;
                            /** Format: date-time */
                            refundedAt: string | null;
                        };
                        teamCode?: string;
                        arrival?: {
                            token: string;
                            open: boolean;
                            /** Format: date-time */
                            arrivedAt: string | null;
                        };
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Inscriptions fermées */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RegistrationsController_decline_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        orderId: string;
                        code: string;
                        tournamentSlug: string;
                        tournamentName: string;
                        /** Format: date-time */
                        startsAt: string;
                        teamName: string;
                        /** @enum {string} */
                        status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                        quote: {
                            feeCents: number;
                            serviceFeeCents: number;
                            totalCents: number;
                        };
                        waitlistPosition?: number;
                        /** Format: uri */
                        checkoutUrl?: string;
                        /** Format: date-time */
                        expiresAt?: string;
                        /** Format: date-time */
                        paymentDueAt?: string;
                        cancellation?: {
                            /** @enum {string} */
                            kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                            /** Format: date-time */
                            at: string;
                            refundCents: number;
                            /** Format: date-time */
                            refundedAt: string | null;
                        };
                        teamCode?: string;
                        arrival?: {
                            token: string;
                            open: boolean;
                            /** Format: date-time */
                            arrivedAt: string | null;
                        };
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Inscription introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Équipe déjà inscrite : désistement auprès de l’organisateur */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegistrationsController_list_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
                sort?: "createdAt" | "-createdAt" | "teamName" | "-teamName";
                status?: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
            };
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            id: string;
                            teamName: string;
                            club: string;
                            managerName: string;
                            email: string | null;
                            phone: string;
                            players: number;
                            /** @enum {string} */
                            status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                            totalCents: number;
                            paid: boolean;
                            waitlistPosition?: number;
                            /** Format: date-time */
                            paymentDueAt?: string;
                            cancellation?: {
                                /** @enum {string} */
                                kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                                /** Format: date-time */
                                at: string;
                                refundCents: number;
                                /** Format: date-time */
                                refundedAt: string | null;
                            };
                            regulations: {
                                /** Format: date-time */
                                acceptedAt: string;
                                version: number;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Tri, statut, limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegistrationsController_promote_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        teamName: string;
                        club: string;
                        managerName: string;
                        email: string | null;
                        phone: string;
                        players: number;
                        /** @enum {string} */
                        status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                        totalCents: number;
                        paid: boolean;
                        waitlistPosition?: number;
                        /** Format: date-time */
                        paymentDueAt?: string;
                        cancellation?: {
                            /** @enum {string} */
                            kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                            /** Format: date-time */
                            at: string;
                            refundCents: number;
                            /** Format: date-time */
                            refundedAt: string | null;
                        };
                        regulations: {
                            /** Format: date-time */
                            acceptedAt: string;
                            version: number;
                        } | null;
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Idempotency-Key invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou inscription hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi complet, inscriptions fermées, inscription hors liste d’attente, ou requête de même clé encore en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegistrationsController_payments_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        available: boolean;
                        connected: boolean;
                        chargesEnabled: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegistrationsController_onboarding_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uri */
                        url: string;
                    };
                };
            };
            /** @description Stripe a refusé la demande */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Paiements non configurés */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    CancellationsController_withdraw_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    refund: boolean;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        registration: {
                            id: string;
                            teamName: string;
                            club: string;
                            managerName: string;
                            email: string | null;
                            phone: string;
                            players: number;
                            /** @enum {string} */
                            status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                            totalCents: number;
                            paid: boolean;
                            waitlistPosition?: number;
                            /** Format: date-time */
                            paymentDueAt?: string;
                            cancellation?: {
                                /** @enum {string} */
                                kind: "WITHDRAWN" | "TOURNAMENT_CANCELLED";
                                /** Format: date-time */
                                at: string;
                                refundCents: number;
                                /** Format: date-time */
                                refundedAt: string | null;
                            };
                            regulations: {
                                /** Format: date-time */
                                acceptedAt: string;
                                version: number;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                        };
                        drawReset: boolean;
                    };
                };
            };
            /**
             * @description Corps invalide
             *
             *     Idempotency-Key invalide
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou inscription hors du club, ou rôle insuffisant */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Inscription déjà close, tournoi terminé ou annulé, matchs commencés, ou requête de même clé encore en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    CancellationsController_preview_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        name: string;
                        /** Format: date-time */
                        startsAt: string;
                        cancellable: boolean;
                        /** @enum {string} */
                        status: "DRAFT" | "PUBLISHED" | "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED" | "CANCELLED";
                        registrations: number;
                        refunds: {
                            count: number;
                            totalCents: number;
                        };
                        sponsorsPaid: number;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club, ou rôle insuffisant */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    CancellationsController_cancel_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    reason: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        slug: string;
                        /** @enum {string} */
                        status: "CANCELLED";
                        /** Format: date-time */
                        cancelledAt: string;
                        reason: string;
                        registrations: number;
                        refunds: {
                            count: number;
                            totalCents: number;
                        };
                    };
                };
            };
            /**
             * @description Motif manquant ou trop long
             *
             *     Idempotency-Key invalide
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club, ou rôle insuffisant */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi terminé ou déjà annulé, ou requête de même clé encore en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerInvoicesController_profile_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        legalName: string | null;
                        street: string | null;
                        postalCode: string | null;
                        city: string | null;
                        siret: string | null;
                        rna: string | null;
                        vatRegistered: boolean;
                        vatNumber: string | null;
                        vatExemptionNote: string;
                        complete: boolean;
                        nextNumber: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerInvoicesController_updateProfile_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    legalName: string;
                    street: string;
                    postalCode: string;
                    city: string;
                    siret?: string | null;
                    rna?: string | null;
                    vatRegistered: boolean;
                    vatNumber?: string | null;
                    vatExemptionNote?: string | null;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        legalName: string | null;
                        street: string | null;
                        postalCode: string | null;
                        city: string | null;
                        siret: string | null;
                        rna: string | null;
                        vatRegistered: boolean;
                        vatNumber: string | null;
                        vatExemptionNote: string;
                        complete: boolean;
                        nextNumber: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerInvoicesController_list_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            number: string;
                            /** Format: date-time */
                            issuedAt: string;
                            sponsor: string;
                            tournament: string;
                            totalCents: number;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerInvoicesController_get_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                number: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        number: string;
                        /** Format: date-time */
                        issuedAt: string;
                        /** Format: date-time */
                        paidAt: string;
                        seller: {
                            legalName: string;
                            street: string;
                            postalCode: string;
                            city: string;
                            siret: string | null;
                            rna: string | null;
                            vatNumber: string | null;
                        };
                        buyer: {
                            name: string;
                            street: string;
                            postalCode: string;
                            city: string;
                            country: string;
                            email: string | null;
                        };
                        label: string;
                        tournament: {
                            slug: string;
                            name: string;
                        };
                        netCents: number;
                        vatRate: number;
                        vatCents: number;
                        totalCents: number;
                        vatNote: string | null;
                        paidOnline: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Facture hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerInvoicesController_issue_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    buyer?: {
                        name?: string;
                        street: string;
                        postalCode: string;
                        city: string;
                        /** @default FR */
                        country?: string;
                    };
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        number: string;
                        /** Format: date-time */
                        issuedAt: string;
                        /** Format: date-time */
                        paidAt: string;
                        seller: {
                            legalName: string;
                            street: string;
                            postalCode: string;
                            city: string;
                            siret: string | null;
                            rna: string | null;
                            vatNumber: string | null;
                        };
                        buyer: {
                            name: string;
                            street: string;
                            postalCode: string;
                            city: string;
                            country: string;
                            email: string | null;
                        };
                        label: string;
                        tournament: {
                            slug: string;
                            name: string;
                        };
                        netCents: number;
                        vatRate: number;
                        vatCents: number;
                        totalCents: number;
                        vatNote: string | null;
                        paidOnline: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Sponsor hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Pack non payé, identité du club incomplète ou adresse du sponsor inconnue */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicInvoicesController_view_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        number: string;
                        /** Format: date-time */
                        issuedAt: string;
                        /** Format: date-time */
                        paidAt: string;
                        seller: {
                            legalName: string;
                            street: string;
                            postalCode: string;
                            city: string;
                            siret: string | null;
                            rna: string | null;
                            vatNumber: string | null;
                        };
                        buyer: {
                            name: string;
                            street: string;
                            postalCode: string;
                            city: string;
                            country: string;
                            email: string | null;
                        };
                        label: string;
                        tournament: {
                            slug: string;
                            name: string;
                        };
                        netCents: number;
                        vatRate: number;
                        vatCents: number;
                        totalCents: number;
                        vatNote: string | null;
                        paidOnline: boolean;
                    };
                };
            };
            /** @description Lien invalide */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlacesController_search_v1: {
        parameters: {
            query: {
                q: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            slug: string;
                            name: string;
                            postcode: string;
                            citycode: string;
                            department: string;
                            lat: number;
                            lng: number;
                        }[];
                    };
                };
            };
            /** @description Géocodeur indisponible */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlacesController_nearest_v1: {
        parameters: {
            query: {
                lat: number;
                lng: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        slug: string;
                        name: string;
                        postcode: string;
                        citycode: string;
                        department: string;
                        lat: number;
                        lng: number;
                    };
                };
            };
            /** @description Aucune commune française à proximité */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Géocodeur indisponible */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlacesController_bySlug_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        slug: string;
                        name: string;
                        postcode: string;
                        citycode: string;
                        department: string;
                        lat: number;
                        lng: number;
                    };
                };
            };
            /** @description Commune inconnue */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Géocodeur indisponible */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicCalendarController_calendar_v1: {
        parameters: {
            query?: {
                team?: string;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Calendrier iCalendar (RFC 5545) */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou équipe introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerConvocationsController_status_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date-time */
                        sentAt: string | null;
                        /** Format: date-time */
                        scheduledAt: string;
                        recipients: number;
                        sendable: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerConvocationsController_send_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date-time */
                        sentAt: string | null;
                        /** Format: date-time */
                        scheduledAt: string;
                        recipients: number;
                        sendable: boolean;
                    };
                };
            };
            /** @description Idempotency-Key invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi terminé, annulé ou en brouillon, ou requête de même clé encore en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicEditionInvitesController_info_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        club: string;
                        optedOut: boolean;
                    };
                };
            };
            /** @description Lien inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicEditionInvitesController_optOut_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        club: string;
                        optedOut: boolean;
                    };
                };
            };
            /** @description Lien inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicSponsorReportsController_report_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        club: string;
                        sponsor: string;
                        /** @enum {string} */
                        tier: "BRONZE" | "SILVER" | "GOLD" | "FIELD";
                        field: string | null;
                        tournament: {
                            slug: string;
                            name: string;
                            /** Format: date-time */
                            startsAt: string;
                            venue: string;
                        };
                        impressions: number;
                        clicks: number;
                        placements: {
                            /** @enum {string} */
                            placement: "BANNER_EXCLUSIVE" | "BANNER_ROTATION" | "FIELD_LOGO" | "FEED_CARD";
                            impressions: number;
                            clicks: number;
                        }[];
                        teams: number;
                        matches: number;
                    };
                };
            };
            /** @description Lien inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicArrivalsController_view_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        team: string;
                        tournament: {
                            slug: string;
                            name: string;
                            /** Format: date-time */
                            startsAt: string;
                            venue: string;
                        };
                        /** Format: date-time */
                        arrivedAt: string | null;
                        open: boolean;
                    };
                };
            };
            /** @description Lien inconnu ou plus valable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicArrivalsController_arrive_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        team: string;
                        tournament: {
                            slug: string;
                            name: string;
                            /** Format: date-time */
                            startsAt: string;
                            venue: string;
                        };
                        /** Format: date-time */
                        arrivedAt: string | null;
                        open: boolean;
                    };
                };
            };
            /** @description Lien inconnu ou plus valable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Pas encore le jour du tournoi */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerMatchdayController_view_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        teams: {
                            code: string;
                            name: string;
                            /** Format: date-time */
                            arrivedAt: string | null;
                            played: boolean;
                            forfeit: boolean;
                            /** Format: date-time */
                            nextMatchAt: string | null;
                        }[];
                        arrived: number;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerMatchdayController_setArrival_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    arrived: boolean;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        teams: {
                            code: string;
                            name: string;
                            /** Format: date-time */
                            arrivedAt: string | null;
                            played: boolean;
                            forfeit: boolean;
                            /** Format: date-time */
                            nextMatchAt: string | null;
                        }[];
                        arrived: number;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club ou équipe inconnue */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerMatchdayController_forfeit_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        matches: number;
                    };
                };
            };
            /** @description Idempotency-Key invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club, équipe inconnue ou rôle insuffisant */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Équipe déjà forfait, tournoi terminé ou annulé, ou requête de même clé en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    BracketController_view_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        format: "single-group" | "groups-knockout" | "knockout" | "swiss";
                        teams: {
                            code: string;
                            name: string;
                        }[];
                        seed: string | null;
                        started: boolean;
                        groups: {
                            group: string;
                            teams: {
                                code: string;
                                name: string;
                            }[];
                        }[];
                        matches: number;
                        /** Format: date-time */
                        endsAt: string | null;
                        overrunMinutes: number;
                        swiss: {
                            rounds: number;
                            drawn: number;
                        } | null;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou match hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    BracketController_draw_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    seed?: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        format: "single-group" | "groups-knockout" | "knockout" | "swiss";
                        teams: {
                            code: string;
                            name: string;
                        }[];
                        seed: string | null;
                        started: boolean;
                        groups: {
                            group: string;
                            teams: {
                                code: string;
                                name: string;
                            }[];
                        }[];
                        matches: number;
                        /** Format: date-time */
                        endsAt: string | null;
                        overrunMinutes: number;
                        swiss: {
                            rounds: number;
                            drawn: number;
                        } | null;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou match hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Match commencé, ou moins de deux équipes */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Format sans tirage automatique */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    BracketController_winner_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    side: "home" | "away";
                };
            };
        };
        responses: {
            /** @description Vainqueur enregistré, tableau mis à jour */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou match hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Le match n’attend pas de vainqueur */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PalmaresController_view_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        complete: boolean;
                        podium: {
                            first: string;
                            second: string | null;
                            third: string[];
                        } | null;
                        scorers: {
                            teamId: string;
                            player: string;
                            goals: number;
                        }[];
                    };
                };
            };
            /** @description Tournoi introuvable ou masqué */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ClubPhotosController_list_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            id: string;
                            /** Format: uri */
                            url: string;
                            width: number;
                            height: number;
                            caption: string | null;
                            matchCode: string | null;
                            highlight: boolean;
                            /** @enum {string} */
                            source: "reporter" | "club";
                            /** Format: date-time */
                            createdAt: string;
                            uploadedBy: string | null;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou photo hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ClubPhotosController_upload_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    contentType: "image/jpeg" | "image/webp";
                    bytes: number;
                    width: number;
                    height: number;
                    caption?: string;
                    /** @enum {boolean} */
                    consent: true;
                    matchCode?: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        photoId: string;
                        /** Format: uri */
                        uploadUrl: string;
                        headers: {
                            [key: string]: string;
                        };
                        /** Format: date-time */
                        expiresAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou photo hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Limite de photos atteinte */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Stockage non configuré */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ClubPhotosController_confirm_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                photoId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        /** Format: uri */
                        url: string;
                        width: number;
                        height: number;
                        caption: string | null;
                        matchCode: string | null;
                        highlight: boolean;
                        /** @enum {string} */
                        source: "reporter" | "club";
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou photo hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Fichier pas encore arrivé */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Fichier non conforme */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ClubPhotosController_remove_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                photoId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Photo retirée */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou photo hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ClubPhotosController_update_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                photoId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    highlight?: boolean;
                    caption?: string | null;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        /** Format: uri */
                        url: string;
                        width: number;
                        height: number;
                        caption: string | null;
                        matchCode: string | null;
                        highlight: boolean;
                        /** @enum {string} */
                        source: "reporter" | "club";
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou photo hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicPhotosController_list_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
                match?: string;
                highlights?: "true" | "false";
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            id: string;
                            /** Format: uri */
                            url: string;
                            width: number;
                            height: number;
                            caption: string | null;
                            matchCode: string | null;
                            highlight: boolean;
                            /** @enum {string} */
                            source: "reporter" | "club";
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_providers_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        providers: ("GOOGLE" | "APPLE" | "FACEBOOK")[];
                    };
                };
            };
        };
    };
    AuthController_requestCode_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    email: string;
                };
            };
        };
        responses: {
            /** @description Code envoyé (même pour une adresse inconnue) */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Plus de 5 codes en une heure */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_verify_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    email: string;
                    code: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: string;
                        expiresIn: number;
                        user: {
                            id: string;
                            email: string;
                            firstName: string | null;
                            lastName: string | null;
                            needsProfile: boolean;
                            providers: ("EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT")[];
                            memberships: {
                                organization: {
                                    slug: string;
                                    name: string;
                                };
                                /** @enum {string} */
                                role: "OWNER" | "ADMIN" | "STAFF";
                            }[];
                            sponsors: {
                                id: string;
                                name: string;
                                organization: string;
                            }[];
                            platformAdmin: boolean;
                        };
                    };
                };
            };
        };
    };
    AuthController_refresh_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: string;
                        expiresIn: number;
                        user: {
                            id: string;
                            email: string;
                            firstName: string | null;
                            lastName: string | null;
                            needsProfile: boolean;
                            providers: ("EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT")[];
                            memberships: {
                                organization: {
                                    slug: string;
                                    name: string;
                                };
                                /** @enum {string} */
                                role: "OWNER" | "ADMIN" | "STAFF";
                            }[];
                            sponsors: {
                                id: string;
                                name: string;
                                organization: string;
                            }[];
                            platformAdmin: boolean;
                        };
                    };
                };
            };
            /** @description Pas de session ou session expirée */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_logout_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_me_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        email: string;
                        firstName: string | null;
                        lastName: string | null;
                        needsProfile: boolean;
                        providers: ("EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT")[];
                        memberships: {
                            organization: {
                                slug: string;
                                name: string;
                            };
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                        }[];
                        sponsors: {
                            id: string;
                            name: string;
                            organization: string;
                        }[];
                        platformAdmin: boolean;
                    };
                };
            };
        };
    };
    AuthController_updateMe_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    firstName: string;
                    lastName: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        email: string;
                        firstName: string | null;
                        lastName: string | null;
                        needsProfile: boolean;
                        providers: ("EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT")[];
                        memberships: {
                            organization: {
                                slug: string;
                                name: string;
                            };
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                        }[];
                        sponsors: {
                            id: string;
                            name: string;
                            organization: string;
                        }[];
                        platformAdmin: boolean;
                    };
                };
            };
        };
    };
    AccountController_export_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date-time */
                        exportedAt: string;
                        account: {
                            id: string;
                            email: string;
                            firstName: string | null;
                            lastName: string | null;
                            locale: string;
                            /** Format: date-time */
                            createdAt: string;
                        };
                        identities: {
                            /** @enum {string} */
                            provider: "EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT";
                            subject: string;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        sessions: {
                            userAgent: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            lastUsedAt: string;
                            /** Format: date-time */
                            expiresAt: string;
                            /** Format: date-time */
                            revokedAt: string | null;
                        }[];
                        memberships: {
                            organization: {
                                slug: string;
                                name: string;
                            };
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        sponsorAccess: {
                            sponsor: string;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        invitationsSent: {
                            organization: string;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            acceptedAt: string | null;
                            /** Format: date-time */
                            revokedAt: string | null;
                        }[];
                        registrations: {
                            id: string;
                            tournament: {
                                slug: string;
                                name: string;
                            };
                            teamName: string;
                            club: string;
                            managerName: string;
                            phone: string;
                            players: unknown;
                            /** @enum {string} */
                            status: "PENDING_PAYMENT" | "CONFIRMED" | "WAITLISTED" | "EXPIRED" | "CANCELLED";
                            totalCents: number;
                            /** Format: date-time */
                            paidAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        follows: {
                            /** @enum {string} */
                            kind: "TOURNAMENT" | "TEAM";
                            target: string;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        pushSubscriptions: {
                            service: string;
                            tournaments: string[];
                            teams: string[];
                            kickoff: boolean;
                            goals: boolean;
                            results: boolean;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            lastSentAt: string | null;
                        }[];
                        photos: {
                            tournament: string;
                            url: string;
                            caption: string | null;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        notifications: {
                            /** @enum {string} */
                            kind: "REGISTRATION_CONFIRMED" | "WAITLIST_OFFER" | "REFUNDED" | "WITHDRAWN" | "TOURNAMENT_CANCELLED" | "CONVOCATION" | "SCHEDULE_CHANGED" | "TEAM_RECAP" | "NEW_REGISTRATION" | "SPONSOR_PAID" | "REPORT_RECEIVED";
                            title: string;
                            body: string;
                            url: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            readAt: string | null;
                        }[];
                    };
                };
            };
        };
    };
    AccountController_delete_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    email: string;
                };
            };
        };
        responses: {
            /** @description Compte supprimé, session fermée */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Adresse de confirmation différente */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Seul propriétaire d’un club, ou compte de test */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    HealthController_live: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    HealthController_ready: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The Health Check is successful */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @example ok
                         * @enum {string}
                         */
                        status?: "ok" | "degraded";
                        /**
                         * @example {
                         *       "database": {
                         *         "status": "up",
                         *         "responseTime": 12
                         *       }
                         *     }
                         */
                        info?: {
                            [key: string]: {
                                /** @enum {string} */
                                status: "up" | "degraded" | "down";
                                /** @description Time the health indicator took to respond, in ms */
                                responseTime?: number;
                            } & {
                                [key: string]: unknown;
                            };
                        } | null;
                        /** @example {} */
                        error?: {
                            [key: string]: {
                                /** @enum {string} */
                                status: "up" | "degraded" | "down";
                                /** @description Time the health indicator took to respond, in ms */
                                responseTime?: number;
                            } & {
                                [key: string]: unknown;
                            };
                        } | null;
                        /**
                         * @example {
                         *       "database": {
                         *         "status": "up",
                         *         "responseTime": 12
                         *       }
                         *     }
                         */
                        details?: {
                            [key: string]: {
                                /** @enum {string} */
                                status: "up" | "degraded" | "down";
                                /** @description Time the health indicator took to respond, in ms */
                                responseTime?: number;
                            } & {
                                [key: string]: unknown;
                            };
                        };
                    };
                };
            };
            /** @description The Health Check is not successful */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @example error
                         * @enum {string}
                         */
                        status?: "error" | "shutting_down";
                        /**
                         * @example {
                         *       "database": {
                         *         "status": "up",
                         *         "responseTime": 12
                         *       }
                         *     }
                         */
                        info?: {
                            [key: string]: {
                                /** @enum {string} */
                                status: "up" | "degraded" | "down";
                                /** @description Time the health indicator took to respond, in ms */
                                responseTime?: number;
                            } & {
                                [key: string]: unknown;
                            };
                        } | null;
                        /**
                         * @example {
                         *       "redis": {
                         *         "status": "down",
                         *         "message": "Could not connect",
                         *         "responseTime": 3005
                         *       }
                         *     }
                         */
                        error?: {
                            [key: string]: {
                                /** @enum {string} */
                                status: "up" | "degraded" | "down";
                                /** @description Time the health indicator took to respond, in ms */
                                responseTime?: number;
                            } & {
                                [key: string]: unknown;
                            };
                        } | null;
                        /**
                         * @example {
                         *       "database": {
                         *         "status": "up",
                         *         "responseTime": 12
                         *       },
                         *       "redis": {
                         *         "status": "down",
                         *         "message": "Could not connect",
                         *         "responseTime": 3005
                         *       }
                         *     }
                         */
                        details?: {
                            [key: string]: {
                                /** @enum {string} */
                                status: "up" | "degraded" | "down";
                                /** @description Time the health indicator took to respond, in ms */
                                responseTime?: number;
                            } & {
                                [key: string]: unknown;
                            };
                        };
                    };
                };
            };
        };
    };
    PublicController_search_v1: {
        parameters: {
            query: {
                cursor?: string;
                limit?: number;
                lat: number;
                lng: number;
                radiusKm?: number;
                sport?: "football" | "handball" | "basketball" | "volleyball" | "rugby";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            slug: string;
                            name: string;
                            /** @enum {string} */
                            sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                            organizer: string;
                            /** Format: date-time */
                            startsAt: string;
                            /** Format: date-time */
                            endsAt: string;
                            venue: {
                                name: string;
                                city: string;
                                lat: number;
                                lng: number;
                                outdoor: boolean;
                            };
                            categories: string[];
                            teamCount: number;
                            maxTeams: number;
                            feeCents: number;
                            /** @enum {string} */
                            status: "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                            cancellation?: {
                                /** Format: date-time */
                                at: string;
                                reason: string;
                            };
                            distanceKm: number;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Paramètre, limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_sitemap_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        tournaments: {
                            slug: string;
                            /** Format: date-time */
                            endsAt: string;
                        }[];
                    };
                };
            };
        };
    };
    PublicController_detail_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        slug: string;
                        name: string;
                        /** @enum {string} */
                        sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                        organizer: string;
                        /** Format: date-time */
                        startsAt: string;
                        /** Format: date-time */
                        endsAt: string;
                        venue: {
                            name: string;
                            city: string;
                            lat: number;
                            lng: number;
                            outdoor: boolean;
                        };
                        categories: string[];
                        teamCount: number;
                        maxTeams: number;
                        feeCents: number;
                        /** @enum {string} */
                        status: "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                        cancellation?: {
                            /** Format: date-time */
                            at: string;
                            reason: string;
                        };
                        /** @enum {string} */
                        format: "single-group" | "groups-knockout" | "knockout" | "swiss";
                        swissRounds?: number;
                        teams: {
                            id: string;
                            name: string;
                            shortName: string;
                            club: string;
                            group?: string;
                            /** @enum {boolean} */
                            forfeit?: true;
                        }[];
                        matches: {
                            id: string;
                            /** @enum {string} */
                            phase: "groups" | "round-of-32" | "round-of-16" | "quarter" | "semi" | "third-place" | "final" | "swiss";
                            group?: string;
                            field: string;
                            /** Format: date-time */
                            startsAt: string;
                            homeTeamId: string | null;
                            awayTeamId: string | null;
                            homePlaceholder?: string;
                            awayPlaceholder?: string;
                            scoreHome: number;
                            scoreAway: number;
                            /** @enum {string} */
                            status: "SCHEDULED" | "LIVE" | "FINISHED";
                            minute?: number;
                            round?: number;
                            /** @enum {string} */
                            winner?: "home" | "away";
                            /** @enum {string} */
                            forfeit?: "home" | "away";
                        }[];
                        standings: {
                            group: string;
                            rows: {
                                teamId: string;
                                played: number;
                                won: number;
                                drawn: number;
                                lost: number;
                                goalsFor: number;
                                goalsAgainst: number;
                                bonus: number;
                                points: number;
                                buchholz?: number;
                                byes?: number;
                            }[];
                        }[];
                        rules: {
                            points: {
                                win: number;
                                draw: number;
                                loss: number;
                            };
                            losingBonus: {
                                margin: number;
                                points: number;
                            } | null;
                            tiebreakers: ("headToHead" | "difference" | "scored" | "wins" | "conceded")[];
                        };
                    };
                };
            };
            /** @description Tournoi inconnu ou non publié */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_matches_v1: {
        parameters: {
            query?: {
                day?: string;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date */
                        day: string;
                        days: string[];
                        /** Format: date */
                        previousDay: string | null;
                        /** Format: date */
                        nextDay: string | null;
                        slots: {
                            /** Format: date-time */
                            startsAt: string;
                            phases: {
                                /** @enum {string} */
                                phase: "groups" | "round-of-32" | "round-of-16" | "quarter" | "semi" | "third-place" | "final" | "swiss";
                                matches: {
                                    id: string;
                                    /** @enum {string} */
                                    phase: "groups" | "round-of-32" | "round-of-16" | "quarter" | "semi" | "third-place" | "final" | "swiss";
                                    group?: string;
                                    field: string;
                                    /** Format: date-time */
                                    startsAt: string;
                                    homeTeamId: string | null;
                                    awayTeamId: string | null;
                                    homePlaceholder?: string;
                                    awayPlaceholder?: string;
                                    scoreHome: number;
                                    scoreAway: number;
                                    /** @enum {string} */
                                    status: "SCHEDULED" | "LIVE" | "FINISHED";
                                    minute?: number;
                                    round?: number;
                                    /** @enum {string} */
                                    winner?: "home" | "away";
                                    /** @enum {string} */
                                    forfeit?: "home" | "away";
                                }[];
                            }[];
                        }[];
                    };
                };
            };
            /** @description Journée mal formée (AAAA-MM-JJ) */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi inconnu ou non publié */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_live_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date-time */
                        asOf: string;
                        /** @enum {string} */
                        status: "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                        matches: {
                            id: string;
                            /** @enum {string} */
                            status: "SCHEDULED" | "LIVE" | "FINISHED";
                            scoreHome: number;
                            scoreAway: number;
                            minute?: number;
                            /** @enum {string} */
                            winner?: "home" | "away";
                            /** Format: date-time */
                            updatedAt: string | null;
                        }[];
                    };
                };
            };
            /** @description Tournoi inconnu ou non publié */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_matchLive_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
                matchId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date-time */
                        asOf: string;
                        /** @enum {string} */
                        status: "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                        match: {
                            id: string;
                            /** @enum {string} */
                            status: "SCHEDULED" | "LIVE" | "FINISHED";
                            scoreHome: number;
                            scoreAway: number;
                            minute?: number;
                            /** @enum {string} */
                            winner?: "home" | "away";
                            /** Format: date-time */
                            updatedAt: string | null;
                        };
                    };
                };
            };
            /** @description Match ou tournoi inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_news_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: ({
                            /** @enum {string} */
                            type: "post";
                            id: string;
                            /** @enum {string} */
                            kind: "announcement" | "result" | "poll";
                            /** Format: date-time */
                            publishedAt: string;
                            title: string;
                            body: string;
                            matchId?: string;
                            poll?: {
                                options: {
                                    id: string;
                                    label: string;
                                    votes: number;
                                }[];
                            };
                        } | {
                            /** @enum {string} */
                            type: "sponsored";
                            sponsor: {
                                id: string;
                                name: string;
                                /** @enum {string} */
                                tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                                /** Format: uri */
                                website?: string;
                            };
                        })[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi inconnu ou non publié */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_sponsors_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        exclusive: {
                            id: string;
                            name: string;
                            /** @enum {string} */
                            tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                            /** Format: uri */
                            website?: string;
                        } | null;
                        rotation: {
                            id: string;
                            name: string;
                            /** @enum {string} */
                            tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                            /** Format: uri */
                            website?: string;
                        }[];
                        fields: {
                            field: string;
                            sponsor: {
                                id: string;
                                name: string;
                                /** @enum {string} */
                                tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                                /** Format: uri */
                                website?: string;
                            };
                        }[];
                    };
                };
            };
        };
    };
    PublicController_matchFeed_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
                matchId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        events: {
                            id: string;
                            /** @enum {string} */
                            type: "GOAL" | "YELLOW_CARD" | "RED_CARD" | "SAVE" | "PHOTO" | "HALF_TIME" | "FULL_TIME";
                            /** @enum {string} */
                            side?: "home" | "away";
                            minute: number;
                            player?: string;
                            assist?: string;
                            caption?: string;
                            photo?: {
                                id: string;
                                /** Format: uri */
                                url: string;
                                width: number;
                                height: number;
                            };
                            score: {
                                home: number;
                                away: number;
                            };
                        }[];
                        reactions: {
                            CLAP: number;
                            FIRE: number;
                            WOW: number;
                        };
                        /** Format: date-time */
                        updatedAt: string | null;
                    };
                };
            };
            /** @description Match ou tournoi inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_react_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
                matchId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    kind: "CLAP" | "FIRE" | "WOW";
                    /** Format: uuid */
                    deviceId: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        CLAP: number;
                        FIRE: number;
                        WOW: number;
                    };
                };
            };
            /** @description Match ou tournoi inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicController_vote_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                postId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    optionId: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        options: {
                            id: string;
                            label: string;
                            votes: number;
                        }[];
                    };
                };
            };
        };
    };
    PublicController_audience_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    sponsorId: string;
                    /** @enum {string} */
                    placement: "BANNER_EXCLUSIVE" | "BANNER_ROTATION" | "FIELD_LOGO" | "FEED_CARD";
                    /** @enum {string} */
                    kind: "impression" | "click";
                };
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_reporterLink_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                matchId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        token: string;
                        /** Format: uri */
                        url: string;
                        /** Format: date-time */
                        expiresAt: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Match hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_tournaments_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            slug: string;
                            name: string;
                            /** @enum {string} */
                            status: "DRAFT" | "PUBLISHED" | "IN_PROGRESS" | "CANCELLED";
                            /** Format: date-time */
                            startsAt: string;
                            city: string;
                            teamCount: number;
                            maxTeams: number;
                            /** @enum {string} */
                            sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                            venueName: string;
                            categories: string[];
                            fields: number;
                            nextEdition?: {
                                slug: string;
                                /** Format: date-time */
                                startsAt: string;
                            } | null;
                            /** Format: date-time */
                            teamRecapsSentAt?: string | null;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_createTournament_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    /** @enum {string} */
                    sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                    /** Format: date */
                    date: string;
                    startTime: string;
                    endTime: string;
                    venueName: string;
                    city: string;
                    lat: number;
                    lng: number;
                    fields: number;
                    outdoor: boolean;
                    categories: string[];
                    maxTeams: number;
                    feeEuros: number;
                    /** Format: date */
                    registrationDeadline: string;
                    /** @enum {string} */
                    format: "single-group" | "groups-knockout" | "knockout" | "swiss";
                    matchMinutes: number;
                    breakMinutes: number;
                    rules?: {
                        points: {
                            win: number;
                            draw: number;
                            loss: number;
                        };
                        losingBonus: {
                            margin: number;
                            points: number;
                        } | null;
                        tiebreakers: ("headToHead" | "difference" | "scored" | "wins" | "conceded")[];
                    };
                    previousEdition?: {
                        slug: string;
                        inviteTeams: boolean;
                        renewSponsors?: boolean;
                    };
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        slug: string;
                        name: string;
                        /** @enum {string} */
                        status: "DRAFT" | "PUBLISHED" | "IN_PROGRESS" | "CANCELLED";
                        /** Format: date-time */
                        startsAt: string;
                        city: string;
                        teamCount: number;
                        maxTeams: number;
                        /** @enum {string} */
                        sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                        venueName: string;
                        categories: string[];
                        fields: number;
                        nextEdition?: {
                            slug: string;
                            /** Format: date-time */
                            startsAt: string;
                        } | null;
                        /** Format: date-time */
                        teamRecapsSentAt?: string | null;
                    };
                };
            };
            /** @description Idempotency-Key invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Requête de même clé encore en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_nextEdition_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        draft: {
                            name: string;
                            /** @enum {string} */
                            sport: "football" | "handball" | "basketball" | "volleyball" | "rugby";
                            /** Format: date */
                            date: string;
                            startTime: string;
                            endTime: string;
                            venueName: string;
                            city: string;
                            lat: number;
                            lng: number;
                            fields: number;
                            outdoor: boolean;
                            categories: string[];
                            maxTeams: number;
                            feeEuros: number;
                            /** Format: date */
                            registrationDeadline: string;
                            /** @enum {string} */
                            format: "single-group" | "groups-knockout" | "knockout" | "swiss";
                            matchMinutes: number;
                            breakMinutes: number;
                            rules?: {
                                points: {
                                    win: number;
                                    draw: number;
                                    loss: number;
                                };
                                losingBonus: {
                                    margin: number;
                                    points: number;
                                } | null;
                                tiebreakers: ("headToHead" | "difference" | "scored" | "wins" | "conceded")[];
                            };
                        };
                        previous: {
                            slug: string;
                            name: string;
                            /** Format: date-time */
                            startsAt: string;
                            teams: number;
                            invited: boolean;
                            sponsors: number;
                            partners: {
                                name: string;
                                /** @enum {string} */
                                tier: "BRONZE" | "SILVER" | "GOLD" | "FIELD";
                                field: string | null;
                                totalCents: number;
                            }[];
                            sponsorsRenewed: boolean;
                            packages: {
                                /** @enum {string} */
                                tier: "BRONZE" | "SILVER" | "GOLD" | "FIELD";
                                priceCents: number;
                            }[];
                        };
                        existing: {
                            slug: string;
                            name: string;
                        } | null;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_schedule_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        matchMinutes: number;
                        breakMinutes: number;
                        fields: string[];
                        /** Format: date-time */
                        changedAt: string | null;
                        slots: {
                            match: string;
                            field: string;
                            minutes: number;
                            day: string;
                            /** @enum {string} */
                            status: "SCHEDULED" | "LIVE" | "FINISHED";
                            movable: boolean;
                            teams: string[];
                            dependsOn: string[];
                        }[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_saveSchedule_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: date-time */
                    expectedChangedAt?: string | null;
                    slots: {
                        match: string;
                        field: string;
                        minutes: number;
                    }[];
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        updated: number;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou match hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Match déjà commencé, ou planning changé depuis `expectedChangedAt` */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_moveMatches_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    moves: {
                        match: string;
                        from: {
                            field: string;
                            minutes: number;
                        };
                        to: {
                            field: string;
                            minutes: number;
                        };
                    }[];
                };
            };
        };
        responses: {
            /** @description Planning à jour après les déplacements */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        matchMinutes: number;
                        breakMinutes: number;
                        fields: string[];
                        /** Format: date-time */
                        changedAt: string | null;
                        slots: {
                            match: string;
                            field: string;
                            minutes: number;
                            day: string;
                            /** @enum {string} */
                            status: "SCHEDULED" | "LIVE" | "FINISHED";
                            movable: boolean;
                            teams: string[];
                            dependsOn: string[];
                        }[];
                    };
                };
            };
            /** @description Déplacements invalides (au plus 20, un par match) */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi ou match hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Planning changé entre-temps, match commencé ou terminé, tournoi clos */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Terrain occupé, équipe déjà en jeu, ordre poule → tableau, terrain inconnu ou fin après minuit */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_sponsors_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        packages: {
                            /** @enum {string} */
                            tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                            priceCents: number;
                            inventory: number;
                            taken: number;
                        }[];
                        sponsors: {
                            id: string;
                            sponsorId: string;
                            name: string;
                            /** Format: email */
                            email?: string;
                            /** @enum {string} */
                            status: "PROSPECT" | "INVITED" | "PAID";
                            /** @enum {string} */
                            tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                            field?: string;
                            impressions: number;
                            clicks: number;
                            paidOnline: boolean;
                            invoiceNumber: string | null;
                            billingAddressKnown: boolean;
                            /** Format: date-time */
                            reportSentAt?: string | null;
                            /** @enum {string|null} */
                            reportStatus?: "SENT" | "OPTED_OUT" | null;
                            reportToken?: string;
                        }[];
                        prospects: {
                            id: string;
                            name: string;
                            /** Format: email */
                            email?: string;
                        }[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_invite_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    sponsorId?: string;
                    name?: string;
                    /** Format: email */
                    email?: string;
                    /** @enum {string} */
                    tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                    field?: string;
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        sponsorId: string;
                        name: string;
                        /** Format: email */
                        email?: string;
                        /** @enum {string} */
                        status: "PROSPECT" | "INVITED" | "PAID";
                        /** @enum {string} */
                        tier: "GOLD" | "SILVER" | "BRONZE" | "FIELD";
                        field?: string;
                        impressions: number;
                        clicks: number;
                        paidOnline: boolean;
                        invoiceNumber: string | null;
                        billingAddressKnown: boolean;
                        /** Format: date-time */
                        reportSentAt?: string | null;
                        /** @enum {string|null} */
                        reportStatus?: "SENT" | "OPTED_OUT" | null;
                        reportToken?: string;
                        /** Format: uri */
                        inviteUrl: string;
                        emailed: boolean;
                    };
                };
            };
            /** @description Idempotency-Key invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Pack épuisé, sponsor déjà présent ou requête de même clé en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_update_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    status: "INVITED" | "PAID";
                };
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerController_createPost_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
                /** @description Clé unique de la demande (8 à 100 caractères : lettres, chiffres, _ ou -). La même clé rejoue la première réponse pendant 24 heures. */
                "Idempotency-Key"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    kind: "announcement" | "poll";
                    title: string;
                    /** @default  */
                    body?: string;
                    options?: string[];
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        /** Format: date-time */
                        publishedAt: string;
                    };
                };
            };
            /** @description Idempotency-Key invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Requête de même clé encore en cours */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Idempotency-Key déjà utilisée pour un autre corps */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ReporterController_match_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        token: string;
                        tournamentSlug: string;
                        tournamentName: string;
                        matchId: string;
                        /** @enum {string} */
                        phase: "groups" | "round-of-32" | "round-of-16" | "quarter" | "semi" | "third-place" | "final" | "swiss";
                        field: string;
                        /** Format: date-time */
                        startsAt: string;
                        home: {
                            name: string;
                            shortName: string;
                            players: {
                                number: number;
                                name: string;
                            }[];
                        };
                        away: {
                            name: string;
                            shortName: string;
                            players: {
                                number: number;
                                name: string;
                            }[];
                        };
                        matchMinutes: number;
                        /** @enum {string} */
                        status: "SCHEDULED" | "LIVE" | "FINISHED";
                    };
                };
            };
            /** @description Lien invalide, expiré ou révoqué */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ReporterController_record_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    clientEventId: string;
                    /** @enum {string} */
                    type: "GOAL" | "YELLOW_CARD" | "RED_CARD" | "SAVE" | "PHOTO" | "HALF_TIME" | "FULL_TIME" | "CANCEL";
                    /** @enum {string} */
                    side?: "home" | "away";
                    minute: number;
                    player?: string;
                    assist?: string;
                    caption?: string;
                    photoId?: string;
                    cancels?: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        score: {
                            home: number;
                            away: number;
                        };
                        /** @enum {string} */
                        status: "SCHEDULED" | "LIVE" | "FINISHED";
                    };
                };
            };
            /** @description Lien invalide, expiré ou révoqué */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi plus public, match terminé (seule la fin s’annule), annulation impossible, ou clientEventId déjà utilisé pour une autre saisie */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ReporterController_requestPhoto_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    contentType: "image/jpeg" | "image/webp";
                    bytes: number;
                    width: number;
                    height: number;
                    caption?: string;
                    /** @enum {boolean} */
                    consent: true;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        photoId: string;
                        /** Format: uri */
                        uploadUrl: string;
                        headers: {
                            [key: string]: string;
                        };
                        /** Format: date-time */
                        expiresAt: string;
                    };
                };
            };
            /** @description Lien invalide, expiré ou révoqué */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Limite de photos du match, ou trop de requêtes */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Stockage non configuré */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ReporterController_confirmPhoto_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
                photoId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        /** Format: uri */
                        url: string;
                        width: number;
                        height: number;
                        caption: string | null;
                        matchCode: string | null;
                        highlight: boolean;
                        /** @enum {string} */
                        source: "reporter" | "club";
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Lien invalide, expiré ou révoqué */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Fichier pas encore arrivé */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Fichier non conforme */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ReporterLinksController_revoke_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                matchId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Match hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ClubsController_create_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    city?: string;
                    referralCode?: string;
                };
            };
        };
        responses: {
            /** @description Compte à jour, avec le nouveau club */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        email: string;
                        firstName: string | null;
                        lastName: string | null;
                        needsProfile: boolean;
                        providers: ("EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT")[];
                        memberships: {
                            organization: {
                                slug: string;
                                name: string;
                            };
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                        }[];
                        sponsors: {
                            id: string;
                            name: string;
                            organization: string;
                        }[];
                        platformAdmin: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Nombre maximal de clubs atteint */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MembersController_members_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            userId: string;
                            firstName: string | null;
                            lastName: string | null;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            joinedAt: string;
                            you: boolean;
                        }[];
                        nextCursor: string | null;
                        organization: {
                            slug: string;
                            name: string;
                            city: string | null;
                        };
                        /** @enum {string} */
                        yourRole: "OWNER" | "ADMIN" | "STAFF";
                        invitations: {
                            id: string;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            expiresAt: string;
                            invitedBy: string | null;
                        }[];
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MembersController_invite_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    email: string;
                    /** @enum {string} */
                    role: "OWNER" | "ADMIN" | "STAFF";
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            userId: string;
                            firstName: string | null;
                            lastName: string | null;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            joinedAt: string;
                            you: boolean;
                        }[];
                        nextCursor: string | null;
                        organization: {
                            slug: string;
                            name: string;
                            city: string | null;
                        };
                        /** @enum {string} */
                        yourRole: "OWNER" | "ADMIN" | "STAFF";
                        invitations: {
                            id: string;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            expiresAt: string;
                            invitedBy: string | null;
                        }[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Déjà membre du club */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Plus de 30 invitations par heure */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MembersController_revoke_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invitation introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MembersController_remove_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Dernier propriétaire du club */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Membre introuvable ou rôle insuffisant */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MembersController_updateRole_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    role: "OWNER" | "ADMIN" | "STAFF";
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            userId: string;
                            firstName: string | null;
                            lastName: string | null;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            joinedAt: string;
                            you: boolean;
                        }[];
                        nextCursor: string | null;
                        organization: {
                            slug: string;
                            name: string;
                            city: string | null;
                        };
                        /** @enum {string} */
                        yourRole: "OWNER" | "ADMIN" | "STAFF";
                        invitations: {
                            id: string;
                            email: string;
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                            expiresAt: string;
                            invitedBy: string | null;
                        }[];
                    };
                };
            };
            /** @description Dernier propriétaire du club */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Membre introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    InvitationsController_invitation_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        organization: {
                            slug: string;
                            name: string;
                            city: string | null;
                        };
                        /** @enum {string} */
                        role: "OWNER" | "ADMIN" | "STAFF";
                        email: string;
                        invitedBy: string | null;
                        expiresAt: string;
                        /** @enum {string} */
                        status: "PENDING" | "ACCEPTED" | "EXPIRED" | "REVOKED";
                    };
                };
            };
            /** @description Lien inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    InvitationsController_accept_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Compte à jour, avec le club rejoint */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                        email: string;
                        firstName: string | null;
                        lastName: string | null;
                        needsProfile: boolean;
                        providers: ("EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK" | "ECOCLUBSPORT")[];
                        memberships: {
                            organization: {
                                slug: string;
                                name: string;
                            };
                            /** @enum {string} */
                            role: "OWNER" | "ADMIN" | "STAFF";
                        }[];
                        sponsors: {
                            id: string;
                            name: string;
                            organization: string;
                        }[];
                        platformAdmin: boolean;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invitation expirée, annulée ou utilisée */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Compte d’une autre adresse */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicRegulationsController_regulations_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        text: string;
                        blocks: ({
                            /** @enum {string} */
                            type: "heading";
                            level: 1 | 2 | 3;
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "paragraph";
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "list";
                            ordered: boolean;
                            items: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[][];
                        })[];
                        generated: boolean;
                        version: number;
                        /** Format: date-time */
                        updatedAt: string | null;
                        tournamentName: string;
                    };
                };
            };
            /** @description Tournoi inconnu ou non publié */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegulationsController_regulations_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        text: string;
                        blocks: ({
                            /** @enum {string} */
                            type: "heading";
                            level: 1 | 2 | 3;
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "paragraph";
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "list";
                            ordered: boolean;
                            items: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[][];
                        })[];
                        generated: boolean;
                        version: number;
                        /** Format: date-time */
                        updatedAt: string | null;
                        template: string;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegulationsController_save_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    text: string | null;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        text: string;
                        blocks: ({
                            /** @enum {string} */
                            type: "heading";
                            level: 1 | 2 | 3;
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "paragraph";
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "list";
                            ordered: boolean;
                            items: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[][];
                        })[];
                        generated: boolean;
                        version: number;
                        /** Format: date-time */
                        updatedAt: string | null;
                        template: string;
                    };
                };
            };
            /** @description Texte vide ou de plus de 20 000 caractères */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors de l’organisation */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerRegulationsController_version_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
                version: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        version: number;
                        text: string;
                        blocks: ({
                            /** @enum {string} */
                            type: "heading";
                            level: 1 | 2 | 3;
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "paragraph";
                            content: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[];
                        } | {
                            /** @enum {string} */
                            type: "list";
                            ordered: boolean;
                            items: {
                                text: string;
                                /** @enum {boolean} */
                                strong?: true;
                                href?: string;
                            }[][];
                        })[];
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description Version invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors de l’organisation, ou version jamais figée */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PushController_config_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        publicKey: string | null;
                    };
                };
            };
        };
    };
    PushController_subscribe_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: starts_with */
                    endpoint: string;
                    keys: {
                        p256dh: string;
                        auth: string;
                    };
                    follows: {
                        tournaments: string[];
                        teams: string[];
                    };
                    preferences: {
                        kickoff: boolean;
                        goals: boolean;
                        results: boolean;
                    };
                };
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Notifications non configurées */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PushController_unsubscribe_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uri */
                    endpoint: string;
                };
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    FollowsController_get_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        tournaments: string[];
                        teams: string[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    FollowsController_replace_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    tournaments: string[];
                    teams: string[];
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        tournaments: string[];
                        teams: string[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    FollowsController_merge_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    tournaments: string[];
                    teams: string[];
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        tournaments: string[];
                        teams: string[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    NotificationsController_list_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            id: string;
                            /** @enum {string} */
                            kind: "REGISTRATION_CONFIRMED" | "WAITLIST_OFFER" | "REFUNDED" | "WITHDRAWN" | "TOURNAMENT_CANCELLED" | "CONVOCATION" | "SCHEDULE_CHANGED" | "TEAM_RECAP" | "NEW_REGISTRATION" | "SPONSOR_PAID" | "REPORT_RECEIVED";
                            title: string;
                            body: string;
                            url: string;
                            tournamentSlug: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            readAt: string | null;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    NotificationsController_unreadCount_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        count: number;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    NotificationsController_markRead_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    ids: string[];
                } | {
                    /** @enum {boolean} */
                    all: true;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        count: number;
                    };
                };
            };
            /** @description Corps invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Une notification est inconnue ou d’un autre compte */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicReportsController_report_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    postId?: string;
                    photoId?: string;
                    /** @enum {string} */
                    reason: "ILLEGAL" | "ABUSE" | "PRIVACY" | "SPAM" | "OTHER";
                    /** @default  */
                    details?: string;
                    contactEmail?: string;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: string;
                    };
                };
            };
            /** @description Tournoi ou actualité introuvable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Trop de signalements en une heure, ou trop de requêtes */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlatformController_overview_v1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        counts: {
                            accounts: number;
                            clubs: number;
                            tournaments: {
                                published: number;
                                inProgress: number;
                                drafts: number;
                            };
                            confirmedRegistrations: number;
                            paidCents: number;
                            serviceFeeCents: number;
                            openReports: number;
                            referredClubs: number;
                        };
                        services: {
                            mail: boolean;
                            payments: {
                                secretKey: boolean;
                                webhook: boolean;
                                connectWebhook: boolean;
                                testMode: boolean;
                            };
                            push: boolean;
                            oauth: ("GOOGLE" | "APPLE" | "FACEBOOK")[];
                            queues: boolean;
                            testAccounts: boolean;
                        };
                    };
                };
            };
            /** @description Réservé aux admins de la plateforme */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlatformController_reports_v1: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
                status?: "OPEN" | "HIDDEN" | "DISMISSED";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            id: string;
                            /** @enum {string} */
                            status: "OPEN" | "HIDDEN" | "DISMISSED";
                            /** @enum {string} */
                            reason: "ILLEGAL" | "ABUSE" | "PRIVACY" | "SPAM" | "OTHER";
                            details: string;
                            contactEmail: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            tournament: {
                                slug: string;
                                name: string;
                                organization: string;
                                hidden: boolean;
                            };
                            post: {
                                id: string;
                                title: string;
                                body: string;
                                hidden: boolean;
                            } | null;
                            photo: {
                                id: string;
                                /** Format: uri */
                                url: string | null;
                                caption: string | null;
                                hidden: boolean;
                            } | null;
                        }[];
                        nextCursor: string | null;
                    };
                };
            };
            /** @description Limite ou curseur invalide */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Réservé aux admins de la plateforme */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlatformController_hide_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Réservé aux admins de la plateforme */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlatformController_dismiss_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Réservé aux admins de la plateforme */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    OrganizerReferralController_referral_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        code: string;
                        url: string;
                        clubs: {
                            name: string;
                            city: string | null;
                            /** Format: date-time */
                            joinedAt: string;
                            active: boolean;
                        }[];
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PublicReferralController_lookup_v1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        club: {
                            name: string;
                            city: string | null;
                        };
                    };
                };
            };
            /** @description Code inconnu */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    DashboardController_get_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        tournaments: {
                            slug: string;
                            name: string;
                            /** @enum {string} */
                            status: "DRAFT" | "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                            /** Format: date-time */
                            startsAt: string;
                            teamCount: number;
                            maxTeams: number;
                            registrations: {
                                confirmed: number;
                                pending: number;
                                waitlisted: number;
                            };
                            collectedCents: number;
                            serviceFeeCents: number;
                            audience: {
                                impressions: number;
                                clicks: number;
                            };
                        }[];
                        totals: {
                            tournaments: number;
                            teams: number;
                            collectedCents: number;
                            impressions: number;
                            clicks: number;
                        };
                        payouts: {
                            availableCents: number;
                            pendingCents: number;
                            recent: {
                                amountCents: number;
                                /** Format: date-time */
                                arrivalDate: string;
                                status: string;
                            }[];
                        } | null;
                    };
                };
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    DashboardController_registrations_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Fichier CSV (séparateur « ; », UTF-8) */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    DashboardController_players_v1: {
        parameters: {
            query?: never;
            header?: {
                /** @description Club concerné (slug), si le compte en a plusieurs */
                "X-Organization"?: string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Fichier CSV (séparateur « ; », UTF-8) */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Connexion requise */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Tournoi hors du club */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
