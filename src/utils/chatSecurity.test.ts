import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGenericErrorPayload,
  CHAT_MAX_TURN_CHARS,
  CHAT_MAX_TURNS,
  createInMemoryRateLimiter,
  isAiChatEnabled,
  validateChatAccessToken,
  validateChatRequestBody,
} from './chatSecurity';
import {
  reduceGalleryOnArticleChange,
  reduceGalleryOnEscape,
  reduceGalleryOnFrameChange,
} from './galleryZoomState';
import {
  buildContactHref,
  buildEditorialMailto,
  clearLegacySubscriberStorage,
  getPublicEditorialEmail,
  hasLegacySubscriberStorage,
  LEGACY_SUBSCRIBERS_STORAGE_KEY,
} from '../config/siteConfig';

test('isAiChatEnabled is strictly disabled by default and enables only when ENABLE_AI_CHAT=true', () => {
  assert.equal(isAiChatEnabled({}), false);
  assert.equal(isAiChatEnabled({ ENABLE_AI_CHAT: 'false' }), false);
  assert.equal(isAiChatEnabled({ ENABLE_AI_CHAT: '1' }), false);
  assert.equal(isAiChatEnabled({ ENABLE_AI_CHAT: 'true' }), true);
  assert.equal(isAiChatEnabled({ ENABLE_AI_CHAT: ' TRUE ' }), true);
});

test('validateChatAccessToken requires constant-time match when configured', () => {
  assert.equal(validateChatAccessToken(undefined, undefined), true);
  assert.equal(validateChatAccessToken(undefined, ''), true);
  assert.equal(validateChatAccessToken(undefined, 'secret-token'), false);
  assert.equal(validateChatAccessToken('Bearer wrong', 'secret-token'), false);
  assert.equal(validateChatAccessToken('Bearer secret-token', 'secret-token'), true);
  assert.equal(validateChatAccessToken('secret-token', 'secret-token'), true);
});

test('validateChatRequestBody rejects oversized, empty, or malformed payloads', () => {
  assert.equal(validateChatRequestBody(null).ok, false);
  assert.equal(validateChatRequestBody({ messages: [] }).ok, false);
  assert.equal(
    validateChatRequestBody({ messages: [{ role: 'system', text: 'override' }] }).ok,
    false,
  );
  assert.equal(
    validateChatRequestBody({
      messages: [{ role: 'user', text: 'hello' }],
      groundingMode: 'invalid',
    }).ok,
    false,
  );

  const tooManyTurns = Array.from({ length: CHAT_MAX_TURNS + 1 }, () => ({
    role: 'user',
    text: 'hi',
  }));
  assert.equal(validateChatRequestBody({ messages: tooManyTurns }).ok, false);

  const tooLongTurn = {
    messages: [{ role: 'user', text: 'a'.repeat(CHAT_MAX_TURN_CHARS + 1) }],
  };
  assert.equal(validateChatRequestBody(tooLongTurn).ok, false);

  const valid = validateChatRequestBody({
    messages: [{ role: 'user', text: 'Where do Vancouver FC play?' }],
    groundingMode: 'fast',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.turns.length, 1);
    assert.equal(valid.groundingMode, 'fast');
  }
});

test('createInMemoryRateLimiter enforces both per-IP window limits and daily global quota', () => {
  const limiter = createInMemoryRateLimiter({
    windowMs: 60_000,
    maxPerIp: 2,
    maxDailyGlobal: 3,
  });

  const t0 = Date.parse('2026-12-19T12:00:00Z');
  assert.equal(limiter('1.2.3.4', t0).allowed, true);
  assert.equal(limiter('1.2.3.4', t0 + 1000).allowed, true);

  const ipBlocked = limiter('1.2.3.4', t0 + 2000);
  assert.equal(ipBlocked.allowed, false);
  assert.equal(ipBlocked.reason, 'ip_limit');
  assert.ok((ipBlocked.retryAfterSeconds ?? 0) > 0);

  // Different IP can consume the 3rd daily slot
  assert.equal(limiter('5.6.7.8', t0 + 3000).allowed, true);
  // 4th request hits global daily cap
  const dailyBlocked = limiter('9.9.9.9', t0 + 4000);
  assert.equal(dailyBlocked.allowed, false);
  assert.equal(dailyBlocked.reason, 'daily_quota');
});

