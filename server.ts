import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  extractGroundingSources,
  normalizeChatTurns,
  type GroundingMode,
} from './src/utils/assistantHelpers';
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

const NEWSROOM_SYSTEM_INSTRUCTION = `You are the PGPA Visual Newsroom Desk Assistant in Vancouver, BC.
PGPA Visual Newsroom is a youth-led visual journalism platform covering professional sports, university athletics, school life and photo essays across Metro Vancouver.
You help readers, student photographers and athletes with:
- Metro Vancouver sports schedules, match recaps and sideline photography coverage tips
- Urban, aerial and landscape photography techniques across Greater Vancouver
- Editorial standards, STORMFRAME poster design and camera/exposure fundamentals.
Keep responses clear, factual, concise and written in clean editorial prose. When using Search grounding, rely directly on verified tool results and never invent match facts or quotes.`;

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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'pgpa-visual-newsroom' });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const rawMessages = req.body?.messages;
      const rawMode = req.body?.groundingMode;

      const mode: GroundingMode = rawMode === 'fast' || rawMode === 'search' ? rawMode : 'search';

      const turns = normalizeChatTurns(rawMessages);
      if (turns.length === 0) {
        res.status(400).json({ error: 'Please provide a message to send to the Newsroom Desk.' });
        return;
      }

      const ai = getGenAIClient();
      const contents = turns.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      }));

      let model = 'gemini-2.5-flash';
      const config: Record<string, unknown> = {
        systemInstruction: NEWSROOM_SYSTEM_INSTRUCTION,
      };

      if (mode === 'search') {
        model = 'gemini-2.5-flash';
        config.tools = [{ googleSearch: {} }];
      } else {
        model = 'gemini-2.5-flash-lite';
      }

      const response = await ai.models.generateContent({
        model,
        contents,
        config,
      });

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
      const message = err instanceof Error ? err.message : 'Unable to reach Newsroom Desk.';
      console.error('[/api/chat] error:', err);
      res.status(500).json({ error: message });
    }
  });

  // Always return valid JSON for unknown /api/* endpoints — never fall back to HTML or empty bodies
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // JSON error handler for malformed JSON bodies or API middleware errors
  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : 'Invalid API request.';
    res.status(400).json({ error: message });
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
