import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLES } from '../src/data/articles';
import { POSTER_EDITIONS } from '../src/data/curatedArchive';
import { localizeArticles, localizePosters } from '../src/i18n/translations';
import {
  getAllAuthors,
  getArticleCanonicalPath,
  getPosterCanonicalPath,
  parseRoute,
} from '../src/utils/router';
import {
  computePageSeoMeta,
  DEFAULT_SITE_ORIGIN,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
} from '../src/utils/seoMeta';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

async function writeRouteHtml(template: string, routePath: string, articlesZh: typeof ARTICLES, postersZh: typeof POSTER_EDITIONS) {
  const parsed = parseRoute(routePath, ARTICLES, POSTER_EDITIONS);
  const seo = computePageSeoMeta({
    route: parsed,
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });

  const html = injectSeoIntoHtml(template, seo, 'en');
  const cleanRel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const outPath = cleanRel
    ? path.join(DIST_DIR, cleanRel, 'index.html')
    : path.join(DIST_DIR, 'index.html');

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html, 'utf-8');
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const staticPaths: string[] = [
    '/',
    '/latest',
    '/sports',
    '/campus',
    '/photo-essays',
    '/posters',
    '/about',
    '/contact',
    '/selected-coverage',
    '/search',
    '/saved',
    ...ARTICLES.map((a) => getArticleCanonicalPath(a)),
    ...POSTER_EDITIONS.map((p) => getPosterCanonicalPath(p)),
    ...getAllAuthors(ARTICLES, POSTER_EDITIONS).map((author) => `/authors/${author.slug}`),
  ];

  for (const routePath of staticPaths) {
    await writeRouteHtml(template, routePath, articlesZh, postersZh);
  }

  await fs.writeFile(
    path.join(DIST_DIR, 'sitemap.xml'),
    generateSitemapXml(ARTICLES, POSTER_EDITIONS, DEFAULT_SITE_ORIGIN),
    'utf-8',
  );
  await fs.writeFile(
    path.join(DIST_DIR, 'robots.txt'),
    generateRobotsTxt(DEFAULT_SITE_ORIGIN),
    'utf-8',
  );

  console.log(
    `[generate-static-seo] Generated ${staticPaths.length} static SEO route files + sitemap.xml + robots.txt`,
  );
}

main().catch((err) => {
  console.error('[generate-static-seo] failed:', err);
  process.exit(1);
});
