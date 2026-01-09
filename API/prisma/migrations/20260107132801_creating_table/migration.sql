-- CreateEnum
CREATE TYPE "hours" AS ENUM ('h08', 'h09', 'h10', 'h11', 'h14', 'h15', 'h16', 'h17');

-- CreateEnum
CREATE TYPE "status" AS ENUM ('aberto', 'em_andamento', 'encerrado');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('cliente', 'admin');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'cliente',

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "technicals" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "hour" "hours"[],

    CONSTRAINT "technicals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "services" (
    "name" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL
);

-- CreateTable
CREATE TABLE "calls" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "serviceName" TEXT NOT NULL,
    "describe" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "clientId" INTEGER NOT NULL,
    "technicalId" INTEGER NOT NULL,
    "status" "status" NOT NULL,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "calls_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "technicals_email_key" ON "technicals"("email");

-- CreateIndex
CREATE UNIQUE INDEX "services_name_key" ON "services"("name");

-- AddForeignKey
ALTER TABLE "calls" ADD CONSTRAINT "calls_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "calls" ADD CONSTRAINT "calls_technicalId_fkey" FOREIGN KEY ("technicalId") REFERENCES "technicals"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "calls" ADD CONSTRAINT "calls_serviceName_fkey" FOREIGN KEY ("serviceName") REFERENCES "services"("name") ON DELETE RESTRICT ON UPDATE CASCADE;
