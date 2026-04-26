/*
  Warnings:

  - A unique constraint covering the columns `[GTIN]` on the table `Product` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `image` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "image" TEXT NOT NULL,
ALTER COLUMN "GTIN" SET DATA TYPE BIGINT;

-- CreateIndex
CREATE UNIQUE INDEX "Product_GTIN_key" ON "Product"("GTIN");
