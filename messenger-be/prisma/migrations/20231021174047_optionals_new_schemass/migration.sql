/*
  Warnings:

  - You are about to drop the column `messageId` on the `Conversations` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Conversations" DROP CONSTRAINT "Conversations_messageId_fkey";

-- AlterTable
ALTER TABLE "Conversations" DROP COLUMN "messageId";

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "Conversations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
