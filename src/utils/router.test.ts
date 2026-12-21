import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../data/articles';
import { POSTER_EDITIONS } from '../data/curatedArchive';
import { localizeArticles, localizePosters } from '../i18n/translations';
import {
  buildSearchHref,
  getAllAuthors,
  getArticleCanonicalPath,
  getLocalizedPath,
  getPosterCanonicalPath,
  parseRoute,
} from './router';
import {
  computePageSeoMeta,
  DEFAULT_SITE_ORIGIN,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
} from './seoMeta';

// Baseline 37 published legacy IDs that must always continue resolving
const BASELINE_37_LEGACY_IDS = [
  'hero-stanford-sideline',
  'pro-vancouver-canadians-g2',
  'pro-bc-lions-redblacks',
  'pro-vfc-callum-irving-retirement',
  'pro-vfc-inter-toronto-3-3',
  'pro-vancouver-fc-finale',
  'pro-whitecaps-playoff-march',
  'pro-whitecaps-march-amber-hao',
  'pro-vancouver-canadians-aug14',
  'pro-vancouver-canadians-tricity',
  'pro-vancouver-fc-supra',
  'pro-vancouver-canadians-g1',
  'pro-vancouver-fc-pacific',
  'pro-vancouver-fc-ottawa',
  'school-lead',
  'campus-pg-magee-soccer',
  'campus-pg-sr-vb-senior-night',
  'campus-pg-sr-vb-kitsilano',
  'campus-pg-sr-vb-churchill',
  'campus-pg-vantech-field-hockey',
  'campus-pg-field-hockey-bela',
  'campus-pg-pw-soccer',
  'campus-pg-churchill-jr-volleyball',
  'campus-pg-uhill-volleyball',
  'campus-pg-templeton-soccer',
  'campus-cs-club-2026-27',
  'campus-pg-stuco-pumpkin-pie',
  'campus-pg-stuco-fall-fiesta',
  'city-lead',
  'city-beijing-workers-stadium',
  'city-alpine-mist-ridge',
  'city-lions-gate-aerial',
  'city-justin-shanghai-bund',
  'city-justin-woodland-cascade',
  'city-justin-vancouver-aerial',
  'city-justin-seattle-rainier',
  'city-justin-burrard-inlet',
] as const;

test('all 37 baseline legacy /?article=<id> URLs and canonical EN + ZH URLs resolve accurately', () => {
  assert.ok(ARTICLES.length >= BASELINE_37_LEGACY_IDS.length);
  const articleIdSet = new Set(ARTICLES.map((a) => a.id));
  for (const baselineId of BASELINE_37_LEGACY_IDS) {
    assert.ok(articleIdSet.has(baselineId), `Baseline legacy article missing: ${baselineId}`);
  }

  const canonicalPaths = new Set<string>();
  for (const article of ARTICLES) {
    // Legacy param compatibility
    const legacyParsed = parseRoute(`/?article=${encodeURIComponent(article.id)}`, ARTICLES, POSTER_EDITIONS);
    assert.equal(legacyParsed.kind, 'article', `Legacy URL failed for ${article.id}`);
    assert.equal(legacyParsed.articleId, article.id);
    assert.equal(legacyParsed.isLegacyArticleParam, true);

    // Canonical English path
    const canonical = getArticleCanonicalPath(article, 'en');
    assert.ok(canonical.startsWith('/'), `Canonical path must start with /: ${canonical}`);
    assert.equal(
      canonicalPaths.has(canonical),
      false,
      `Duplicate canonical path detected: ${canonical}`,
    );
    canonicalPaths.add(canonical);

    const canonicalParsed = parseRoute(canonical, ARTICLES, POSTER_EDITIONS);
    assert.equal(canonicalParsed.kind, 'article', `Canonical URL failed for ${canonical}`);
    assert.equal(canonicalParsed.articleId, article.id);

    // Canonical Chinese /zh/... path
    const zhCanonical = getArticleCanonicalPath(article, 'zh');
    assert.ok(zhCanonical.startsWith('/zh/'), `ZH canonical path must start with /zh/: ${zhCanonical}`);
    const zhParsed = parseRoute(zhCanonical, ARTICLES, POSTER_EDITIONS);
    assert.equal(zhParsed.kind, 'article', `ZH canonical URL failed for ${zhCanonical}`);
    assert.equal(zhParsed.articleId, article.id);
    assert.equal(zhParsed.langParam, 'zh');
    assert.equal(zhParsed.isChinesePath, true);
  }
});

