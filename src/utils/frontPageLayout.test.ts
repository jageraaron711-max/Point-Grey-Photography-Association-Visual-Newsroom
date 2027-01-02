import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../data/articles';
import { POSTER_EDITIONS } from '../data/curatedArchive';
import {
  FEATURED_PRO_TEAMS,
  PRO_TEAMS_CONFIG,
  SUPPORTER_FEATURES_CONFIG,
} from '../config/sections';
import {
  buildFrontPageModel,
  getArticlesForPrimarySection,
  getAvailableSupporterTopics,
  getAvailableUbcSports,
  getCampusArticles,
  getProSportsArticles,
  getSupporterArticles,
  getUbcArticles,
} from './frontPageLayout';
import { getVssaaArticles } from './vssaaLogic';
import { getArticleSortTimestamp } from './editorialLogic';

test('all 59 articles are explicitly classified across VSSAA (28), School Life (4), Pro Sports (13), UBC (1), Supporter Culture (2), and Cityscapes (11)', () => {
  assert.equal(ARTICLES.length, 59);

  const vssaa = getVssaaArticles(ARTICLES);
  const schoolLife = getCampusArticles(ARTICLES);
  const proSports = getProSportsArticles(ARTICLES);
  const ubc = getUbcArticles(ARTICLES);
  const supporters = getSupporterArticles(ARTICLES);
  const photoEssays = ARTICLES.filter((a) => a.primarySection === 'photo-essays');

  assert.equal(vssaa.length, 28);
  assert.equal(schoolLife.length, 4);
  assert.equal(proSports.length, 13);
  assert.equal(ubc.length, 1);
  assert.equal(supporters.length, 2);
  assert.equal(photoEssays.length, 11);
  assert.ok(photoEssays.some((a) => a.id === 'city-changsha-orange-isle'));
  assert.equal(
    vssaa.length +
      schoolLife.length +
      proSports.length +
      ubc.length +
      supporters.length +
      photoEssays.length,
    ARTICLES.length,
  );

  // Strict section isolation
  assert.equal(
    schoolLife.some((a) => a.id === 'school-lead'),
    false,
    'UBC article must never appear in School Life',
  );
  assert.equal(
    proSports.some((a) => a.id === 'school-lead'),
    false,
    'UBC article must never appear in Pro Sports',
  );
  assert.equal(
    proSports.some((a) => a.primarySection === 'supporter-culture'),
    false,
    'Supporter Culture dispatches must not be mixed into Pro Sports',
  );
  assert.equal(ubc[0]?.id, 'school-lead');
});

test('Pro Sports teams expose strict team filtering across Canadians, Rise FC, Vancouver FC and BC Lions', () => {
  assert.deepEqual(
    FEATURED_PRO_TEAMS.map((t) => t.id),
    ['vancouver-canadians', 'vancouver-rise-fc', 'vancouver-fc', 'bc-lions'],
  );

  const Canadians = getProSportsArticles(ARTICLES, 'vancouver-canadians');
  const Rise = getProSportsArticles(ARTICLES, 'vancouver-rise-fc');
  const Vfc = getProSportsArticles(ARTICLES, 'vancouver-fc');
  const Lions = getProSportsArticles(ARTICLES, 'bc-lions');
  const AllPro = getProSportsArticles(ARTICLES);

  assert.equal(Canadians.length, 5);
  assert.equal(Rise.length, 1);
  assert.equal(Vfc.length, 6);
  assert.equal(Lions.length, 1);
  assert.equal(AllPro.length, 13);

  assert.ok(Canadians.every((a) => a.teamId === 'vancouver-canadians'));
  assert.equal(Canadians[0]?.id, 'pro-vancouver-canadians-g3');
  assert.equal(
    Canadians[0]?.videoMeta?.videoUrl,
    '/assets/aistudio/vc-2026-nwl-finals-g3-calabrese-hr.mp4',
  );
  assert.equal(Canadians[0]?.videoMeta?.clips?.length, 2);
  assert.equal(
    Canadians[0]?.videoMeta?.clips?.[1]?.videoUrl,
    '/assets/aistudio/vc-2026-nwl-finals-g3-sprock-rbi.mp4',
  );
  assert.equal(Canadians[0]?.galleryFrames, undefined);
  assert.ok(Rise.every((a) => a.teamId === 'vancouver-rise-fc'));
  assert.ok(Vfc.every((a) => a.teamId === 'vancouver-fc'));
  assert.equal(Lions[0]?.id, 'pro-bc-lions-redblacks');
  assert.ok(AllPro.some((a) => a.id === 'pro-bc-lions-redblacks'));

  assert.equal(
    PRO_TEAMS_CONFIG.some((t) => t.id.includes('whitecaps')),
    false,
    'Whitecaps FC must not have a Pro Sports team page or empty slot',
  );
});

