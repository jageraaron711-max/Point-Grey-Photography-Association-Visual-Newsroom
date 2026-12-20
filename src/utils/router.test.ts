import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../data/articles';
import { POSTER_EDITIONS } from '../data/curatedArchive';
import { localizeArticles, localizePosters } from '../i18n/translations';
import {
  buildSearchHref,
  getAllAuthors,
  getArticleCanonicalPath,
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

test('all 37 legacy /?article=<id> URLs and canonical /<segment>/<slug> URLs resolve accurately', () => {
  assert.equal(ARTICLES.length, 37);

  const canonicalPaths = new Set<string>();
  for (const article of ARTICLES) {
    // Legacy param compatibility
    const legacyParsed = parseRoute(`/?article=${encodeURIComponent(article.id)}`, ARTICLES, POSTER_EDITIONS);
    assert.equal(legacyParsed.kind, 'article', `Legacy URL failed for ${article.id}`);
    assert.equal(legacyParsed.articleId, article.id);
    assert.equal(legacyParsed.isLegacyArticleParam, true);

    // Canonical path
    const canonical = getArticleCanonicalPath(article);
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
  }
});

test('article frame parameter (?frame=N) and language parameter (?lang=zh) parse cleanly', () => {
  const lions = ARTICLES.find((a) => a.id === 'pro-bc-lions-redblacks')!;
  const canonical = getArticleCanonicalPath(lions);
  const parsed = parseRoute(`${canonical}?frame=7&lang=zh`, ARTICLES, POSTER_EDITIONS);
  assert.equal(parsed.kind, 'article');
  assert.equal(parsed.articleId, lions.id);
  assert.equal(parsed.frameIndex, 6);
  assert.equal(parsed.langParam, 'zh');
});

test('all 6 STORMFRAME poster routes (/posters/SF-01..SF-06) and contributor routes resolve accurately', () => {
  assert.equal(POSTER_EDITIONS.length, 6);
  for (const poster of POSTER_EDITIONS) {
    const path = getPosterCanonicalPath(poster);
    assert.match(path, /^\/posters\/SF-\d{2}$/);
    const parsed = parseRoute(path, ARTICLES, POSTER_EDITIONS);
    assert.equal(parsed.kind, 'poster');
    assert.equal(parsed.posterId, poster.id);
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
  assert.equal(parseRoute('/latest', ARTICLES, POSTER_EDITIONS).section, 'latest');
  assert.equal(parseRoute('/about', ARTICLES, POSTER_EDITIONS).kind, 'about');
  assert.equal(parseRoute('/contact', ARTICLES, POSTER_EDITIONS).kind, 'contact');
  assert.equal(parseRoute('/selected-coverage', ARTICLES, POSTER_EDITIONS).kind, 'selected-coverage');
  assert.equal(parseRoute('/saved', ARTICLES, POSTER_EDITIONS).kind, 'saved');

  const ubc = parseRoute('/sports?division=ubc-thunderbirds', ARTICLES, POSTER_EDITIONS);
  assert.equal(ubc.kind, 'section');
  assert.equal(ubc.section, 'sports');
  assert.equal(ubc.sportsDivision, 'ubc-thunderbirds');

  const campus = parseRoute('/campus?division=campus-events', ARTICLES, POSTER_EDITIONS);
  assert.equal(campus.kind, 'section');
  assert.equal(campus.section, 'campus-life');
  assert.equal(campus.campusDivision, 'campus-events');

  const essaysNature = parseRoute('/photo-essays?category=nature', ARTICLES, POSTER_EDITIONS);
  assert.equal(essaysNature.kind, 'section');
  assert.equal(essaysNature.section, 'cityscapes');
  assert.equal(essaysNature.essayCategory, 'nature');

  const searchHref = buildSearchHref({ q: '白浪', type: 'articles' });
  const parsedSearch = parseRoute(searchHref, ARTICLES, POSTER_EDITIONS);
  assert.equal(parsedSearch.kind, 'search');
  assert.equal(parsedSearch.searchQuery, '白浪');
  assert.equal(parsedSearch.searchType, 'articles');

  // Invalid routes return not-found
  assert.equal(parseRoute('/does-not-exist', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/?article=unknown-article-999', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/posters/SF-99', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
  assert.equal(parseRoute('/authors/nonexistent-person', ARTICLES, POSTER_EDITIONS).kind, 'not-found');
});

test('SEO metadata, HTML injection, sitemap.xml, and robots.txt emit unique per-article values', () => {
  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const rise = ARTICLES.find((a) => a.id === 'hero-stanford-sideline')!;
  const vfc = ARTICLES.find((a) => a.id === 'pro-vfc-inter-toronto-3-3')!;

  const riseSeo = computePageSeoMeta({
    route: parseRoute(getArticleCanonicalPath(rise), ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });

  const vfcSeo = computePageSeoMeta({
    route: parseRoute(getArticleCanonicalPath(vfc), ARTICLES, POSTER_EDITIONS),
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

  const sampleHtml =
    '<!doctype html><html lang="en"><head><title>Old</title><meta name="description" content="Old" /></head><body></body></html>';
  const injected = injectSeoIntoHtml(sampleHtml, vfcSeo, 'en');
  assert.match(injected, /<link rel="canonical" href="https:\/\/pgpavisualnewsroom\.netlify\.app\/sports\//);
  assert.match(injected, /application\/ld\+json/);
  assert.match(injected, /Inter Toronto/);

  const sitemap = generateSitemapXml(ARTICLES, POSTER_EDITIONS, DEFAULT_SITE_ORIGIN);
  assert.match(sitemap, /\/selected-coverage/);
  assert.match(sitemap, /\/about/);
  assert.match(sitemap, /\/contact/);
  assert.match(sitemap, /\/posters\/SF-01/);
  assert.ok(sitemap.includes(getArticleCanonicalPath(rise)));
  assert.ok(sitemap.includes(getArticleCanonicalPath(vfc)));

  const robots = generateRobotsTxt(DEFAULT_SITE_ORIGIN);
  assert.match(robots, /Sitemap: https:\/\/pgpavisualnewsroom\.netlify\.app\/sitemap\.xml/);
});
