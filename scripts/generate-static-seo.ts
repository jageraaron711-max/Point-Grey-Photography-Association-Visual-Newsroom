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
  getSchoolLifeSchoolHref,
  getVssaaSchoolHref,
  parseRoute,
} from '../src/utils/router';
import { getActiveSchoolLifeSchools, getActiveVssaaSchools } from '../src/utils/vssaaLogic';
import {
  buildPrerenderedRootHtml,
  computePageSeoMeta,
  DEFAULT_SITE_ORIGIN,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
  PREFERRED_SITE_NAME,
} from '../src/utils/seoMeta';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const SITE_ORIGIN = (process.env.SITE_ORIGIN || DEFAULT_SITE_ORIGIN).replace(/\/+$/, '');

const REQUIRED_FAVICONS = [
  'favicon.ico',
  'favicon-96x96.png',
  'favicon-192x192.png',
  'apple-touch-icon.png',
  'assets/pgpa-share-card.png',
];

const verifiedImageCache = new Set<string>();

async function verifyLocalImageUrl(imageUrl: string, routeLabel: string) {
  if (!imageUrl.startsWith(SITE_ORIGIN)) return;
  const rel = imageUrl.slice(SITE_ORIGIN.length).replace(/^\/+/, '');
  if (verifiedImageCache.has(rel)) return;

  const absPath = path.join(DIST_DIR, rel);
  let buf: Buffer;
  try {
    buf = await fs.readFile(absPath);
  } catch {
    throw new Error(
      `[generate-static-seo] Missing OG/Twitter/JSON-LD image in dist/ for ${routeLabel}: /${rel}`,
    );
  }
  if (buf.length < 32) {
    throw new Error(
      `[generate-static-seo] Image file is empty or corrupt in dist/ for ${routeLabel}: /${rel}`,
    );
  }
  const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isWebp = buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP';
  if (!isPng && !isJpg && !isWebp) {
    throw new Error(
      `[generate-static-seo] Image file has unrecognized binary signature for ${routeLabel}: /${rel}`,
    );
  }
  verifiedImageCache.add(rel);
}

async function validateGeneratedHtml(
  html: string,
  routeLabel: string,
  expectWebsiteSchema: boolean,
) {
  if (!html.includes('name="google-site-verification"')) {
    throw new Error(`[generate-static-seo] Missing google-site-verification on ${routeLabel}`);
  }
  if (!html.includes(`property="og:site_name" content="${PREFERRED_SITE_NAME}"`)) {
    throw new Error(`[generate-static-seo] Missing og:site_name on ${routeLabel}`);
  }
  if (!html.includes('href="/favicon.ico"') || !html.includes('href="/favicon-96x96.png"')) {
    throw new Error(`[generate-static-seo] Missing permanent favicon links on ${routeLabel}`);
  }
  if (!html.includes('rel="canonical"')) {
    throw new Error(`[generate-static-seo] Missing canonical URL on ${routeLabel}`);
  }
  if (!html.includes('data-pgpa-prerender="true"')) {
    throw new Error(`[generate-static-seo] Missing pre-rendered semantic root HTML on ${routeLabel}`);
  }

  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  const twImgMatch = html.match(/<meta\s+name="twitter:image"\s+content="([^"]+)"/i);
  if (!ogImgMatch?.[1] || !twImgMatch?.[1]) {
    throw new Error(`[generate-static-seo] Missing og:image or twitter:image on ${routeLabel}`);
  }
  await verifyLocalImageUrl(ogImgMatch[1], routeLabel);
  await verifyLocalImageUrl(twImgMatch[1], routeLabel);

  const ldMatches = Array.from(
    html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  );
  if (ldMatches.length !== 1) {
    throw new Error(
      `[generate-static-seo] Expected exactly 1 JSON-LD script on ${routeLabel}, found ${ldMatches.length}`,
    );
  }
  const parsedLd = JSON.parse(ldMatches[0][1]) as {
    '@type'?: string;
    image?: string | string[];
  };
  if (expectWebsiteSchema && parsedLd['@type'] !== 'WebSite') {
    throw new Error(
      `[generate-static-seo] Expected WebSite JSON-LD on ${routeLabel}, got ${parsedLd['@type']}`,
    );
  }
  if (!expectWebsiteSchema && parsedLd['@type'] === 'WebSite') {
    throw new Error(
      `[generate-static-seo] Duplicate WebSite JSON-LD must not appear on inner route ${routeLabel}`,
    );
  }
  if (typeof parsedLd.image === 'string') {
    await verifyLocalImageUrl(parsedLd.image, routeLabel);
  } else if (Array.isArray(parsedLd.image)) {
    for (const img of parsedLd.image) {
      if (typeof img === 'string') {
        await verifyLocalImageUrl(img, routeLabel);
      }
    }
  }
}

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
    origin: SITE_ORIGIN,
  });

  const prerendered = buildPrerenderedRootHtml({
    route: parsed,
    seo,
    articles: locale === 'zh' ? articlesZh : ARTICLES,
    posters: locale === 'zh' ? postersZh : POSTER_EDITIONS,
    locale,
  });

  const html = injectSeoIntoHtml(template, seo, locale === 'zh' ? 'zh-CN' : 'en', prerendered);
  await validateGeneratedHtml(html, routePath, parsed.kind === 'home');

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
  const notFoundRoute = { kind: 'not-found' as const, pathname: '/404' };
  const seo = computePageSeoMeta({
    route: notFoundRoute,
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: SITE_ORIGIN,
  });
  const prerendered = buildPrerenderedRootHtml({
    route: notFoundRoute,
    seo,
    articles: ARTICLES,
    posters: POSTER_EDITIONS,
    locale: 'en',
  });
  const html = injectSeoIntoHtml(template, seo, 'en', prerendered);
  await validateGeneratedHtml(html, '/404', false);
  await fs.writeFile(path.join(DIST_DIR, '404.html'), html, 'utf-8');
}

async function main() {
  for (const requiredAsset of REQUIRED_FAVICONS) {
    const assetPath = path.join(DIST_DIR, requiredAsset);
    try {
      const stat = await fs.stat(assetPath);
      if (stat.size <= 0) {
        throw new Error(`Empty required asset: ${requiredAsset}`);
      }
    } catch {
      throw new Error(
        `[generate-static-seo] Required asset missing in dist/: ${requiredAsset}`,
      );
    }
  }

  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const basePaths: string[] = [
    '/',
    '/sports',
    '/ubc',
    '/vssaa',
    ...getActiveVssaaSchools(ARTICLES).map((school) => getVssaaSchoolHref(school.slug, 'en')),
    '/school-life',
    ...getActiveSchoolLifeSchools(ARTICLES).map((school) =>
      getSchoolLifeSchoolHref(school.slug, 'en'),
    ),
    '/campus',
    '/supporters',
    '/supporters/vancouver-southsiders',
    '/latest',
    '/photo-essays',
    '/posters',
    '/about',
    '/contact',
    '/contribute',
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
    generateSitemapXml(ARTICLES, POSTER_EDITIONS, SITE_ORIGIN),
    'utf-8',
  );
  await fs.writeFile(
    path.join(DIST_DIR, 'robots.txt'),
    generateRobotsTxt(SITE_ORIGIN),
    'utf-8',
  );

  console.log(
    `[generate-static-seo] Validated ${verifiedImageCache.size} unique OG/JSON-LD images & generated ${generatedCount} static pre-rendered bilingual SEO route files + 404.html + sitemap.xml + robots.txt`,
  );
}

main().catch((err) => {
  console.error('[generate-static-seo] failed:', err);
  process.exit(1);
});
