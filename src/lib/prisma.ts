import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * Supabase's session-mode pooler caps every project at a small number of
 * session connections (15 on the free tier). Serverless instances each hold
 * their own pool, so they can exhaust it quickly (`EMAXCONNSESSION`).
 *
 * When DATABASE_URL points at Supabase's pooler on port 5432 (session mode),
 * transparently switch to port 6543 (transaction mode) and enable PgBouncer
 * compatibility. Transaction pooling multiplexes many serverless clients over
 * a few Postgres connections instead.
 */
function resolveConnectionString(): string {
  const raw =
    process.env.DATABASE_URL ??
    "postgresql://postgres:postgres@localhost:5432/kevinadiwiguna";

  try {
    const url = new URL(raw);
    const isSupabasePooler = url.hostname.endsWith(".pooler.supabase.com");
    if (isSupabasePooler && (url.port === "5432" || url.port === "")) {
      url.port = "6543";
      url.searchParams.set("pgbouncer", "true");
      url.searchParams.set("connection_limit", "1");
      return url.toString();
    }
    return raw;
  } catch {
    return raw;
  }
}

const connectionString = resolveConnectionString();

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  // Small per-instance pool: in serverless there is one process per function
  // instance, and a transaction pooler in front of Postgres handles the rest.
  const adapter = new PrismaPg({
    connectionString,
    max: 1,
    idleTimeoutMillis: 5_000,
    connectionTimeoutMillis: 10_000,
  });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
