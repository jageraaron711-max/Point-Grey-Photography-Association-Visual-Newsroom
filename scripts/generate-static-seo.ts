import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLES } from '../src/data/articles';
import { POSTER_EDITIONS } from '../src/data/curatedArchive';
import { localizeArticles, localizePosters } from '../src/i18n/translations';
import type { Locale } from '../src/types/editorial';
import {
  getAllAuthors,
  getArticleCanonicalPath,
  getLocalizedPath,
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

async function writeRouteHtml(
  template: string,
  routePath: string,
  locale: Locale,
  articlesZh: typeof ARTICLES,
  postersZh: typeof POSTER_EDITIONS,
) {
  const parsed = parseRoute(routePath, ARTICLES, POSTER_EDITIONS);
  const seo = computePageSeoMeta({
    route: parsed,
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale,
    origin: DEFAULT_SITE_ORIGIN,
  });

  const html = injectSeoIntoHtml(template, seo, locale === 'zh' ? 'zh-CN' : 'en');
  const cleanRel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const outPath = cleanRel
    ? path.join(DIST_DIR, cleanRel, 'index.html')
    : path.join(DIST_DIR, 'index.html');

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html, 'utf-8');
}

async function writeNotFoundHtml(
  template: string,
  articlesZh: typeof ARTICLES,
  postersZh: typeof POSTER_EDITIONS,
) {
  const seo = computePageSeoMeta({
    route: { kind: 'not-found', pathname: '/404' },
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });
  const html = injectSeoIntoHtml(template, seo, 'en');
  await fs.writeFile(path.join(DIST_DIR, '404.html'), html, 'utf-8');
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const basePaths: string[] = [
    '/',
    '/campus',
    '/sports',
    '/ubc',
    '/supporters',
    '/supporters/vancouver-southsiders',
    '/latest',
    '/photo-essays',
    '/posters',
    '/about',
    '/contact',
    '/selected-coverage',
    '/search',
    '/saved',
    ...ARTICLES.map((a) => getArticleCanonicalPath(a, 'en')),
    ...POSTER_EDITIONS.map((p) => getPosterCanonicalPath(p, 'en')),
    ...getAllAuthors(ARTICLES, POSTER_EDITIONS).map((author) => `/authors/${author.slug}`),
  ];

  let generatedCount = 0;
  for (const enPath of basePaths) {
    await writeRouteHtml(template, enPath, 'en', articlesZh, postersZh);
    generatedCount += 1;

    const zhPath = getLocalizedPath(enPath, 'zh');
    await writeRouteHtml(template, zhPath, 'zh', articlesZh, postersZh);
    generatedCount += 1;
  }

  await writeNotFoundHtml(template, articlesZh, postersZh);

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
    `[generate-static-seo] Generated ${generatedCount} static bilingual SEO route files + 404.html + sitemap.xml + robots.txt`,
  );
}

main().catch((err) => {
  console.error('[generate-static-seo] failed:', err);
  process.exit(1);
});
