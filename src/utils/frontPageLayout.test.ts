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

test('all 37 articles are explicitly classified across Campus (13), Pro Sports (12), UBC (1), Supporter Culture (2), and Photo Essays (9)', () => {
  assert.equal(ARTICLES.length, 37);

  const campus = getCampusArticles(ARTICLES);
  const proSports = getProSportsArticles(ARTICLES);
  const ubc = getUbcArticles(ARTICLES);
  const supporters = getSupporterArticles(ARTICLES);
  const photoEssays = ARTICLES.filter((a) => a.primarySection === 'photo-essays');

  assert.equal(campus.length, 13);
  assert.equal(proSports.length, 12);
  assert.equal(ubc.length, 1);
  assert.equal(supporters.length, 2);
  assert.equal(photoEssays.length, 9);
  assert.equal(
    campus.length + proSports.length + ubc.length + supporters.length + photoEssays.length,
    ARTICLES.length,
  );

  // Strict 4-section isolation
  assert.equal(
    campus.some((a) => a.id === 'school-lead'),
    false,
    'UBC article must never appear in Campus',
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

test('Pro Sports featured teams have exact order and strict team filtering; BC Lions stays in All Pro Sports only', () => {
  assert.deepEqual(
    FEATURED_PRO_TEAMS.map((t) => t.id),
    ['vancouver-canadians', 'vancouver-rise-fc', 'vancouver-fc'],
  );

  const Canadians = getProSportsArticles(ARTICLES, 'vancouver-canadians');
  const Rise = getProSportsArticles(ARTICLES, 'vancouver-rise-fc');
  const Vfc = getProSportsArticles(ARTICLES, 'vancouver-fc');
  const Lions = getProSportsArticles(ARTICLES, 'bc-lions');
  const AllPro = getProSportsArticles(ARTICLES);

  assert.equal(Canadians.length, 4);
  assert.equal(Rise.length, 1);
  assert.equal(Vfc.length, 6);
  assert.equal(Lions.length, 1);
  assert.equal(AllPro.length, 12);

  assert.ok(Canadians.every((a) => a.teamId === 'vancouver-canadians'));
  assert.ok(Rise.every((a) => a.teamId === 'vancouver-rise-fc'));
  assert.ok(Vfc.every((a) => a.teamId === 'vancouver-fc'));
  assert.equal(Lions[0]?.id, 'pro-bc-lions-redblacks');
  assert.ok(AllPro.some((a) => a.id === 'pro-bc-lions-redblacks'));

  // No Whitecaps FC featured slot or empty team slot
  assert.equal(
    PRO_TEAMS_CONFIG.some((t) => t.id.includes('whitecaps')),
    false,
    'Whitecaps FC must not have a Pro Sports team page or empty slot',
  );
});

test('buildFrontPageModel strictly deduplicates articles, limits Pro Sports to 3 featured teams, and omits empty slots without duplicating', () => {
  const model = buildFrontPageModel(ARTICLES, POSTER_EDITIONS);

  assert.ok(model.heroSlot);
  assert.equal(model.secondaryProSlots.length, 2);

  const proTeamIds = [
    model.heroSlot.team.id,
    ...model.secondaryProSlots.map((slot) => slot.team.id),
  ];
  assert.equal(new Set(proTeamIds).size, 3);
  assert.deepEqual([...proTeamIds].sort(), [
    'vancouver-canadians',
    'vancouver-fc',
    'vancouver-rise-fc',
  ]);
  assert.equal(
    proTeamIds.includes('bc-lions'),
    false,
    'BC Lions must not occupy a fixed homepage Pro Sports slot',
  );

  assert.ok(model.campusStory);
  assert.equal(model.campusStory.primarySection, 'campus');
  assert.ok(model.ubcStory);
  assert.equal(model.ubcStory.id, 'school-lead');
  assert.ok(model.supporterStory);
  assert.equal(model.supporterStory.primarySection, 'supporter-culture');
  assert.ok(model.photoEssayLead);
  assert.equal(model.photoEssayLinks.length, 2);
  assert.ok(model.featuredPoster);

  // Zero duplicate article IDs across the entire front page
  const renderedIds = [
    model.heroSlot.article.id,
    ...model.secondaryProSlots.map((slot) => slot.article.id),
    model.campusStory.id,
    model.ubcStory.id,
    model.supporterStory.id,
    model.photoEssayLead.id,
    ...model.photoEssayLinks.map((a) => a.id),
  ];
  assert.equal(new Set(renderedIds).size, renderedIds.length);
  assert.equal(model.usedArticleIds.length, renderedIds.length);

  // If a featured team has 0 articles in a synthetic dataset, omit the slot cleanly without duplicating another team
  const withoutRise = ARTICLES.filter((a) => a.teamId !== 'vancouver-rise-fc');
  const syntheticModel = buildFrontPageModel(withoutRise, POSTER_EDITIONS);
  assert.ok(syntheticModel.heroSlot);
  assert.equal(syntheticModel.secondaryProSlots.length, 1);
  const syntheticIds = [
    syntheticModel.heroSlot.article.id,
    ...syntheticModel.secondaryProSlots.map((slot) => slot.article.id),
  ];
  assert.equal(new Set(syntheticIds).size, 2);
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

  // Separate bylines, independent photo galleries, accurate per-article supporter group tags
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

  // Helper check for primary section retrieval
  assert.equal(getArticlesForPrimarySection(ARTICLES, 'supporter-culture').length, 2);
});
