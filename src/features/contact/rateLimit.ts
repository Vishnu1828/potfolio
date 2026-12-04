const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Sliding-window rate limit held in memory.
 *
 * This is per server instance: on serverless platforms each instance keeps its
 * own counts, so treat it as basic abuse protection, not a hard guarantee. For
 * a strict limit, back this function with a shared store (see README).
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep memory bounded: drop the oldest keys once the map grows large.
  if (hits.size > MAX_TRACKED_KEYS) {
    for (const oldKey of hits.keys()) {
      hits.delete(oldKey);
      if (hits.size <= MAX_TRACKED_KEYS / 2) break;
    }
  }

  return false;
}
