/**
 * In-memory rate limiter using a sliding window per IP.
 * Tracks submission timestamps and enforces a max count per time window.
 * Stale entries are automatically cleaned on each check.
 */

const submissions = new Map<string, number[]>();

const MAX_REQUESTS = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();

  // Clean stale entries across all IPs periodically
  if (submissions.size > 1000) {
    for (const [key, timestamps] of submissions) {
      const valid = timestamps.filter((t) => now - t < WINDOW_MS);
      if (valid.length === 0) {
        submissions.delete(key);
      } else {
        submissions.set(key, valid);
      }
    }
  }

  const timestamps = submissions.get(ip) ?? [];
  const recentTimestamps = timestamps.filter((t) => now - t < WINDOW_MS);

  if (recentTimestamps.length >= MAX_REQUESTS) {
    const oldestInWindow = recentTimestamps[0];
    const retryAfterSeconds = Math.ceil((oldestInWindow + WINDOW_MS - now) / 1000);
    return { allowed: false, retryAfterSeconds };
  }

  recentTimestamps.push(now);
  submissions.set(ip, recentTimestamps);
  return { allowed: true };
}
