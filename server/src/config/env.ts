import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(5000),
  DATABASE_URL: z.string().optional().default(''),
  JWT_SECRET: z.string().min(16).optional().default('dev-insecure-jwt-secret-change-in-prod'),
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(''),
  CLOUDINARY_API_KEY: z.string().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().optional().default(''),
  ADMIN_EMAIL: z.string().email().optional().default('admin@bhagathospital.in'),
  ADMIN_PASSWORD: z.string().min(6).optional().default('Admin@12345'),
  CORS_ORIGIN: z.string().optional().default('*'),
});

export const env = envSchema.parse(process.env);
