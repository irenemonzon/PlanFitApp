-- Add apiKey with a DB-level default so existing rows get populated immediately
ALTER TABLE "User" ADD COLUMN "apiKey" TEXT NOT NULL DEFAULT gen_random_uuid()::TEXT;

-- Create unique constraint
CREATE UNIQUE INDEX "User_apiKey_key" ON "User"("apiKey");

-- Drop DB-level default — Prisma generates the UUID at application level via @default(uuid())
ALTER TABLE "User" ALTER COLUMN "apiKey" DROP DEFAULT;
