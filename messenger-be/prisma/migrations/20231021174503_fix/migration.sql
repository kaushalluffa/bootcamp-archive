-- DropIndex
DROP INDEX "Message_conversationId_key";

-- AlterTable
ALTER TABLE "Conversations" ADD COLUMN     "messageId" INTEGER;
