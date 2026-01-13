/*
  Warnings:

  - The values [h08,h09,h10,h11,h14,h15,h16,h17] on the enum `hours` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "hours_new" AS ENUM ('H08', 'H09', 'H10', 'H11', 'H12', 'H13', 'H14', 'H15', 'H16', 'H17');
ALTER TABLE "users" ALTER COLUMN "hour" TYPE "hours_new"[] USING ("hour"::text::"hours_new"[]);
ALTER TYPE "hours" RENAME TO "hours_old";
ALTER TYPE "hours_new" RENAME TO "hours";
DROP TYPE "hours_old";
COMMIT;
