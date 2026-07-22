-- AlterTable
ALTER TABLE "Conversations" ALTER COLUMN "isGroup" DROP NOT NULL,
ALTER COLUMN "isGroup" SET DEFAULT false;
