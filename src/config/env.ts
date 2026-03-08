import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiKey: process.env.API_KEY || 'demo-secret-key',
  cacheTtlSeconds: Number(process.env.CACHE_TTL_SECONDS || 300)
};