test('article frame parameter (?frame=N), /zh prefix, and contact query params parse cleanly', () => {
  const lions = ARTICLES.find((a) => a.id === 'pro-bc-lions-redblacks')!;
  const canonical = getArticleCanonicalPath(lions, 'en');
  const parsed = parseRoute(`${canonical}?frame=7&lang=zh`, ARTICLES, POSTER_EDITIONS);
  assert.equal(parsed.kind, 'article');
  assert.equal(parsed.articleId, lions.id);
  assert.equal(parsed.frameIndex, 6);
  assert.equal(parsed.langParam, 'zh');

  const zhFramed = parseRoute(`${getArticleCanonicalPath(lions, 'zh')}?frame=2`, ARTICLES, POSTER_EDITIONS);
  assert.equal(zhFramed.kind, 'article');
  assert.equal(zhFramed.articleId, lions.id);
  assert.equal(zhFramed.frameIndex, 1);
  assert.equal(zhFramed.langParam, 'zh');

  const contactParsed = parseRoute(
    '/zh/contact?topic=removal&url=https%3A%2F%2Fpgpavisualnewsroom.netlify.app%2Fsports%2Ftest&frame=3',
    ARTICLES,
    POSTER_EDITIONS,
  );
  assert.equal(contactParsed.kind, 'contact');
  assert.equal(contactParsed.langParam, 'zh');
  assert.equal(contactParsed.contactTopic, 'removal');
  assert.equal(contactParsed.contactRefUrl, 'https://pgpavisualnewsroom.netlify.app/sports/test');
  assert.equal(contactParsed.contactFrame, 3);

  assert.equal(getLocalizedPath('/sports?division=pro-sports', 'zh'), '/zh/sports?division=pro-sports');
  assert.equal(getLocalizedPath('/zh/sports?division=pro-sports', 'en'), '/sports?division=pro-sports');
  assert.equal(getLocalizedPath('/', 'zh'), '/zh');
  assert.equal(getLocalizedPath('/zh', 'en'), '/');
});

test('all 6 STORMFRAME poster routes (/posters/SF-01..SF-06 & /zh/posters/...) and contributor routes resolve accurately', () => {
  assert.equal(POSTER_EDITIONS.length, 6);
  for (const poster of POSTER_EDITIONS) {
    const path = getPosterCanonicalPath(poster, 'en');
    assert.match(path, /^\/posters\/SF-\d{2}$/);
    const parsed = parseRoute(path, ARTICLES, POSTER_EDITIONS);
    assert.equal(parsed.kind, 'poster');
    assert.equal(parsed.posterId, poster.id);

    const zhPath = getPosterCanonicalPath(poster, 'zh');
    assert.match(zhPath, /^\/zh\/posters\/SF-\d{2}$/);
    const zhParsed = parseRoute(zhPath, ARTICLES, POSTER_EDITIONS);
    assert.equal(zhParsed.kind, 'poster');
    assert.equal(zhParsed.posterId, poster.id);
    assert.equal(zhParsed.langParam, 'zh');
  }

  const authors = getAllAuthors(ARTICLES, POSTER_EDITIONS);
  assert.ok(authors.length >= 8);
  for (const author of authors) {
    const parsed = parseRoute(`/authors/${author.slug}`, ARTICLES, POSTER_EDITIONS);
    assert.equal(parsed.kind, 'author');
    assert.equal(parsed.authorSlug, author.slug);
  }
});

