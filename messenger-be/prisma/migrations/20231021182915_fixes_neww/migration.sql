/*
  Warnings:

  - You are about to drop the column `hasSeenLatestMessage` on the `ConversationParticipant` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ConversationParticipant" DROP COLUMN "hasSeenLatestMessage";
