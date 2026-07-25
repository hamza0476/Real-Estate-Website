type Attempt = {
  count: number;
  firstAttempt: number;
  lastAttempt: number;
};

const attempts = new Map<string, Attempt>();

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 30 * 60 * 1000; // 30 minutes lockout

function getCleanedKey(key: string): string {
  return key.replace(/[^a-zA-Z0-9.:]/g, "");
}

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
} {
  const key = getCleanedKey(ip);
  const now = Date.now();
  const record = attempts.get(key);

  if (!record) {
    attempts.set(key, { count: 1, firstAttempt: now, lastAttempt: now });
    return { allowed: true, remaining: MAX_ATTEMPTS - 1, retryAfter: 0 };
  }

  // Reset if window expired
  if (now - record.firstAttempt > WINDOW_MS) {
    attempts.set(key, { count: 1, firstAttempt: now, lastAttempt: now });
    return { allowed: true, remaining: MAX_ATTEMPTS - 1, retryAfter: 0 };
  }

  // Check if locked out
  if (record.count >= MAX_ATTEMPTS) {
    const lockoutExpiry = record.lastAttempt + LOCKOUT_MS;
    if (now < lockoutExpiry) {
      return {
        allowed: false,
        remaining: 0,
        retryAfter: Math.ceil((lockoutExpiry - now) / 1000),
      };
    }
    // Lockout expired, reset
    attempts.set(key, { count: 1, firstAttempt: now, lastAttempt: now });
    return { allowed: true, remaining: MAX_ATTEMPTS - 1, retryAfter: 0 };
  }

  record.count++;
  record.lastAttempt = now;

  return {
    allowed: true,
    remaining: Math.max(0, MAX_ATTEMPTS - record.count),
    retryAfter: 0,
  };
}

export function recordFailedAttempt(ip: string): void {
  const key = getCleanedKey(ip);
  const now = Date.now();
  const record = attempts.get(key);

  if (!record) {
    attempts.set(key, { count: 1, firstAttempt: now, lastAttempt: now });
    return;
  }

  if (now - record.firstAttempt > WINDOW_MS) {
    attempts.set(key, { count: 1, firstAttempt: now, lastAttempt: now });
    return;
  }

  record.count++;
  record.lastAttempt = now;
}

export function resetAttempts(ip: string): void {
  attempts.delete(getCleanedKey(ip));
}

// Clean up stale entries every 10 minutes
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of attempts) {
      if (now - record.lastAttempt > LOCKOUT_MS + WINDOW_MS) {
        attempts.delete(key);
      }
    }
  }, 10 * 60 * 1000);
}
