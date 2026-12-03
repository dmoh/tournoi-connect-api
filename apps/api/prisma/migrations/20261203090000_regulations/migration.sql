-- Règlement du tournoi : texte du club, version, et preuve d'acceptation à l'inscription.
-- AlterTable
ALTER TABLE "registration" ADD COLUMN     "regulations_accepted_at" TIMESTAMPTZ,
ADD COLUMN     "regulations_version" INTEGER;

-- AlterTable
ALTER TABLE "tournament" ADD COLUMN     "regulations_text" TEXT,
ADD COLUMN     "regulations_updated_at" TIMESTAMPTZ,
ADD COLUMN     "regulations_version" INTEGER NOT NULL DEFAULT 0;
