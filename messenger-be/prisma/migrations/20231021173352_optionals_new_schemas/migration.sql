/*
  Warnings:

  - You are about to drop the column `seendByIds` on the `Message` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Message" DROP COLUMN "seendByIds",
ADD COLUMN     "seenByIds" INTEGER[];
