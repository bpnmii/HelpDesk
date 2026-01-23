-- DropForeignKey
ALTER TABLE "calls" DROP CONSTRAINT "calls_technical_id_fkey";

-- AlterTable
ALTER TABLE "calls" ALTER COLUMN "technical_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "calls" ADD CONSTRAINT "calls_technical_id_fkey" FOREIGN KEY ("technical_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
