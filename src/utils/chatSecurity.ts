import crypto from 'node:crypto';
import type { GroundingMode } from './assistantHelpers';

export const CHAT_MAX_TURNS = 12;
export const CHAT_MAX_TURN_CHARS = 1200;
export const CHAT_MAX_TOTAL_CHARS = 4000;
export const CHAT_TIMEOUT_MS = 15_000;
export const CHAT_MAX_OUTPUT_TOKENS = 700;

export interface ValidatedChatTurn {
  role: 'user' | 'model';
  text: string;
}

export type ChatValidationResult =
  | {
      ok: true;
      turns: ValidatedChatTurn[];
      groundingMode: GroundingMode;
    }
  | {
      ok: false;
      status: 400;
      error: string;
    };

export function isAiChatEnabled(env: Record<string, string | undefined>): boolean {
  return env.ENABLE_AI_CHAT?.trim().toLowerCase() === 'true';
}

export function validateChatAccessToken(
  providedToken: string | undefined,
  configuredToken: string | undefined,
): boolean {
  const expected = configuredToken?.trim();
  if (!expected) return true;

  const raw = providedToken?.trim() ?? '';
  const candidate = raw.toLowerCase().startsWith('bearer ') ? raw.slice(7).trim() : raw;
  if (!candidate) return false;

  const expectedBuf = Buffer.from(expected, 'utf8');
  const candidateBuf = Buffer.from(candidate, 'utf8');
  if (expectedBuf.length !== candidateBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, candidateBuf);
}

export function validateChatRequestBody(body: unknown): ChatValidationResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, status: 400, error: 'Request body must be a JSON object.' };
  }

  const record = body as Record<string, unknown>;
  const rawMode = record.groundingMode;
  if (rawMode !== undefined && rawMode !== 'fast' && rawMode !== 'search') {
    return { ok: false, status: 400, error: 'Invalid groundingMode value.' };
  }
  const groundingMode: GroundingMode = rawMode === 'fast' ? 'fast' : 'search';

  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return { ok: false, status: 400, error: 'At least one message is required.' };
  }
  if (record.messages.length > CHAT_MAX_TURNS) {
    return {
      ok: false,
      status: 400,
      error: `Too many conversation turns (maximum ${CHAT_MAX_TURNS}).`,
    };
  }

  const turns: ValidatedChatTurn[] = [];
  let totalChars = 0;

  for (const item of record.messages) {
    if (!item || typeof item !== 'object') {
      return { ok: false, status: 400, error: 'Invalid message format.' };
    }
    const msg = item as Record<string, unknown>;
    if (msg.role !== 'user' && msg.role !== 'model') {
      return { ok: false, status: 400, error: 'Invalid message role.' };
    }
    if (typeof msg.text !== 'string') {
      return { ok: false, status: 400, error: 'Message text must be a string.' };
    }
    const text = msg.text.trim();
    if (text.length === 0) {
      return { ok: false, status: 400, error: 'Message text cannot be empty.' };
    }
    if (text.length > CHAT_MAX_TURN_CHARS) {
      return {
        ok: false,
        status: 400,
        error: `Message exceeds maximum length of ${CHAT_MAX_TURN_CHARS} characters.`,
      };
    }
    totalChars += text.length;
    if (totalChars > CHAT_MAX_TOTAL_CHARS) {
      return {
        ok: false,
        status: 400,
        error: `Total conversation size exceeds ${CHAT_MAX_TOTAL_CHARS} characters.`,
      };
    }
    turns.push({ role: msg.role, text });
  }

  return { ok: true, turns, groundingMode };
}

export interface RateLimiterOptions {
  windowMs: number;
  maxPerIp: number;
  maxDailyGlobal: number;
}

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds?: number;
  reason?: 'ip_limit' | 'daily_quota';
}

export function createInMemoryRateLimiter(options: RateLimiterOptions) {
  const { windowMs, maxPerIp, maxDailyGlobal } = options;
  const ipHits = new Map<string, number[]>();
  let currentDayKey = '';
  let dailyGlobalCount = 0;

  return function check(ip: string, nowMs: number = Date.now()): RateLimitDecision {
    const dayKey = new Date(nowMs).toISOString().slice(0, 10);
    if (dayKey !== currentDayKey) {
      currentDayKey = dayKey;
      dailyGlobalCount = 0;
    }

    if (dailyGlobalCount >= maxDailyGlobal) {
      return {
        allowed: false,
        retryAfterSeconds: 3600,
        reason: 'daily_quota',
      };
    }

    const cutoff = nowMs - windowMs;
    const key = ip || 'unknown';
    const existing = (ipHits.get(key) ?? []).filter((ts) => ts > cutoff);

    if (existing.length >= maxPerIp) {
      const oldest = existing[0] ?? nowMs;
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - nowMs) / 1000));
      ipHits.set(key, existing);
      return {
        allowed: false,
        retryAfterSeconds,
        reason: 'ip_limit',
      };
    }

    existing.push(nowMs);
    ipHits.set(key, existing);
    dailyGlobalCount += 1;

    // Prevent unbounded map growth across long-lived processes
    if (ipHits.size > 2000) {
      for (const [k, timestamps] of ipHits.entries()) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          ipHits.delete(k);
        }
      }
    }

    return { allowed: true };
  };
}

export function buildGenericErrorPayload(traceId?: string): { error: string; traceId: string } {
  return {
    error: 'The Newsroom Desk service is temporarily unavailable.',
    traceId: traceId ?? crypto.randomBytes(6).toString('hex'),
  };
}