test('buildFrontPageModel builds balanced 7-section homepage with zero duplicates and strictly dated Latest Coverage', () => {
  const model = buildFrontPageModel(ARTICLES, POSTER_EDITIONS);

  // Section 1: Featured Coverage (1 lead + 2 supporting)
  assert.ok(model.featuredLead);
  assert.equal(model.featuredSupporting.length, 2);

  // Section 2: Latest Coverage (4 strictly verified dated articles only — zero undated items)
  assert.equal(model.latestCoverage.length, 4);
  for (const story of model.latestCoverage) {
    assert.ok(
      story.publishedAt || story.eventDate,
      `Latest Coverage item ${story.id} must have a verified publishedAt or eventDate`,
    );
  }

  // Section 3: Pro Sports
  assert.ok(model.proSportsSlots.length >= 3);
  assert.ok(model.proSportsSlots.every((slot) => slot.article.primarySection === 'pro-sports'));

  // Section 4: VSSAA
  assert.ok(model.vssaaLead);
  assert.equal(model.vssaaLead.primarySection, 'vssaa');
  assert.ok(model.vssaaReports.length >= 2);
  assert.deepEqual(
    model.vssaaSchools.map((s) => s.slug),
    ['point-grey', 'magee'],
  );

  // Section 5: UBC & School Life
  assert.ok(model.ubcStory);
  assert.equal(model.ubcStory.id, 'school-lead');
  assert.ok(model.schoolLifeStory);
  assert.equal(model.schoolLifeStory.primarySection, 'campus');

  // Section 6: Supporters
  assert.ok(model.supporterStory);
  assert.equal(model.supporterStory.primarySection, 'supporter-culture');

  // Section 7: Cityscapes & Posters
  assert.ok(model.photoEssayLead);
  assert.equal(model.photoEssayLinks.length, 2);
  assert.ok(model.featuredPoster);

  // Zero duplicate article IDs across ALL 7 homepage sections
  const renderedIds = [
    model.featuredLead.id,
    ...model.featuredSupporting.map((a) => a.id),
    ...model.latestCoverage.map((a) => a.id),
    ...model.proSportsSlots.map((slot) => slot.article.id),
    model.vssaaLead.id,
    ...model.vssaaReports.map((a) => a.id),
    model.ubcStory.id,
    model.schoolLifeStory.id,
    ...(model.schoolLifeSecondary ? [model.schoolLifeSecondary.id] : []),
    model.supporterStory.id,
    ...(model.supporterSecondary ? [model.supporterSecondary.id] : []),
    model.photoEssayLead.id,
    ...model.photoEssayLinks.map((a) => a.id),
  ];
  assert.equal(new Set(renderedIds).size, renderedIds.length);
  assert.equal(model.usedArticleIds.length, renderedIds.length);

  // Auto-hide empty section when a section has zero articles
  const withoutVssaa = ARTICLES.filter((a) => a.primarySection !== 'vssaa');
  const noVssaaModel = buildFrontPageModel(withoutVssaa, POSTER_EDITIONS);
  assert.equal(noVssaaModel.vssaaLead, null);
  assert.equal(noVssaaModel.vssaaReports.length, 0);
  assert.equal(noVssaaModel.vssaaSchools.length, 0);
});

