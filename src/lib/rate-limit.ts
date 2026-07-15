// Minimal in-memory request throttle. Suitable for basic abuse protection on
// a single serverless instance. For stricter protection across a
// multi-instance deployment, replace with a shared store (e.g. Upstash Redis).
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  hits.set(key, timestamps);
  return timestamps.length > MAX_REQUESTS;
}
