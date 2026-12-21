import fs from 'node:fs/promises';
import path from 'node:path';

const REDIS_VISITOR_KEY = 'irman-hotel:visitor-count';
const LOCAL_STORE_PATH = path.resolve(process.cwd(), '.data', 'visitors.json');

interface VisitorStore {
  getCount(): Promise<number>;
  incrementCount(): Promise<number>;
}

function getBaseOffset(): number {
  const parsed = Number.parseInt(process.env.VISITOR_COUNT_BASE ?? '0', 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

/**
 * Local file + memory fallback when Upstash Redis is not configured.
 * Serializes writes in-process so concurrent dev requests do not race, and
 * falls back to memory if the host filesystem is read-only.
 */
class LocalVisitorStore implements VisitorStore {
  private memoryCount = 0;
  private loaded = false;
  private queue: Promise<void> = Promise.resolve();

  private async ensureLoaded(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      const raw = await fs.readFile(LOCAL_STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as { count?: unknown };
      if (typeof parsed.count === 'number' && Number.isFinite(parsed.count) && parsed.count >= 0) {
        this.memoryCount = Math.floor(parsed.count);
      }
    } catch {
      // File may not exist on first run or in read-only environments.
    }
  }

  private async persist(): Promise<void> {
    try {
      await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
      await fs.writeFile(
        LOCAL_STORE_PATH,
        JSON.stringify({ count: this.memoryCount }, null, 2),
        'utf8'
      );
    } catch {
      // Serverless deployments without Redis have a read-only filesystem; keep in memory.
    }
  }

  private runSerialized<T>(fn: () => Promise<T>): Promise<T> {
    const next = this.queue.then(fn, fn);
    this.queue = next.then(
      () => undefined,
      () => undefined
    );
    return next;
  }

  getCount(): Promise<number> {
    return this.runSerialized(async () => {
      await this.ensureLoaded();
      return this.memoryCount;
    });
  }

  incrementCount(): Promise<number> {
    return this.runSerialized(async () => {
      await this.ensureLoaded();
      this.memoryCount += 1;
      await this.persist();
      return this.memoryCount;
    });
  }
}

async function createRedisStore(url: string, token: string): Promise<VisitorStore> {
  const { Redis } = await import('@upstash/redis');
  const redis = new Redis({ url, token });

  return {
    async getCount() {
      const value = await redis.get<number>(REDIS_VISITOR_KEY);
      return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : 0;
    },
    async incrementCount() {
      const value = await redis.incr(REDIS_VISITOR_KEY);
      return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : 1;
    },
  };
}

const globalScope = globalThis as unknown as {
  irmanVisitorStorePromise?: Promise<VisitorStore>;
  irmanLocalVisitorStore?: LocalVisitorStore;
};

function getLocalStore(): LocalVisitorStore {
  globalScope.irmanLocalVisitorStore ??= new LocalVisitorStore();
  return globalScope.irmanLocalVisitorStore;
}

function getStore(): Promise<VisitorStore> {
  if (!globalScope.irmanVisitorStorePromise) {
    const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

    globalScope.irmanVisitorStorePromise =
      url && token
        ? createRedisStore(url, token).catch((error: unknown) => {
            console.error('Could not initialize Redis visitor store; falling back to local store', error);
            return getLocalStore();
          })
        : Promise.resolve(getLocalStore());
  }

  return globalScope.irmanVisitorStorePromise;
}

export async function getVisitorCount(): Promise<number> {
  const base = getBaseOffset();
  try {
    const store = await getStore();
    return base + (await store.getCount());
  } catch (error) {
    console.error('Redis visitor count read failed; using local fallback', error);
    return base + (await getLocalStore().getCount());
  }
}

export async function incrementVisitorCount(): Promise<number> {
  const base = getBaseOffset();
  try {
    const store = await getStore();
    return base + (await store.incrementCount());
  } catch (error) {
    console.error('Redis visitor count increment failed; using local fallback', error);
    return base + (await getLocalStore().incrementCount());
  }
}
