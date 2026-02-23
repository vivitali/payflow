import Redis, { RedisOptions } from 'ioredis';
import { env } from './environment';
import { logger } from '../utils/logger';

const redisConfig: RedisOptions = {
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  retryStrategy: (times: number) => {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  maxRetriesPerRequest: 3,
};

if (env.REDIS_PASSWORD) {
  redisConfig.password = env.REDIS_PASSWORD;
}

export const redis = new Redis(redisConfig);

redis.on('connect', () => {
  logger.info('Connected to Redis');
});

redis.on('error', (err) => {
  logger.error('Redis client error', err);
});

redis.on('reconnecting', () => {
  logger.warn('Reconnecting to Redis...');
});

// Cache helpers

export async function cacheGet<T>(key: string): Promise<T | null> {
  const data = await redis.get(key);
  if (!data) return null;
  return JSON.parse(data) as T;
}

export async function cacheSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  await redis.set(key, JSON.stringify(value), 'EX', ttlSeconds);
}

export async function cacheDel(key: string): Promise<void> {
  await redis.del(key);
}

export async function cacheDelPattern(pattern: string): Promise<void> {
  const keys = await redis.keys(pattern);
  if (keys.length > 0) {
    await redis.del(...keys);
  }
}

export async function checkConnection(): Promise<void> {
  await redis.ping();
  logger.info('Redis connection verified');
}

// Cache key constants with TTLs
export const CACHE_KEYS = {
  userAccounts: (userId: string) => `user:${userId}:accounts`,
  userCards: (userId: string) => `user:${userId}:cards`,
  paymentsCalendar: (userId: string, month: string) =>
    `user:${userId}:payments:calendar:${month}`,
  paymentsUpcoming: (userId: string) => `user:${userId}:payments:upcoming`,
  cardDetails: (cardId: string) => `creditcard:${cardId}:details`,
  plaidItem: (itemId: string) => `plaid:item:${itemId}:data`,
} as const;

export const CACHE_TTL = {
  userAccounts: 3600,       // 1 hour
  userCards: 3600,          // 1 hour
  paymentsCalendar: 3600,   // 1 hour
  paymentsUpcoming: 1800,   // 30 minutes
  cardDetails: 3600,        // 1 hour
  plaidItem: 21600,         // 6 hours
} as const;
