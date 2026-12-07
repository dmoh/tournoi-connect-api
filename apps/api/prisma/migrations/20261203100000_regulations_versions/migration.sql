-- Règlement : texte figé de chaque version, pour retrouver celui qu'une équipe
-- a accepté après un nouvel enregistrement du club ou un changement du modèle.
-- CreateTable
CREATE TABLE "regulations_version" (
    "id" TEXT NOT NULL,
    "tournament_id" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "regulations_version_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "regulations_version_tournament_id_version_key" ON "regulations_version"("tournament_id", "version");

-- AddForeignKey
ALTER TABLE "regulations_version" ADD CONSTRAINT "regulations_version_tournament_id_fkey" FOREIGN KEY ("tournament_id") REFERENCES "tournament"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Texte déjà enregistré par un club : figé sous sa version actuelle. (Le modèle
-- généré sera figé par l'API à la prochaine inscription.)
INSERT INTO "regulations_version" ("id", "tournament_id", "version", "text", "created_at")
SELECT gen_random_uuid()::text, "id", "regulations_version", "regulations_text", COALESCE("regulations_updated_at", CURRENT_TIMESTAMP)
FROM "tournament"
WHERE "regulations_text" IS NOT NULL;
