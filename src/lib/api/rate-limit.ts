import { NextRequest } from "next/server";

// In-memory rate limiter for MVP (Phase 2: Upstash Redis)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const WINDOW_MS: Record<string, number> = {
  contact: 15 * 60 * 1000,    // 15 min
  booking: 15 * 60 * 1000,    // 15 min
  analytics: 1 * 60 * 1000,   // 1 min
  default: 1 * 60 * 1000,     // 1 min
};

const LIMITS: Record<string, number> = {
  contact: 5,
  booking: 10,
  analytics: 60,
  default: 100,
};

function getClientIP(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

/**
 * Check if request exceeds rate limit
 * @returns true if rate limited, false if allowed
 */
export function isRateLimited(request: NextRequest, endpoint: string): boolean {
  const ip = getClientIP(request);
  const key = `${endpoint}:${ip}`;
  const window = WINDOW_MS[endpoint] ?? WINDOW_MS.default;
  const limit = LIMITS[endpoint] ?? LIMITS.default;
  const now = Date.now();

  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + window });
    return false;
  }

  entry.count++;
  return entry.count > limit;
}
