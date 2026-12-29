import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // CLI (migrate/push/studio) butuh koneksi langsung; pooler transaksi
    // tidak mendukung operasi schema. Runtime app tetap pakai DATABASE_URL.
    url: process.env.DIRECT_URL || env("DATABASE_URL"),
  },
});
