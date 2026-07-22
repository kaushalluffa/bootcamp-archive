-- AlterTable
ALTER TABLE "Conversations" ALTER COLUMN "muted" DROP NOT NULL,
ALTER COLUMN "muted" SET DEFAULT false;

-- AlterTable
ALTER TABLE "Message" ALTER COLUMN "isDeleted" DROP NOT NULL,
ALTER COLUMN "isDeleted" SET DEFAULT false;
