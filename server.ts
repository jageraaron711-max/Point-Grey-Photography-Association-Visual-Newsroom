import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { extractGroundingSources } from './src/utils/assistantHelpers';
import {
  buildGenericErrorPayload,
  CHAT_MAX_OUTPUT_TOKENS,
  CHAT_TIMEOUT_MS,
  createInMemoryRateLimiter,
  isAiChatEnabled,
  validateChatAccessToken,
  validateChatRequestBody,
} from './src/utils/chatSecurity';
import { ARTICLES } from './src/data/articles';
import { POSTER_EDITIONS } from './src/data/curatedArchive';
import { localizeArticles, localizePosters } from './src/i18n/translations';
import { parseRoute } from './src/utils/router';
import {
  computePageSeoMeta,
  DEFAULT_SITE_ORIGIN,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
} from './src/utils/seoMeta';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const ARTICLES_ZH = localizeArticles(ARTICLES, 'zh');
const POSTERS_ZH = localizePosters(POSTER_EDITIONS, 'zh');

const CONTENT_SECURITY_POLICY_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join('; ');

const NEWSROOM_SYSTEM_INSTRUCTION = `You are the PGPA Visual Newsroom Desk Assistant in Vancouver, BC.
PGPA Visual Newsroom is a youth-led visual journalism platform covering professional sports, university athletics, school life and photo essays across Metro Vancouver.
You help readers, student photographers and athletes with:
- Metro Vancouver sports schedules, match recaps and sideline photography coverage tips
- Urban, aerial and landscape photography techniques across Greater Vancouver
- Editorial standards, STORMFRAME poster design and camera/exposure fundamentals.
Keep responses clear, factual, concise and written in clean editorial prose. When using Search grounding, rely directly on verified tool results and never invent match facts or quotes.`;

const chatRateLimiter = createInMemoryRateLimiter({
  windowMs: 5 * 60 * 1000,
  maxPerIp: 6,
  maxDailyGlobal: 200,
});

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getRequestOrigin(req: Request): string {
  const configured = process.env.SITE_ORIGIN?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  const host = req.get('host');
  if (!host) return DEFAULT_SITE_ORIGIN;
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  return `${proto}://${host}`;
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('REQUEST_TIMEOUT')), timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline security headers + CSP in Report-Only mode before enforcement
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Content-Security-Policy-Report-Only', CONTENT_SECURITY_POLICY_REPORT_ONLY);
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'pgpa-visual-newsroom' });
  });

  app.post('/api/chat', express.json({ limit: '32kb' }), async (req, res) => {
    // Hard server-side disable by default until explicitly enabled in production
    if (!isAiChatEnabled(process.env)) {
      res.status(503).json({ error: 'This endpoint is disabled.' });
      return;
    }

    const providedToken =
      req.get('authorization') ?? req.get('x-pgpa-chat-token') ?? undefined;
    if (!validateChatAccessToken(providedToken, process.env.AI_CHAT_ACCESS_TOKEN)) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const rateDecision = chatRateLimiter(req.ip ?? 'unknown');
    if (!rateDecision.allowed) {
      if (rateDecision.retryAfterSeconds) {
        res.setHeader('Retry-After', String(rateDecision.retryAfterSeconds));
      }
      res.status(429).json({
        error: 'Too many requests. Please try again later.',
      });
      return;
    }

    const validation = validateChatRequestBody(req.body);
    if (!validation.ok) {
      res.status(validation.status).json({ error: validation.error });
      return;
    }

    try {
      const ai = getGenAIClient();
      const contents = validation.turns.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      }));

      const mode = validation.groundingMode;
      const model = mode === 'search' ? 'gemini-2.5-flash' : 'gemini-2.5-flash-lite';
      const config: Record<string, unknown> = {
        systemInstruction: NEWSROOM_SYSTEM_INSTRUCTION,
        maxOutputTokens: CHAT_MAX_OUTPUT_TOKENS,
      };

      if (mode === 'search') {
        config.tools = [{ googleSearch: {} }];
      }

      const response = await withTimeout(
        ai.models.generateContent({
          model,
          contents,
          config,
        }),
        CHAT_TIMEOUT_MS,
      );

      const text = (response.text ?? '').trim();
      const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const sources = extractGroundingSources(rawChunks);

      res.json({
        text: text || 'No response text was returned. Please try rephrasing your question.',
        sources,
        mode,
        model,
      });
    } catch (err) {
      const isTimeout = err instanceof Error && err.message === 'REQUEST_TIMEOUT';
      const status = isTimeout ? 504 : 503;
      const payload = buildGenericErrorPayload();
      // Log only traceId and status code — never log user prompt text, secrets or stack dumps to client
      console.error('[api/chat] traceId=%s status=%d', payload.traceId, status);
      res.status(status).json(payload);
    }
  });

  // Always return valid JSON for unknown /api/* endpoints — never fall back to HTML or empty bodies
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // JSON error handler for malformed JSON bodies or API middleware errors (generic response only)
  app.use('/api', (_err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    res.status(400).json({ error: 'Invalid API request.' });
  });

  // Dynamic robots.txt and sitemap.xml
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain; charset=utf-8').send(generateRobotsTxt(getRequestOrigin(req)));
  });

  app.get('/sitemap.xml', (req, res) => {
    res
      .type('application/xml; charset=utf-8')
      .send(generateSitemapXml(ARTICLES, POSTER_EDITIONS, getRequestOrigin(req)));
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawTemplate = await fs.readFile(templatePath, 'utf-8');
        const transformed = await vite.transformIndexHtml(url, rawTemplate);

        const parsed = parseRoute(url, ARTICLES, POSTER_EDITIONS);
        const locale = parsed.langParam ?? 'en';
        const seo = computePageSeoMeta({
          route: parsed,
          articlesEn: ARTICLES,
          articlesZh: ARTICLES_ZH,
          postersEn: POSTER_EDITIONS,
          postersZh: POSTERS_ZH,
          locale,
          origin: getRequestOrigin(req),
        });

        const html = injectSeoIntoHtml(transformed, seo, locale === 'zh' ? 'zh-CN' : 'en');
        const status = parsed.kind === 'not-found' ? 404 : 200;
        res.status(status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distTemplate = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');

    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      const parsed = parseRoute(req.originalUrl, ARTICLES, POSTER_EDITIONS);
      const locale = parsed.langParam ?? 'en';
      const seo = computePageSeoMeta({
        route: parsed,
        articlesEn: ARTICLES,
        articlesZh: ARTICLES_ZH,
        postersEn: POSTER_EDITIONS,
        postersZh: POSTERS_ZH,
        locale,
        origin: getRequestOrigin(req),
      });

      const html = injectSeoIntoHtml(distTemplate, seo, locale === 'zh' ? 'zh-CN' : 'en');
      const status = parsed.kind === 'not-found' ? 404 : 200;
      res.status(status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PGPA Visual Newsroom server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
