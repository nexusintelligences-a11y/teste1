/**
 * Drizzle configuration for database migrations
 */

import type { Config } from "drizzle-kit";

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || "postgresql://localhost:5432/lipi",
  },
  verbose: true,
  strict: true,
} satisfies Config;