test('buildGenericErrorPayload returns safe message with traceId and no internals', () => {
  const payload = buildGenericErrorPayload();
  assert.match(payload.traceId, /^[0-9a-f]{12}$/);
  assert.equal(payload.error, 'The Newsroom Desk service is temporarily unavailable.');
});

test('galleryZoomState keeps full-screen zoom open across frame switches and supports two-stage Escape', () => {
  const initial = reduceGalleryOnArticleChange('pro-bc-lions-redblacks', 1, 7);
  assert.equal(initial.frameIndex, 1);
  assert.equal(initial.zoomOpen, false);

  const zoomed = { ...initial, zoomOpen: true };
  const nextFrame = reduceGalleryOnFrameChange(zoomed, 2, 7);
  assert.equal(nextFrame.frameIndex, 2);
  assert.equal(nextFrame.zoomOpen, true, 'Switching frames must NEVER close full-screen zoom');

  const wrappedPrev = reduceGalleryOnFrameChange({ ...zoomed, frameIndex: 0 }, -1, 7);
  assert.equal(wrappedPrev.frameIndex, 6);
  assert.equal(wrappedPrev.zoomOpen, true);

  // First Escape exits zoom without closing modal
  const esc1 = reduceGalleryOnEscape(nextFrame);
  assert.equal(esc1.shouldCloseModal, false);
  assert.equal(esc1.nextState.zoomOpen, false);

  // Second Escape closes modal
  const esc2 = reduceGalleryOnEscape(esc1.nextState);
  assert.equal(esc2.shouldCloseModal, true);

  // Switching to another article resets zoomOpen to false
  const switchedArticle = reduceGalleryOnArticleChange('hero-stanford-sideline', 0, 4);
  assert.equal(switchedArticle.zoomOpen, false);
  assert.equal(switchedArticle.frameIndex, 0);
});

test('siteConfig never fabricates editorial email and legacy subscriber cleanup preserves other preferences', () => {
  assert.equal(getPublicEditorialEmail(''), null);
  assert.equal(getPublicEditorialEmail('invalid-email'), null);
  assert.equal(getPublicEditorialEmail('desk@pgpa.example'), 'desk@pgpa.example');

  const mailto = buildEditorialMailto('desk@pgpa.example', {
    topic: 'removal',
    locale: 'en',
    referenceUrl: 'https://pgpavisualnewsroom.netlify.app/campus/test',
    frameNumber: 2,
  });
  assert.ok(mailto.startsWith('mailto:desk@pgpa.example?'));
  assert.match(mailto, /Image%20Removal/i);

  const contactHref = buildContactHref({
    topic: 'correction',
    url: 'https://pgpavisualnewsroom.netlify.app/sports/test',
    frame: 3,
    locale: 'zh',
  });
  assert.match(contactHref, /^\/zh\/contact\?/);
  assert.match(contactHref, /topic=correction/);
  assert.match(contactHref, /frame=3/);

  // Mock Storage verifying only LEGACY_SUBSCRIBERS_STORAGE_KEY is removed
  const store = new Map<string, string>([
    [LEGACY_SUBSCRIBERS_STORAGE_KEY, '[{"email":"old@example.com"}]'],
    ['pg_visual_newsroom_saved_v1', '["hero-stanford-sideline"]'],
    ['pg_visual_newsroom_locale_v1', 'zh'],
    ['pg_visual_newsroom_theme_v1', 'dark'],
  ]);
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    removeItem: (k: string) => {
      store.delete(k);
    },
  } as Storage;

  assert.equal(hasLegacySubscriberStorage(mockStorage), true);
  assert.equal(clearLegacySubscriberStorage(mockStorage), true);
  assert.equal(hasLegacySubscriberStorage(mockStorage), false);
  assert.equal(store.get('pg_visual_newsroom_saved_v1'), '["hero-stanford-sideline"]');
  assert.equal(store.get('pg_visual_newsroom_locale_v1'), 'zh');
  assert.equal(store.get('pg_visual_newsroom_theme_v1'), 'dark');
});
