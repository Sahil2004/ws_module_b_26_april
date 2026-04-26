/*
  Warnings:

  - You are about to drop the column `product_id` on the `Company` table. All the data in the column will be lost.
  - Added the required column `companyId` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Company" DROP CONSTRAINT "Company_product_id_fkey";

-- DropIndex
DROP INDEX "Company_product_id_key";

-- AlterTable
ALTER TABLE "Company" DROP COLUMN "product_id";

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "companyId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
