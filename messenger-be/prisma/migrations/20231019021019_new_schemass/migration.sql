/*
  Warnings:

  - You are about to drop the column `conversationId` on the `User` table. All the data in the column will be lost.
  - Added the required column `participants` to the `Conversations` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_conversationId_fkey";

-- AlterTable
ALTER TABLE "Conversations" ADD COLUMN     "participants" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "conversationId";
