/**
 * Database connection and configuration
 */

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Database URL from environment
const connectionString = process.env.DATABASE_URL || "postgresql://localhost:5432/lipi";

// Create postgres client
const client = postgres(connectionString, {
  max: 1,
  idle_timeout: 20,
  max_lifetime: 60 * 30,
});

// Create drizzle instance
export const db = drizzle(client, { schema });

// Export schema for type inference
export * from "./schema";