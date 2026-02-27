import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  // Add your environment variables here
  // DATABASE_URL: z.string().min(1),
  // API_KEY: z.string().min(1),
})

const env = envSchema.safeParse(process.env)

if (!env.success) {
  console.error('❌ Invalid environment variables:', env.error.format())
  throw new Error('Invalid environment variables')
}

export const envConfig = env.data

// Type-safe environment variables
export type EnvConfig = z.infer<typeof envSchema>
