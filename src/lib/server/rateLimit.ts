import type { Duration, Ratelimit as UpstashRatelimit } from '@upstash/ratelimit';

export interface RateLimitPolicy {
  /** Requests allowed within the window. */
  limit: number;
  /** Window length in milliseconds. */
  windowMs: number;
}

/** Per visitor (by IP): 5 submissions in any 10 minute window. */
export const ENQUIRY_RATE_LIMIT_PER_IP: RateLimitPolicy = { limit: 5, windowMs: 10 * 60_000 };

/**
 * Across the whole site: 100 submissions per hour. Far above real demand for a
 * 24-room hotel, this bounds the damage of a flood spread over many IPs.
 */
export const ENQUIRY_RATE_LIMIT_GLOBAL: RateLimitPolicy = { limit: 100, windowMs: 60 * 60_000 };

const GLOBAL_KEY = 'global';
const LONGEST_WINDOW_MS = Math.max(ENQUIRY_RATE_LIMIT_GLOBAL.windowMs, ENQUIRY_RATE_LIMIT_PER_IP.windowMs);
const MEMORY_MAX_TRACKED_KEYS = 5000;

export interface RateLimitDecision {
  allowed: boolean;
  /** Seconds until the caller may retry. Zero when allowed. */
  retryAfterSeconds: number;
  /** Which limiter rejected the request. */
  scope?: 'global' | 'ip';
}

interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

interface RateLimitStore {
  hit(key: string, policy: RateLimitPolicy): Promise<RateLimitResult>;
}

function secondsUntil(retryAt: number, now: number): number {
  return Math.max(1, Math.ceil((retryAt - now) / 1000));
}

/**
 * Sliding window kept in process memory. Exact for a single long-lived server,
 * and the fallback whenever no Redis database is configured.
 */
class MemoryRateLimitStore implements RateLimitStore {
  private readonly hits = new Map<string, number[]>();

  async hit(key: string, policy: RateLimitPolicy): Promise<RateLimitResult> {
    const now = Date.now();
    const windowStart = now - policy.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((timestamp) => timestamp > windowStart);

    if (recent.length >= policy.limit) {
      this.hits.set(key, recent);
      return { allowed: false, retryAfterSeconds: secondsUntil(recent[0] + policy.windowMs, now) };
    }

    recent.push(now);
    this.hits.set(key, recent);
    this.prune(now);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  /** Keeps the map bounded: drops expired entries, then the oldest if still over the cap. */
  private prune(now: number) {
    if (this.hits.size <= MEMORY_MAX_TRACKED_KEYS) return;

    const oldestRelevant = now - LONGEST_WINDOW_MS;
    for (const [key, timestamps] of this.hits) {
      if (timestamps[timestamps.length - 1] <= oldestRelevant) {
        this.hits.delete(key);
      }
    }

    if (this.hits.size > MEMORY_MAX_TRACKED_KEYS) {
      for (const key of this.hits.keys()) {
        if (this.hits.size <= MEMORY_MAX_TRACKED_KEYS) break;
        if (key !== GLOBAL_KEY) this.hits.delete(key);
      }
    }
  }
}

function toDuration(windowMs: number): Duration {
  const seconds = windowMs / 1000;
  if (seconds % 3600 === 0) return `${seconds / 3600} h`;
  if (seconds % 60 === 0) return `${seconds / 60} m`;
  return `${seconds} s`;
}

/**
 * Durable store backed by Upstash Redis, so every serverless instance and
 * deployment shares the same counters. Loaded on demand so projects without
 * Redis configured never pay for it.
 */
async function createUpstashStore(url: string, token: string): Promise<RateLimitStore> {
  const [{ Ratelimit }, { Redis }] = await Promise.all([
    import('@upstash/ratelimit'),
    import('@upstash/redis'),
  ]);

  const redis = new Redis({ url, token });
  const limiters = new Map<string, UpstashRatelimit>();

  const limiterFor = (policy: RateLimitPolicy): UpstashRatelimit => {
    const cacheKey = `${policy.limit}:${policy.windowMs}`;
    let limiter = limiters.get(cacheKey);

    if (!limiter) {
      limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(policy.limit, toDuration(policy.windowMs)),
        prefix: 'irman-hotel:enquiry',
        // If Redis is unreachable, let the request through instead of hanging.
        timeout: 2000,
      });
      limiters.set(cacheKey, limiter);
    }

    return limiter;
  };

  return {
    async hit(key, policy) {
      const { success, reset } = await limiterFor(policy).limit(key);
      return {
        allowed: success,
        retryAfterSeconds: success ? 0 : secondsUntil(reset, Date.now()),
      };
    },
  };
}

const globalScope = globalThis as unknown as {
  irmanEnquiryRateLimitStore?: Promise<RateLimitStore>;
};

let memoryStore: RateLimitStore | undefined;

function getMemoryStore(): RateLimitStore {
  memoryStore ??= new MemoryRateLimitStore();
  return memoryStore;
}

/**
 * The store is created once and kept on globalThis so it survives hot reloads
 * during development instead of resetting the counters on every edit.
 */
function getStore(): Promise<RateLimitStore> {
  if (!globalScope.irmanEnquiryRateLimitStore) {
    const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

    globalScope.irmanEnquiryRateLimitStore =
      url && token
        ? createUpstashStore(url, token).catch((error: unknown) => {
            console.error('Could not start the Redis rate limiter; using in-memory limits', error);
            return getMemoryStore();
          })
        : Promise.resolve(getMemoryStore());
  }

  return globalScope.irmanEnquiryRateLimitStore;
}

/**
 * Checks the site-wide limit before the per-IP one, so a flood that trips the
 * global limit does not also burn through each legitimate visitor's own quota.
 */
async function checkWith(store: RateLimitStore, clientIp: string): Promise<RateLimitDecision> {
  const global = await store.hit(GLOBAL_KEY, ENQUIRY_RATE_LIMIT_GLOBAL);
  if (!global.allowed) {
    return { ...global, scope: 'global' };
  }

  const perIp = await store.hit(`ip:${clientIp}`, ENQUIRY_RATE_LIMIT_PER_IP);
  if (!perIp.allowed) {
    return { ...perIp, scope: 'ip' };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Applies both limits. If the durable store fails mid-request, the in-memory
 * limiter still applies for this instance rather than letting the request
 * through unprotected.
 */
export async function checkEnquiryRateLimit(clientIp: string): Promise<RateLimitDecision> {
  try {
    return await checkWith(await getStore(), clientIp);
  } catch (error) {
    console.error('Rate limit check failed; falling back to in-memory limits', error);
    return checkWith(getMemoryStore(), clientIp);
  }
}