test('section, institutional, search, saved, and invalid routes resolve accurately', () => {
  assert.equal(parseRoute('/', ARTICLES, POSTER_EDITIONS).kind, 'home');
  assert.equal(parseRoute('/zh', ARTICLES, POSTER_EDITIONS).kind, 'home');
  assert.equal(parseRoute('/zh', ARTICLES, POSTER_EDITIONS).langParam, 'zh');
  assert.equal(parseRoute('/latest', ARTICLES, POSTER_EDITIONS).section, 'latest');
  assert.equal(parseRoute('/about', ARTICLES, POSTER_EDITIONS).kind, 'about');
  assert.equal(parseRoute('/contact', ARTICLES, POSTER_EDITIONS).kind, 'contact');
  assert.equal(parseRoute('/selected-coverage', ARTICLES, POSTER_EDITIONS).kind, 'selected-coverage');
  assert.equal(parseRoute('/saved', ARTICLES, POSTER_EDITIONS).kind, 'saved');

  // Legacy UBC division query and /sports/ubc redirect cleanly to standalone UBC section
  const ubcLegacyQuery = parseRoute('/sports?division=ubc-thunderbirds', ARTICLES, POSTER_EDITIONS);
  assert.equal(ubcLegacyQuery.kind, 'section');
  assert.equal(ubcLegacyQuery.section, 'ubc');

  const ubcDirect = parseRoute('/ubc', ARTICLES, POSTER_EDITIONS);
  assert.equal(ubcDirect.kind, 'section');
  assert.equal(ubcDirect.section, 'ubc');

  const ubcZh = parseRoute('/zh/ubc', ARTICLES, POSTER_EDITIONS);
  assert.equal(ubcZh.kind, 'section');
  assert.equal(ubcZh.section, 'ubc');
  assert.equal(ubcZh.langParam, 'zh');

  const ubcLegacyPath = parseRoute('/sports/ubc', ARTICLES, POSTER_EDITIONS);
  assert.equal(ubcLegacyPath.kind, 'section');
  assert.equal(ubcLegacyPath.section, 'ubc');

  // Pro Sports team filter routes
  const proCanadians = parseRoute('/sports?team=vancouver-canadians', ARTICLES, POSTER_EDITIONS);
  assert.equal(proCanadians.kind, 'section');
  assert.equal(proCanadians.section, 'pro-sports');
  assert.equal(proCanadians.proTeamId, 'vancouver-canadians');

  const proRise = parseRoute('/sports?team=vancouver-rise-fc', ARTICLES, POSTER_EDITIONS);
  assert.equal(proRise.kind, 'section');
  assert.equal(proRise.section, 'pro-sports');
  assert.equal(proRise.proTeamId, 'vancouver-rise-fc');

  const proVfc = parseRoute('/zh/sports?team=vancouver-fc', ARTICLES, POSTER_EDITIONS);
  assert.equal(proVfc.kind, 'section');
  assert.equal(proVfc.section, 'pro-sports');
  assert.equal(proVfc.proTeamId, 'vancouver-fc');
  assert.equal(proVfc.langParam, 'zh');

  // Supporter Culture & Vancouver Southsiders feature routes
  const supporters = parseRoute('/supporters', ARTICLES, POSTER_EDITIONS);
  assert.equal(supporters.kind, 'section');
  assert.equal(supporters.section, 'supporter-culture');

  const southsidersEn = parseRoute('/supporters/vancouver-southsiders', ARTICLES, POSTER_EDITIONS);
  assert.equal(southsidersEn.kind, 'section');
  assert.equal(southsidersEn.section, 'supporter-culture');
  assert.equal(southsidersEn.supporterFeatureSlug, 'vancouver-southsiders');

  const southsidersZh = parseRoute(
    '/zh/supporters/vancouver-southsiders?topic=march-to-the-match',
    ARTICLES,
    POSTER_EDITIONS,
  );
  assert.equal(southsidersZh.kind, 'section');
  assert.equal(southsidersZh.section, 'supporter-culture');
  assert.equal(southsidersZh.supporterFeatureSlug, 'vancouver-southsiders');
  assert.equal(southsidersZh.supporterTopicId, 'march-to-the-match');
  assert.equal(southsidersZh.langParam, 'zh');

  const campus = parseRoute('/campus?division=campus-events', ARTICLES, POSTER_EDITIONS);
  assert.equal(campus.kind, 'section');
  assert.equal(campus.section, 'campus');
  assert.equal(campus.campusDivision, 'campus-events');

  const essaysNature = parseRoute('/photo-essays?category=nature', ARTICLES, POSTER_EDITIONS);
  assert.equal(essaysNature.kind, 'section');
  assert.equal(essaysNature.section, 'cityscapes');
  assert.equal(essaysNature.essayCategory, 'nature');

  const searchHref = buildSearchHref({ q: '白浪', type: 'articles' }, 'zh');
  assert.ok(searchHref.startsWith('/zh/search?'));
  const parsedSearch = parseRoute(searchHref, ARTICLES, POSTER_EDITIONS);
  assert.equal(parsedSearch.kind, 'search');
  assert.equal(parsedSearch.searchQuery, '白浪');
  assert.equal(parsedSearch.searchType, 'articles');
  assert.equal(parsedSearch.langParam, 'zh');

  // Invalid routes return not-found
  assert.equal(parseRoute('/does-not-exist', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/zh/does-not-exist', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/?article=unknown-article-999', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/posters/SF-99', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/authors/nonexistent-person', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
});

test('SEO metadata omits unverified datePublished, emits bilingual hreflang & og:locale, and keeps sitemap lastmod verified-only', () => {
  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const rise = ARTICLES.find((a) => a.id === 'hero-stanford-sideline')!;
  const vfc = ARTICLES.find((a) => a.id === 'pro-vfc-inter-toronto-3-3')!;

  const riseSeo = computePageSeoMeta({
    route: parseRoute(getArticleCanonicalPath(rise, 'en'), ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });

  const riseSeoZh = computePageSeoMeta({
    route: parseRoute(getArticleCanonicalPath(rise, 'zh'), ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'zh',
    origin: DEFAULT_SITE_ORIGIN,
  });

  const vfcSeo = computePageSeoMeta({
    route: parseRoute(getArticleCanonicalPath(vfc, 'en'), ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });

  assert.notEqual(riseSeo.title, vfcSeo.title);
  assert.notEqual(riseSeo.canonicalUrl, vfcSeo.canonicalUrl);
  assert.notEqual(riseSeo.ogImage, vfcSeo.ogImage);
  assert.match(riseSeo.title, /PGPA Visual Newsroom/);
  assert.equal(riseSeo.jsonLd['@type'], 'NewsArticle');
  assert.equal(riseSeo.ogLocale, 'en_CA');
  assert.equal(riseSeoZh.ogLocale, 'zh_CN');
  assert.match(riseSeoZh.canonicalUrl, /\/zh\/sports\//);
  assert.equal(riseSeo.alternateEnUrl, riseSeoZh.alternateEnUrl);
  assert.equal(riseSeo.alternateZhUrl, riseSeoZh.alternateZhUrl);

  // CRITICAL: Never fabricate datePublished from eventDate when publishedAt is absent
  assert.equal(rise.publishedAt, undefined);
  assert.ok(rise.eventDate, 'Rise dispatch should have an eventDate');
  assert.equal(
    'datePublished' in riseSeo.jsonLd,
    false,
    'JSON-LD must NOT emit datePublished from eventDate when publishedAt is unverified',
  );
  assert.equal(vfcSeo.jsonLd.dateModified, '2026-12-19');

  const sampleHtml =
    '<!doctype html><html lang="en"><head><title>Old</title><meta name="description" content="Old" /></head><body></body></html>';
  const injectedZh = injectSeoIntoHtml(sampleHtml, riseSeoZh, 'zh-CN');
  assert.match(injectedZh, /<html lang="zh-CN">/);
  assert.match(injectedZh, /<link rel="canonical" href="https:\/\/pgpavisualnewsroom\.netlify\.app\/zh\/sports\//);
  assert.match(injectedZh, /<link rel="alternate" hreflang="en" href="https:\/\/pgpavisualnewsroom\.netlify\.app\/sports\//);
  assert.match(injectedZh, /<link rel="alternate" hreflang="zh-Hans" href="https:\/\/pgpavisualnewsroom\.netlify\.app\/zh\/sports\//);
  assert.match(injectedZh, /<link rel="alternate" hreflang="x-default"/);
  assert.match(injectedZh, /property="og:locale" content="zh_CN"/);
  assert.match(injectedZh, /application\/ld\+json/);

  const sitemap = generateSitemapXml(ARTICLES, POSTER_EDITIONS, DEFAULT_SITE_ORIGIN);
  assert.match(sitemap, /\/ubc/);
  assert.match(sitemap, /\/zh\/ubc/);
  assert.match(sitemap, /\/supporters/);
  assert.match(sitemap, /\/zh\/supporters/);
  assert.match(sitemap, /\/supporters\/vancouver-southsiders/);
  assert.match(sitemap, /\/zh\/supporters\/vancouver-southsiders/);
  assert.match(sitemap, /\/selected-coverage/);
  assert.match(sitemap, /\/zh\/selected-coverage/);
  assert.match(sitemap, /\/about/);
  assert.match(sitemap, /\/zh\/about/);
  assert.match(sitemap, /\/contact/);
  assert.match(sitemap, /\/posters\/SF-01/);
  assert.match(sitemap, /\/zh\/posters\/SF-01/);
  assert.ok(sitemap.includes(getArticleCanonicalPath(rise, 'en')));
  assert.ok(sitemap.includes(getArticleCanonicalPath(rise, 'zh')));
  // Unverified eventDate (2026-11-01) must NOT appear as <lastmod> in sitemap
  assert.equal(sitemap.includes('<lastmod>2026-11-01</lastmod>'), false);
  // Verified updatedAt (2026-12-19) SHOULD appear as <lastmod>
  assert.equal(sitemap.includes('<lastmod>2026-12-19</lastmod>'), true);

  const robots = generateRobotsTxt(DEFAULT_SITE_ORIGIN);
  assert.match(robots, /Sitemap: https:\/\/pgpavisualnewsroom\.netlify\.app\/sitemap\.xml/);
});
