import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES } from '../data/articles';
import { POSTER_EDITIONS } from '../data/curatedArchive';
import { localizeArticles, localizePosters } from '../i18n/translations';
import {
  buildEditorialMailto,
  extractFrameFromReferenceUrl,
  isSafeHttpUrl,
  isValidSingleEmail,
  parseStrictPositiveInt,
  syncFrameInReferenceUrl,
} from '../config/siteConfig';
import { resolveLocaleFromUrl } from '../i18n/LocaleContext';
import { buildArticleShareUrl, searchNewsroom } from './editorialLogic';
import { getAllAuthors, getArticleCanonicalPath, parseRoute } from './router';
import {
  buildPrerenderedRootHtml,
  computePageSeoMeta,
  DEFAULT_OG_IMAGE,
  DEFAULT_SITE_ORIGIN,
  injectSeoIntoHtml,
} from './seoMeta';
import { getSelectedCoverageGroups } from '../components/SelectedCoveragePage';

test('siteConfig validators enforce single email, http(s) URLs, strict positive integers, and frame sync', () => {
  assert.equal(isValidSingleEmail('editor@pgpa.ca'), true);
  assert.equal(isValidSingleEmail('a@b.com, c@d.com'), false);
  assert.equal(isValidSingleEmail('mailto:editor@pgpa.ca'), false);
  assert.equal(isValidSingleEmail('bad\n@pgpa.ca'), false);
  assert.equal(isValidSingleEmail(''), false);

  assert.equal(isSafeHttpUrl('https://instagram.com/pgpa'), true);
  assert.equal(isSafeHttpUrl('http://example.com'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('ftp://example.com'), false);

  assert.equal(parseStrictPositiveInt('3'), 3);
  assert.equal(parseStrictPositiveInt('03'), 3);
  assert.equal(parseStrictPositiveInt('3abc'), undefined);
  assert.equal(parseStrictPositiveInt('0'), undefined);
  assert.equal(parseStrictPositiveInt('-2'), undefined);
  assert.equal(parseStrictPositiveInt(''), undefined);

  const synced = syncFrameInReferenceUrl(
    'https://pgpavisualnewsroom.netlify.app/sports/vancouver-canadians-walk-off-2026-nwl-finals-game-2?frame=2',
    4,
  );
  assert.equal(
    synced,
    'https://pgpavisualnewsroom.netlify.app/sports/vancouver-canadians-walk-off-2026-nwl-finals-game-2?frame=4',
  );
  assert.equal(extractFrameFromReferenceUrl(synced), 4);
  assert.equal(
    syncFrameInReferenceUrl(synced, undefined),
    'https://pgpavisualnewsroom.netlify.app/sports/vancouver-canadians-walk-off-2026-nwl-finals-game-2',
  );

  assert.match(
    buildEditorialMailto('bad email', { topic: 'correction', locale: 'en' }),
    /^mailto:\?subject=/,
  );
  assert.match(
    buildEditorialMailto('desk@pgpa.ca', { topic: 'correction', locale: 'en' }),
    /^mailto:desk@pgpa\.ca\?subject=/,
  );
});

test('resolveLocaleFromUrl ensures explicit English canonical URLs are not overridden by stale stored zh preference', () => {
  assert.equal(resolveLocaleFromUrl('/sports', ''), 'en');
  assert.equal(resolveLocaleFromUrl('/contact', '?topic=correction'), 'en');
  assert.equal(resolveLocaleFromUrl('/zh/sports', ''), 'zh');
  assert.equal(resolveLocaleFromUrl('/zh', ''), 'zh');
  assert.equal(resolveLocaleFromUrl('/sports', '?lang=zh'), 'zh');
  assert.equal(resolveLocaleFromUrl('/zh/sports', '?lang=en'), 'en');
});

test('SEO default share card exists, /supporters vs /supporters/vancouver-southsiders differ, and static prerendered HTML contains semantic links', () => {
  assert.equal(DEFAULT_OG_IMAGE, '/assets/pgpa-share-card.png');
  const shareCardDiskPath = path.resolve(process.cwd(), 'public', DEFAULT_OG_IMAGE.replace(/^\//, ''));
  assert.equal(fs.existsSync(shareCardDiskPath), true, 'Default OG share card PNG must exist on disk');

  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const supportersHub = computePageSeoMeta({
    route: parseRoute('/supporters', ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });
  const southsidersFeature = computePageSeoMeta({
    route: parseRoute('/supporters/vancouver-southsiders', ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });

  assert.notEqual(supportersHub.title, southsidersFeature.title);
  assert.notEqual(supportersHub.description, southsidersFeature.description);
  assert.notEqual(supportersHub.canonicalUrl, southsidersFeature.canonicalUrl);

  // Cityscapes should use Article (not NewsArticle) while match reports use NewsArticle
  const cityscape = ARTICLES.find((a) => a.id === 'city-lead')!;
  const citySeo = computePageSeoMeta({
    route: parseRoute(getArticleCanonicalPath(cityscape, 'en'), ARTICLES, POSTER_EDITIONS),
    articlesEn: ARTICLES,
    articlesZh,
    postersEn: POSTER_EDITIONS,
    postersZh,
    locale: 'en',
    origin: DEFAULT_SITE_ORIGIN,
  });
  assert.equal(citySeo.jsonLd['@type'], 'Article');

  const prerendered = buildPrerenderedRootHtml({
    route: parseRoute('/', ARTICLES, POSTER_EDITIONS),
    seo: supportersHub,
    articles: ARTICLES,
    posters: POSTER_EDITIONS,
    locale: 'en',
  });
  assert.match(prerendered, /<main/);
  assert.match(prerendered, /<h1/);

  const template = '<!doctype html><html lang="en"><head><title>X</title></head><body><div id="root"></div></body></html>';
  const rendered = injectSeoIntoHtml(template, supportersHub, 'en', prerendered);
  assert.match(rendered, /<div id="root"><div data-pgpa-prerender="true"/);
  assert.match(rendered, /property="og:image:width" content="1200"/);
  assert.match(rendered, /property="og:image:alt"/);
});

test('Verified editorial factual corrections and 100% Chinese imageAlt coverage hold across all 59 articles and 6 posters', () => {
  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  // 100% Chinese imageAlt coverage
  assert.equal(articlesZh.length, ARTICLES.length);
  for (let i = 0; i < ARTICLES.length; i += 1) {
    assert.notEqual(
      articlesZh[i].imageAlt,
      ARTICLES[i].imageAlt,
      `Chinese imageAlt missing for article ${ARTICLES[i].id}`,
    );
    assert.ok(articlesZh[i].imageAlt.trim().length > 4);
  }
  for (let i = 0; i < POSTER_EDITIONS.length; i += 1) {
    assert.notEqual(
      postersZh[i].imageAlt,
      POSTER_EDITIONS[i].imageAlt,
      `Chinese imageAlt missing for poster ${POSTER_EDITIONS[i].id}`,
    );
  }

  // Vancouver Rise FC: 11', 30', 72'
  const riseEn = ARTICLES.find((a) => a.id === 'hero-stanford-sideline')!;
  const riseTextEn = [riseEn.headline, riseEn.deck, ...riseEn.body].join(' ');
  assert.match(riseTextEn, /11th|11'/);
  assert.match(riseTextEn, /30th|30'/);
  assert.match(riseTextEn, /72nd|72'/);

  // Aug 14 Canadians: Jean Joseph plays for Vancouver, no floodlights claim
  const aug14En = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-aug14')!;
  const aug14Text = [aug14En.headline, aug14En.deck, ...aug14En.body].join(' ');
  assert.equal(/floodlights/i.test(aug14Text), false, 'Aug 14 noon game must not claim floodlights');
  assert.match(aug14Text, /Jean Joseph gave Vancouver/i);

  // G1 Canadians: Latta sac fly + Calabrese leadoff triple
  const g1En = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-g1')!;
  const g1Text = [g1En.headline, g1En.deck, ...g1En.body].join(' ');
  assert.match(g1Text, /Latta/i);
  assert.match(g1Text, /Calabrese/i);

  // G2 Canadians: walk-off sacrifice fly (not double)
  const g2En = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-g2')!;
  const g2Text = [g2En.headline, g2En.deck, ...g2En.body].join(' ');
  assert.match(g2Text, /sacrifice fly/i);

  // G3 Canadians: photographers: [] (broadcast clip reporting, not on-site photography) + 2011 Blue Jays affiliation scope
  const g3En = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-g3')!;
  assert.deepEqual(g3En.photographers, []);
  const g3Text = [g3En.headline, g3En.deck, ...g3En.body].join(' ');
  assert.match(g3Text, /2011/);

  // Author role breakdown separates Aaron Peng's reporting/video editing from photography
  const authors = getAllAuthors(ARTICLES, POSTER_EDITIONS);
  const aaron = authors.find((a) => a.slug === 'aaron-peng')!;
  assert.ok(aaron.photographyCount > 0);
  assert.equal(aaron.reportingCount, 1);
});

test('Search returns full-query tab counts across tabs, ?clip=N parses cleanly, and Selected Coverage leads with matchday action ahead of tribute', () => {
  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const pgAll = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'PG',
    type: 'all',
  });
  const pgPostersOnly = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'PG',
    type: 'posters',
  });
  assert.equal(pgPostersOnly.articles.length, 0);
  assert.equal(pgPostersOnly.totalArticlesCount, pgAll.articles.length);
  assert.equal(pgPostersOnly.totalPostersCount, pgAll.posters.length);

  // ?clip=2 parses to clipIndex 1 and share URL preserves clip
  const g3 = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-g3')!;
  const g3Path = getArticleCanonicalPath(g3, 'en');
  const parsedClip = parseRoute(`${g3Path}?clip=2`, ARTICLES, POSTER_EDITIONS);
  assert.equal(parsedClip.kind, 'article');
  assert.equal(parsedClip.clipIndex, 1);
  assert.equal(
    buildArticleShareUrl('https://pgpavisualnewsroom.netlify.app', g3, undefined, 'en', 2),
    `https://pgpavisualnewsroom.netlify.app${g3Path}?clip=2`,
  );

  // Selected Coverage leads with verified matchday action before Callum Irving photo tribute
  const groups = getSelectedCoverageGroups(ARTICLES);
  assert.equal(groups.matchdayItems[0]?.id, 'hero-stanford-sideline');
  assert.equal(groups.matchdayItems[1]?.id, 'pro-vfc-inter-toronto-3-3');
  assert.equal(groups.matchdayItems[2]?.id, 'pro-vancouver-canadians-g2');
  const irvingIdx = groups.matchdayItems.findIndex(
    (a) => a.id === 'pro-vfc-callum-irving-retirement',
  );
  assert.ok(irvingIdx >= 3, 'Callum Irving photo tribute should follow lead matchday frames');
});
