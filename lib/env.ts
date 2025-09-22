/**
 * Environment variable validation for Lipi
 * This file validates and exports environment variables used throughout the application.
 */

import { z } from "zod";

// Skip environment validation in Replit or when explicitly set
const skipValidation = process.env.SKIP_ENV_VALIDATION === "true" || process.env.NODE_ENV === "development";

const envSchema = z.object({
  // App configuration
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().optional().default("http://localhost:5000"),
  
  // Database (automatically configured in Replit)
  DATABASE_URL: z.string().min(1).optional(),
  
  // Authentication (optional for development)
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  NEXTAUTH_URL: z.string().url().optional(),
  
  // OAuth providers (optional)
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  GITHUB_CLIENT_ID: z.string().optional(),
  GITHUB_CLIENT_SECRET: z.string().optional(),
  
  // Redis (optional)
  REDIS_URL: z.string().optional(),
});

// Export validated environment variables
export const env = skipValidation 
  ? process.env as z.infer<typeof envSchema>
  : envSchema.parse(process.env);

// Ensure defaults are set for essential variables
if (!env.NEXT_PUBLIC_APP_URL) {
  env.NEXT_PUBLIC_APP_URL = "http://localhost:5000";
}