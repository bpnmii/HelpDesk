/*
  Warnings:

  - Changed the type of `status` on the `calls` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `status` to the `services` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "callStatus" AS ENUM ('aberto', 'em_andamento', 'encerrado');

-- CreateEnum
CREATE TYPE "serviceStatus" AS ENUM ('ativo', 'inativo');

-- AlterTable
ALTER TABLE "calls" DROP COLUMN "status",
ADD COLUMN     "status" "callStatus" NOT NULL;

-- AlterTable
ALTER TABLE "services" ADD COLUMN     "status" "serviceStatus" NOT NULL;

-- DropEnum
DROP TYPE "status";
