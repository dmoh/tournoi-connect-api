# Tournoi Connect — API

API, worker, moteur de tournoi et contrats de la plateforme Tournoi Connect.
Le front (PWA Angular) vit dans [tournoi-connect-front](https://github.com/dmoh/tournoi-connect-front).

## Stack

- Node 26 LTS, pnpm 12 (espace de travail)
- NestJS 12 en ESM sur Fastify 5, TypeScript 6 strict
- PostgreSQL 17 et Prisma 7 (pilote `pg`, migrations versionnées), ADR-002 et ADR-003
- Validation par schémas zod (pipe Standard Schema natif de NestJS 12) ; les mêmes schémas produisent le contrat OpenAPI
- Erreurs au format `application/problem+json`, sondes de santé `@nestjs/terminus`
- Vitest (unitaires et e2e), oxlint, Prettier

## Structure

```text
apps/api/            API NestJS ; le worker est le même code démarré par src/worker.ts
packages/engine/     moteur de tournoi, TypeScript pur → @dmoh/tournoi-connect-engine
packages/contracts/  types générés depuis apps/api/openapi.json → @dmoh/tournoi-connect-contracts
infra/               docker-compose local, Dockerfile (API et worker)
docs/adr/            décisions d'architecture
.github/workflows/   CI (ci.yml), CD (cd.yml, deploy.yml)
```

## Démarrer

```bash
nvm use                 # Node 26
npm install -g pnpm@12.18.0
pnpm install
cp .env.example .env
pnpm infra:up           # Postgres + PostGIS, Redis, Mailpit, MinIO
pnpm db:deploy          # applique les migrations
pnpm build && pnpm db:seed   # données de démonstration (jamais en production)
pnpm dev                # API sur http://localhost:3000 — Swagger sur /api/docs
pnpm dev:worker         # worker
```

## Commandes

| Commande                      | Rôle                                                |
| ----------------------------- | --------------------------------------------------- |
| `pnpm lint`                   | oxlint sur tous les paquets                         |
| `pnpm typecheck`              | `tsc --noEmit` sur tous les paquets                 |
| `pnpm test` / `pnpm test:e2e` | tests unitaires / e2e                               |
| `pnpm build`                  | build de l'API et des paquets                       |
| `pnpm openapi`                | régénère `openapi.json` et les types de `contracts` |
| `pnpm db:migrate`             | crée une migration depuis `prisma/schema.prisma`    |
| `pnpm db:deploy`              | applique les migrations                             |
| `pnpm db:seed`                | charge les données de démonstration                 |
| `pnpm format`                 | Prettier                                            |

## CI/CD

- **CI** (`ci.yml`, chaque pull request et chaque push sur `main`) : format, lint, types, tests unitaires et e2e, build, contrat OpenAPI à jour, gitleaks, audit des dépendances, build de l'image.
- **CD** (`cd.yml`) :
  - push sur `main` → image `ghcr.io/dmoh/tournoi-connect-api:preprod`, puis déploiement en préprod (https://api.preprod.tournoi-connect.com) ;
  - tag `vX.Y.Z` → image versionnée, publication de `@dmoh/tournoi-connect-engine` et `@dmoh/tournoi-connect-contracts` sur GitHub Packages, puis déploiement en production (https://api.tournoi-connect.com).
- **Déploiement** (`deploy.yml`) : rôle IAM assumé par OIDC (aucune clé AWS dans GitHub), archive de l'image déposée dans S3, puis `deploy.sh` lancé sur le serveur par SSM : migrations Prisma, puis API et worker relancés.
- **Infrastructure** : Terraform dans [`infra/aws`](infra/aws/README.md) (réseau, serveurs, RDS, DNS, vitrine, rôles OIDC, coûts).
- Pour exiger une validation manuelle avant la production : Settings → Environments → `production` → Required reviewers.

## Comptes de test

Créés par `seedDemo` (poste local, tests e2e, préprod). Connexion par code :

- **en local**, le code s'affiche dans le journal de l'API (`MAIL_TRANSPORT=log`) ;
- **en préprod**, aucun email ne part vers ces adresses ; le code fixe se lit dans SSM :
  `aws ssm get-parameter --with-decryption --name /tournoi-connect/preprod/TEST_ACCOUNTS_CODE --query Parameter.Value --output text`.
  Il faut toujours demander un code avant de le saisir, et les limites (5 essais par code, 5 codes par heure, 20 essais ratés par adresse sur 24 heures) s'appliquent.

Le code fixe n'est actif qu'avec `ALLOW_TEST_ACCOUNTS=true` (posé par Terraform en préprod, avec `seed_demo`) ; sans ce drapeau, `TEST_ACCOUNTS_CODE` est ignoré et les comptes de test reçoivent un code ordinaire. L'API refuse de démarrer si `TEST_ACCOUNTS_CODE` ou `ALLOW_TEST_ACCOUNTS` est renseigné avec `PUBLIC_APP_URL=https://app.tournoi-connect.com`, et si `MAIL_TRANSPORT=log` (valeur par défaut) est gardé avec une PWA en https hors localhost.

| Adresse                  | Personne       | Rôle                                                                           |
| ------------------------ | -------------- | ------------------------------------------------------------------------------ |
| `orga@example.org`       | Camille Perrin | Propriétaire de l'Étoile de l'Arve                                             |
| `admin@example.org`      | Nadia Lambert  | Admin de l'Étoile de l'Arve (sponsors, annonces, tournois)                     |
| `benevole@example.org`   | Hugo Garcia    | Bénévole de l'Étoile de l'Arve (liens rapporteur)                              |
| `multi@example.org`      | Julien Favre   | Propriétaire du Stade du Mont-Blanc et bénévole de l'Étoile (`X-Organization`) |
| `sponsor@example.org`    | Inès Roux      | Accès sponsor de la Fromagerie des Aravis                                      |
| `plateforme@example.org` | Sarah Morel    | Admin plateforme                                                               |
| `spectateur@example.org` | Paul Bernard   | Aucun rôle (spectateur connecté)                                               |

Toute autre adresse crée un compte neuf au premier code (prénom et nom demandés). Le responsable d'équipe (lot 4) et le rapporteur (lien signé, sans compte) n'ont pas de compte dédié.

## Routes disponibles

Préfixe `/api/v1` ; détail et schémas dans Swagger (`/api/docs`) et `apps/api/openapi.json`.

| Route                                                                     | Accès        | Rôle                                                                       |
| ------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------- |
| `GET /health/live`, `GET /health/ready`                                   | public       | sondes (ready vérifie Postgres)                                            |
| `GET /public/tournaments?lat&lng&radiusKm&sport&cursor&limit`             | public       | tournois en cours ou à venir dans le rayon, paginés (distance, date, id)   |
| `GET /public/tournaments/:slug`                                           | public       | page publique : équipes, matchs, classements (moteur)                      |
| `GET /public/tournaments/:slug/matches?day`                               | public       | matchs d'une journée de Paris, par créneau puis phase ; journées           |
| `GET /public/tournaments/:slug/live`                                      | public       | direct : scores des matchs en cours ou finis depuis < 30 min (cache 2 s)   |
| `GET /public/tournaments/:slug/matches/:id/live`                          | public       | direct d'un match : score, statut, minute, dernier événement (cache 2 s)   |
| `GET /public/tournaments/:slug/news?cursor&limit`                         | public       | fil News paginé, une carte sponsorisée au plus pour quatre éléments        |
| `GET /public/tournaments/:slug/sponsors`                                  | public       | bannière Or, bandeau partagé (6 au plus), sponsors de terrain              |
| `POST /public/posts/:postId/votes`                                        | public       | vote à un sondage                                                          |
| `POST /public/audience`                                                   | public       | impression ou clic d'un sponsor, cumulé par heure                          |
| `PUT /organizer/tournaments/:slug/schedule`                               | admin        | publier le planning (terrain et heure des matchs à venir)                  |
| `DELETE /organizer/tournaments/:slug/matches/:matchId/reporter-links`     | bénévole     | révoquer les liens de la table de marque d'un match                        |
| `GET /public/registrations/:code`                                         | public       | lien d'inscription : prix avec frais, places, paiements du club            |
| `POST /tournaments/:code/registrations`                                   | connecté     | inscrire son équipe (Idempotency-Key) : payée, gratuite ou attente         |
| `GET /registrations?cursor&limit`, `GET /registrations/:id`               | connecté     | mes équipes (responsable d'équipe), paginées                               |
| `POST /registrations/:id/checkout`                                        | connecté     | payer une place proposée (liste d'attente) ou reprendre un paiement expiré |
| `POST /registrations/:id/decline`                                         | connecté     | renoncer : quitter la liste d'attente ou refuser la place proposée         |
| `POST /payments/stripe/webhook`                                           | Stripe       | paiement confirmé ou remboursé, expiré, compte validé (signature)          |
| `GET /organizer/tournaments/:slug/registrations?cursor&limit&sort&status` | admin        | inscriptions d'un tournoi du club : tri, filtre de statut, paginées        |
| `POST /organizer/tournaments/:slug/registrations/:id/promote`             | admin        | promouvoir une équipe de la liste d'attente (Idempotency-Key)              |
| `GET /organizer/payments`                                                 | admin        | paiements en ligne du club (Stripe Connect)                                |
| `POST /organizer/payments/onboarding`                                     | propriétaire | lien d'activation des paiements (vérification Stripe)                      |
| `GET /push/config`                                                        | public       | clé publique VAPID (null sans notifications)                               |
| `PUT /push/subscriptions`                                                 | public       | abonner ce navigateur (suivis, préférences ; compte si connecté)           |
| `POST /push/subscriptions/delete`                                         | public       | désabonner ce navigateur                                                   |
| `GET`, `PUT /me/follows`                                                  | connecté     | suivis du compte (tournois, équipes « slug/code »)                         |
| `POST /me/follows/merge`                                                  | connecté     | ajouter les suivis de l'appareil à ceux du compte                          |
| `POST /clubs`                                                             | connecté     | créer un club (on en devient propriétaire)                                 |
| `GET /organizer/tournaments?cursor&limit`                                 | bénévole     | tournois du club, les plus proches en premier, paginés                     |
| `GET /organizer/members?cursor&limit`                                     | bénévole     | membres du club (paginés) et invitations en attente                        |
| `POST /organizer/invitations`                                             | admin        | inviter par email (lien de 7 jours, réservé à l'adresse)                   |
| `DELETE /organizer/invitations/:id`                                       | admin        | annuler une invitation                                                     |
| `PATCH /organizer/members/:userId`                                        | propriétaire | changer un rôle (toujours un propriétaire au moins)                        |
| `DELETE /organizer/members/:userId`                                       | bénévole     | quitter le club, ou retirer un membre de rôle inférieur                    |
| `GET /invitations/:token`                                                 | public       | invitation lue par son lien (adresse masquée)                              |
| `POST /invitations/:token/accept`                                         | connecté     | rejoindre le club, avec le compte de l'adresse invitée                     |
| `GET /organizer/tournaments/:slug/sponsors`                               | organisateur | packs, sponsors et audience, prospects du club                             |
| `POST /organizer/tournaments/:slug/sponsors`                              | organisateur | inviter un sponsor (pack épuisé : 409)                                     |
| `PATCH /organizer/tournament-sponsors/:id`                                | organisateur | marquer payé hors Stripe                                                   |
| `POST /organizer/tournaments/:slug/posts`                                 | organisateur | publier une annonce ou un sondage                                          |

## Liste d'attente

Quand le tournoi est complet, l'inscription part en `WAITLISTED` sans paiement. Dès qu'une place se libère (page de paiement expirée, désistement, compte supprimé, tournoi agrandi), l'API dépose une tâche dans la file `waitlist` et le worker (`WaitlistProcessor`) promeut la plus ancienne équipe en attente sous le verrou du tournoi, jamais au-delà de la capacité : inscrite aussitôt si le tournoi est gratuit, sinon place tenue 48 heures (`paymentDueAt`) avec email et push au responsable, qui paie depuis Mes équipes (`POST /registrations/:id/checkout`, page Stripe de 31 minutes) ou renonce (`decline`). À l'échéance, une tâche différée fait expirer l'offre et promeut la suivante ; un balayage toutes les dix minutes rattrape les places rendues sans webhook. L'organisateur voit le rang et l'échéance dans le tableau des inscriptions et peut promouvoir à la main. Rien n'est encaissé avant la promotion.

## Rappels avant les matchs

Toutes les minutes, le worker (`MatchRemindersProcessor`, file `match-reminder`) cherche les matchs à venir qui commencent dans les 15 minutes, dans un tournoi qui se joue (inscriptions ouvertes ou closes, en cours), non masqué, avec au moins une équipe connue. Il prévient les appareils qui suivent le tournoi ou l'une des équipes et qui gardent la préférence « coup d'envoi » : « Match dans 12 min », les équipes, le terrain et l'heure, avec un lien vers la page du match. La colonne `match.reminder_sent_for` retient l'horaire rappelé, réservé dans la même requête que la lecture : un match n'est rappelé qu'une fois, même si deux balayages se croisent, et de nouveau s'il est replanifié. Un match commencé en avance n'est plus rappelé.

## Pagination

Toutes les listes qui grandissent avec l'usage sont paginées par curseur (`apps/api/src/common/pagination.ts`) ; les autres ont une borne explicite (`take`). Aucune lecture sans limite d'une table qui grandit.

- Requête : `?cursor=<nextCursor de la page précédente>&limit=<1 à 50, 20 par défaut>`.
- Réponse : `{ items: T[], nextCursor: string | null }` ; `nextCursor` est nul sur la dernière page.
- Tri stable sur une clé composée terminée par l'id (deux dates égales se départagent par l'id) ; lecture de `limit + 1` lignes pour savoir s'il reste une page.
- Curseur opaque (base64url) lié à sa liste et à son tri : illisible, falsifié, d'une autre liste ou d'un autre tri → `400` problem+json, comme une limite hors bornes. Le curseur se renvoie tel quel, avec les mêmes filtres.
- Index : chaque tri (clé, id) a son index (migration `20261115090400_pagination_indexes`).

| Route                                            | Tri (clé du curseur)                                                          | Paramètres en plus                                                                                                                                                                                       |
| ------------------------------------------------ | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /public/tournaments` (Explorer)             | distance, début, id (croissants)                                              | `lat`, `lng`, `radiusKm`, `sport` : les mêmes d'une page à l'autre                                                                                                                                       |
| `GET /public/tournaments/:slug/news`             | publishedAt, id (décroissants)                                                | `limit` compte les posts ; les cartes sponsorisées s'ajoutent, la rotation continue d'une page à l'autre                                                                                                 |
| `GET /registrations`                             | createdAt, id (décroissants)                                                  |                                                                                                                                                                                                          |
| `GET /organizer/tournaments`                     | startsAt, id (croissants), archivés exclus                                    |                                                                                                                                                                                                          |
| `GET /organizer/tournaments/:slug/registrations` | `sort` : `createdAt` (défaut), `-createdAt`, `teamName`, `-teamName`, puis id | `status` : statut affiché (`EXPIRED` comprend les places dont le paiement a expiré)                                                                                                                      |
| `GET /organizer/members`                         | rôle (propriétaire, admin, bénévole), arrivée, id du compte                   | la réponse garde `organization`, `yourRole` et `invitations` (50 plus récentes, identiques à chaque page) ; `POST /organizer/invitations` et `PATCH /organizer/members/:userId` rendent la première page |
| `GET /public/tournaments/:slug/photos`           | createdAt, id (décroissants)                                                  | `match`, `highlights` : les mêmes d'une page à l'autre (curseur lié aux filtres)                                                                                                                         |
| `GET /organizer/tournaments/:slug/photos`        | createdAt, id (décroissants)                                                  |                                                                                                                                                                                                          |
| `GET /platform/reports`                          | createdAt, id : croissants pour `OPEN` (file à traiter), décroissants sinon   | `status` (`OPEN` par défaut) : le même d'une page à l'autre                                                                                                                                              |

Listes volontairement non paginées, bornées :

| Route ou lecture                                  | Borne                                                                      |
| ------------------------------------------------- | -------------------------------------------------------------------------- |
| `GET /public/tournaments/:slug` (équipes, matchs) | 128 équipes (maxTeams), 1000 matchs                                        |
| `GET /public/tournaments/:slug/matches?day=`      | une journée (1000 matchs au plus), 60 journées listées                     |
| `GET /public/tournaments/:slug/matches/:id/feed`  | 1000 événements (un match)                                                 |
| `GET /public/tournaments/:slug/live`              | 1000 matchs en cours ou finis depuis moins de 30 minutes                   |
| `GET /public/tournaments/:slug/sponsors`          | 100 sponsors payés (limités par les packs)                                 |
| `GET /organizer/tournaments/:slug/sponsors`       | 4 packs, 200 sponsors du tournoi, 200 prospects ; audience cumulée en base |
| `GET /organizer/payments`                         | pas une liste (état du compte Stripe)                                      |
| `GET /me/follows`                                 | ensemble synchronisé : 200 tournois et 200 équipes, les plus récents       |
| `GET /public/sitemap`                             | 50 000 tournois publiés (limite d'un sitemap.xml)                          |
| `GET /organizer/dashboard`                        | agrégats par tournoi non archivé du club, 5 derniers versements Stripe     |
| `GET /organizer/referral`                         | 200 clubs parrainés, les plus récents                                      |
| Notifications push (worker)                       | abonnements lus par lots de 500 (curseur sur l'id)                         |

## Limites de débit

`@fastify/rate-limit`, fenêtre fixe, valeurs dans `apps/api/src/common/rate-limit.ts` (`RATE_LIMITS`, posées par `@RateLimited` sur la route). Au-delà : `429` en `problem+json` avec `Retry-After` (secondes). L'IP est celle du client transmise par Caddy (`X-Forwarded-For` lu seulement depuis l'adresse locale ou le réseau privé Docker). Les limites métier (5 codes par adresse et par heure, 30 invitations par club et par heure) s'ajoutent à celles-ci.

| Route                                                      | Limite                                                                  | Clé             |
| ---------------------------------------------------------- | ----------------------------------------------------------------------- | --------------- |
| `POST /auth/code`                                          | 10 / min ; 5 / 10 min                                                   | IP ; email      |
| `POST /auth/verify`                                        | 10 / min                                                                | IP              |
| `POST /auth/refresh`                                       | 30 / min                                                                | IP              |
| `GET /auth/oauth/:provider/start`, `…/callback`            | 20 / min                                                                | IP              |
| `POST /public/audience`                                    | 300 / min                                                               | IP              |
| `POST /public/posts/:postId/votes`                         | 60 / min                                                                | IP              |
| `POST /public/tournaments/:slug/matches/:id/reactions`     | 120 / min                                                               | IP              |
| `GET /public/tournaments/:slug/live`, `…/matches/:id/live` | 1800 / min (150 pages ouvertes derrière une IP, sondage toutes les 5 s) | IP              |
| `PUT /push/subscriptions`                                  | 30 / min                                                                | IP              |
| `POST /tournaments/:code/registrations`                    | 10 / 10 min                                                             | compte          |
| `POST /reporter/:token/events`                             | 15 / 30 s (1 / 2 s, rafale 15)                                          | lien rapporteur |
| `POST /organizer/invitations`                              | 20 / min                                                                | IP              |

Les tests e2e multiplient les limites par 1000 (`createTestApp`), sauf `rate-limit.e2e-spec.ts` qui vérifie les vraies.

## Décisions provisoires

| Décision                                                                   | Pourquoi                                                              | Remplacée par                                                        |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Distance haversine en SQL, préfiltrée par une boîte lat/lng indexée        | Démarrer sans PostGIS ; résultats identiques à l'échelle d'une région | `ST_DWithin` et index GiST (plan, section 4)                         |
| Dédoublonnage des impressions par session côté PWA                         | Redis ne sert encore qu'aux files BullMQ                              | Clé Redis par session et emplacement                                 |
| Sans `REDIS_URL`, les événements d'audience s'écrivent directement en base | Tests et poste local sans Redis                                       | Redis obligatoire hors tests                                         |
| Classements calculés à la lecture avec `computeStandings` du moteur        | Volume de démonstration                                               | Classements matérialisés à la validation d'un score (P4)             |
| Compteurs des limites de débit en mémoire                                  | Un seul serveur d'API                                                 | Store Redis de `@fastify/rate-limit`                                 |
| Direct par sondage HTTP léger (`/live`, `Cache-Control` 2 s, ETag et 304)  | Un seul t3a.small : ni SSE ni WebSocket à tenir ouverts               | SSE ou WebSocket derrière Redis quand l'API aura plusieurs instances |