test('UBC and Supporter Culture hide empty filters and preserve accurate per-article attribution and Vancouver Southsiders feature copy', () => {
  const ubcSports = getAvailableUbcSports(ARTICLES);
  assert.deepEqual(
    ubcSports.map((s) => s.id),
    ['mens-soccer'],
  );

  const supporterTopics = getAvailableSupporterTopics(ARTICLES, 'vancouver-southsiders');
  assert.deepEqual(
    supporterTopics.map((t) => t.id),
    ['march-to-the-match'],
  );

  const southsiders = SUPPORTER_FEATURES_CONFIG.find((f) => f.slug === 'vancouver-southsiders');
  assert.ok(southsiders);
  assert.equal(
    southsiders.descriptionEn,
    'Independent PGPA reporting on Vancouver Southsiders, matchday marches and supporter life in Vancouver.',
  );
  assert.equal(
    southsiders.descriptionZh,
    'PGPA 独立记录温哥华球迷的赛前游行、看台文化与志愿者故事。',
  );

  const southsiderDispatches = getSupporterArticles(ARTICLES, {
    featureId: 'vancouver-southsiders',
  });
  assert.equal(southsiderDispatches.length, 2);

  const jerry = southsiderDispatches.find((a) => a.id === 'pro-whitecaps-playoff-march')!;
  const amber = southsiderDispatches.find((a) => a.id === 'pro-whitecaps-march-amber-hao')!;
  assert.ok(jerry);
  assert.ok(amber);

  assert.equal(jerry.author, 'Jerry Wang');
  assert.equal(amber.author, 'Amber Hao');
  assert.equal(jerry.galleryFrames?.length, 4);
  assert.equal(amber.galleryFrames?.length, 5);
  assert.deepEqual(jerry.supporterGroups, [
    'Vancouver Southsiders',
    'Rain City Brigade',
    'The Sisters',
  ]);
  assert.deepEqual(amber.supporterGroups, ['Vancouver Southsiders', 'Rain City Brigade']);
  assert.equal(amber.supporterGroups?.includes('The Sisters'), false);
  assert.equal(jerry.eventGroupId, amber.eventGroupId);

  assert.equal(getArticlesForPrimarySection(ARTICLES, 'supporter-culture').length, 2);
});

test('all section feeds and homepage cards are sorted chronologically (newest first)', () => {
  const assertDescending = (items: typeof ARTICLES, label: string) => {
    for (let i = 1; i < items.length; i += 1) {
      const prevTs = getArticleSortTimestamp(items[i - 1]) ?? -1;
      const currTs = getArticleSortTimestamp(items[i]) ?? -1;
      assert.ok(
        prevTs >= currTs,
        `${label}: expected ${items[i - 1].id} (${items[i - 1].publishedAt ?? items[i - 1].eventDate ?? 'undated'}) >= ${items[i].id} (${items[i].publishedAt ?? items[i].eventDate ?? 'undated'})`,
      );
    }
  };

  const proAll = getProSportsArticles(ARTICLES);
  assertDescending(proAll, 'Pro Sports');
  // Callum Irving (2026-11-12) leads Pro Sports, and BC Lions vs. Ottawa REDBLACKS (2026-10-09) sits between Oct 16 and Sep 23
  assert.equal(proAll[0]?.id, 'pro-vfc-callum-irving-retirement');
  const lionsIndex = proAll.findIndex((a) => a.id === 'pro-bc-lions-redblacks');
  const vfcFinaleIndex = proAll.findIndex((a) => a.id === 'pro-vancouver-fc-finale');
  const vfcInterIndex = proAll.findIndex((a) => a.id === 'pro-vfc-inter-toronto-3-3');
  assert.equal(proAll[lionsIndex]?.eventDate, '2026-10-09');
  assert.ok(vfcFinaleIndex < lionsIndex && lionsIndex < vfcInterIndex);

  assertDescending(getProSportsArticles(ARTICLES, 'vancouver-canadians'), 'Canadians');
  assertDescending(getProSportsArticles(ARTICLES, 'vancouver-fc'), 'Vancouver FC');
  assertDescending(getCampusArticles(ARTICLES), 'School Life');
  assertDescending(getSupporterArticles(ARTICLES), 'Supporters');

  const model = buildFrontPageModel(ARTICLES, POSTER_EDITIONS);
  assertDescending(model.featuredSupporting, 'Front Page featuredSupporting');
  assertDescending(model.latestCoverage, 'Front Page latestCoverage');
  assertDescending(
    model.proSportsSlots.map((s) => s.article),
    'Front Page proSportsSlots',
  );
  assert.deepEqual(
    model.proSportsSlots.map((s) => s.article.id),
    ['pro-vancouver-fc-finale', 'pro-bc-lions-redblacks', 'pro-vancouver-canadians-g3'],
  );
  assertDescending(model.vssaaReports, 'Front Page vssaaReports');
});
