import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../data/articles';
import { localizeArticles } from '../i18n/translations';
import { getArticleCanonicalPath } from './router';
import { getArticleSortTimestamp } from './editorialLogic';
import {
  countActiveVssaaFilters,
  filterVssaaArticles,
  findMatchingActiveSchools,
  formatEditorialKicker,
  getActiveSchoolLifeSchools,
  getActiveVssaaSchools,
  getArticleSchoolBadges,
  getAvailableSchoolLifeCategories,
  getAvailableVssaaFilters,
  getSchoolLifeArticles,
  getSchoolLifeArticlesForSchool,
  getSmartRelatedArticles,
  getVssaaArticles,
  getVssaaArticlesForSchool,
  getVssaaSchoolSportTabs,
  isActiveSchoolLifeSchoolSlug,
  isActiveVssaaSchoolSlug,
} from './vssaaLogic';

test('VSSAA & School Life partition the 16 school-related articles accurately into 12 VSSAA dispatches and 4 School Life dispatches', () => {
  const vssaa = getVssaaArticles(ARTICLES);
  const schoolLife = getSchoolLifeArticles(ARTICLES);

  assert.equal(vssaa.length, 12);
  assert.equal(schoolLife.length, 4);
  assert.equal(vssaa.length + schoolLife.length, 16);

  // Non-competition creative feature & student life items stay in School Life (never VSSAA)
  assert.deepEqual(
    schoolLife.map((a) => a.id).sort(),
    [
      'campus-cs-club-2026-27',
      'campus-pg-field-hockey-bela',
      'campus-pg-stuco-fall-fiesta',
      'campus-pg-stuco-pumpkin-pie',
    ],
  );
  assert.equal(
    vssaa.some((a) => a.id === 'campus-pg-field-hockey-bela'),
    false,
    'Creative double-exposure study without confirmed opponent stays in School Life',
  );
});

test('Point Grey holds 9 VSSAA dispatches and Magee holds Girls Hockey (Dec 4), Sr. Girls Volleyball (Nov 27), and BCSS Swimming (Nov 6) sorted chronologically', () => {
  const pgArticles = getVssaaArticlesForSchool(ARTICLES, 'point-grey');
  const mageeArticles = getVssaaArticlesForSchool(ARTICLES, 'magee');

  assert.equal(pgArticles.length, 9);
  assert.equal(mageeArticles.length, 3);

  const hockeyMediaDay = mageeArticles[0]!;
  assert.equal(hockeyMediaDay.id, 'vssaa-magee-churchill-girls-hockey-media-day');
  assert.equal(hockeyMediaDay.sport, 'ice-hockey');
  assert.equal(hockeyMediaDay.eventDate, '2026-12-04');
  assert.equal(hockeyMediaDay.galleryFrames?.length, 3);
  assert.equal(hockeyMediaDay.roster?.players.length, 22);
  assert.equal(hockeyMediaDay.roster?.staffGroups[0]?.members.length, 5);
  assert.equal(hockeyMediaDay.roster?.staffGroups[1]?.members.length, 2);
  assert.equal(
    getArticleCanonicalPath(hockeyMediaDay, 'en'),
    '/campus/2026-12-04-magee-churchill-girls-hockey-media-day',
  );

  const srGirlsVb = mageeArticles[1]!;
  assert.equal(srGirlsVb.id, 'vssaa-magee-sr-girls-volleyball-media-day');
  assert.equal(srGirlsVb.sport, 'volleyball');
  assert.equal(srGirlsVb.eventDate, '2026-11-27');
  assert.equal(srGirlsVb.roster?.players.length, 13);
  assert.deepEqual(srGirlsVb.roster?.staffGroups[0]?.members, ['Andrew Remedios']);
  assert.equal(
    getArticleCanonicalPath(srGirlsVb, 'en'),
    '/campus/2026-11-27-magee-sr-girls-volleyball-media-day',
  );

  const angelUnSwim = mageeArticles[2]!;
  assert.equal(angelUnSwim.id, 'vssaa-magee-angel-un-swimming');
  assert.equal(angelUnSwim.sport, 'swimming');
  assert.equal(angelUnSwim.eventDate, '2026-11-06');
  assert.equal(angelUnSwim.galleryFrames?.length, 3);
  assert.equal(
    getArticleCanonicalPath(angelUnSwim, 'en'),
    '/campus/2026-11-06-lord-byng-angel-un-bcss-swimming-qualifying',
  );

  const pgMagee = pgArticles.find((a) => a.id === 'campus-pg-magee-soccer')!;
  assert.ok(pgMagee);
  assert.equal(
    getArticleCanonicalPath(pgMagee, 'en'),
    '/campus/2026-10-15-point-grey-magee-boys-soccer',
  );
  assert.equal(pgMagee.finalScore, '2–2 (11–10 pens)');
});

test('only enabled schools with published VSSAA coverage appear in active schools; empty/future schools are hidden', () => {
  const activeSchools = getActiveVssaaSchools(ARTICLES);
  assert.deepEqual(
    activeSchools.map((s) => s.slug),
    ['point-grey', 'magee'],
  );

  assert.equal(isActiveVssaaSchoolSlug(ARTICLES, 'point-grey'), true);
  assert.equal(isActiveVssaaSchoolSlug(ARTICLES, 'magee'), true);
  for (const inactive of [
    'kitsilano',
    'lord-byng',
    'churchill',
    'eric-hamber',
    'prince-of-wales',
    'university-hill',
    'vancouver-technical',
    'templeton',
  ]) {
    assert.equal(
      isActiveVssaaSchoolSlug(ARTICLES, inactive),
      false,
      `Inactive/future school ${inactive} must not expose a dedicated page yet`,
    );
  }
});

test('VSSAA and School Life filter options expose only non-empty categories and combine accurately', () => {
  const filters = getAvailableVssaaFilters(ARTICLES);
  assert.deepEqual(
    filters.sports.map((s) => s.id),
    ['soccer', 'volleyball', 'field-hockey', 'ice-hockey', 'swimming'],
  );
  // Empty sports like basketball and rugby must never appear
  assert.equal(filters.sports.some((s) => s.id === 'basketball' || s.id === 'rugby'), false);
  assert.deepEqual(
    filters.ageLevels.map((a) => a.id),
    ['senior', 'junior'],
  );

  const seniorSoccer = filterVssaaArticles(ARTICLES, { sport: 'soccer', ageLevel: 'senior' });
  assert.equal(seniorSoccer.length, 3);
  assert.equal(countActiveVssaaFilters({ sport: 'soccer', ageLevel: 'senior' }), 2);

  const lynaVolleyball = filterVssaaArticles(ARTICLES, {
    sport: 'volleyball',
    photographer: 'Lyna Hu',
  });
  assert.equal(lynaVolleyball.length, 4);

  const schoolLifeCats = getAvailableSchoolLifeCategories(ARTICLES);
  assert.deepEqual(
    schoolLifeCats.map((c) => c.id),
    ['student-council', 'clubs', 'creative-photography'],
  );
});

test('both October 29 University Hill volleyball dispatches remain separate in VSSAA with intact editorial verification notes and unguessed gender', () => {
  const zhArticles = localizeArticles(ARTICLES, 'zh');
  for (const id of ['campus-pg-sr-vb-senior-night', 'campus-pg-uhill-volleyball']) {
    const en = ARTICLES.find((a) => a.id === id)!;
    const zh = zhArticles.find((a) => a.id === id)!;
    assert.equal(en.primarySection, 'vssaa');
    assert.equal(en.sport, 'volleyball');
    assert.equal(en.genderCategory, undefined, `Must not guess gender for ${id}`);
    assert.ok(en.editorialNote?.includes('October 29'));
    assert.ok(zh.editorialNote?.includes('10 月 29 日'));
  }
});

test('formatEditorialKicker produces crisp non-repetitive kickers and smart related articles prioritize shared schools/sports', () => {
  const magee = ARTICLES.find((a) => a.id === 'campus-pg-magee-soccer')!;
  const mageeKickerEn = formatEditorialKicker(magee, 'en');
  assert.equal(mageeKickerEn.primary, 'VSSAA');
  assert.equal(mageeKickerEn.secondary, 'Senior Boys Soccer');
  assert.equal(mageeKickerEn.primary.includes('CAMPUS'), false);

  const stuco = ARTICLES.find((a) => a.id === 'campus-pg-stuco-fall-fiesta')!;
  const stucoKickerEn = formatEditorialKicker(stuco, 'en');
  const stucoKickerZh = formatEditorialKicker(stuco, 'zh');
  assert.equal(stucoKickerEn.primary, 'School Life');
  assert.equal(stucoKickerZh.primary, '校园生活');

  const badges = getArticleSchoolBadges(magee, ARTICLES, 'en');
  assert.equal(badges.length, 1);
  assert.equal(badges[0]?.slug, 'point-grey');
  assert.equal(badges[0]?.hasDedicatedPage, true);

  const related = getSmartRelatedArticles(magee, ARTICLES, 4);
  assert.equal(related.length, 4);
  assert.equal(related.some((a) => a.id === magee.id), false);
  assert.equal(new Set(related.map((a) => a.id)).size, 4);
  assert.ok(related.some((a) => a.sport === 'soccer'));
});

test('findMatchingActiveSchools supports school abbreviations with word-boundary safety', () => {
  assert.deepEqual(
    findMatchingActiveSchools('PG', ARTICLES).map((s) => s.slug),
    ['point-grey'],
  );
  assert.deepEqual(
    findMatchingActiveSchools('Magee', ARTICLES).map((s) => s.slug),
    ['magee'],
  );
  assert.deepEqual(
    findMatchingActiveSchools('Point Grey', ARTICLES).map((s) => s.slug),
    ['point-grey'],
  );
  // Word-boundary safety: random words containing "pg" inside shouldn't falsely match Point Grey
  assert.deepEqual(findMatchingActiveSchools('upgrade', ARTICLES), []);
});

test('School Life splits into Point Grey (4 chronological dispatches) and Magee (empty awaiting uploads)', () => {
  const activeSchools = getActiveSchoolLifeSchools(ARTICLES);
  assert.deepEqual(
    activeSchools.map((s) => s.slug),
    ['point-grey', 'magee'],
  );
  assert.equal(isActiveSchoolLifeSchoolSlug(ARTICLES, 'point-grey'), true);
  assert.equal(isActiveSchoolLifeSchoolSlug(ARTICLES, 'magee'), true);
  assert.equal(isActiveSchoolLifeSchoolSlug(ARTICLES, 'kitsilano'), false);

  const pgSchoolLife = getSchoolLifeArticlesForSchool(ARTICLES, 'point-grey');
  const mageeSchoolLife = getSchoolLifeArticlesForSchool(ARTICLES, 'magee');
  assert.equal(pgSchoolLife.length, 4);
  assert.equal(mageeSchoolLife.length, 0);

  // Strictly newest-first chronological ordering (Oct 29 -> Oct 26 -> undated archive)
  for (let i = 1; i < pgSchoolLife.length; i += 1) {
    const prevTs = getArticleSortTimestamp(pgSchoolLife[i - 1]) ?? -1;
    const currTs = getArticleSortTimestamp(pgSchoolLife[i]) ?? -1;
    assert.ok(
      prevTs >= currTs,
      `Expected ${pgSchoolLife[i - 1].id} to be newer or equal to ${pgSchoolLife[i].id}`,
    );
  }
  assert.equal(pgSchoolLife[0]?.id, 'campus-pg-stuco-fall-fiesta');
  assert.equal(pgSchoolLife[1]?.id, 'campus-pg-stuco-pumpkin-pie');

  // Category filters scoped to each school
  assert.deepEqual(
    getAvailableSchoolLifeCategories(ARTICLES, 'point-grey').map((c) => c.id),
    ['student-council', 'clubs', 'creative-photography'],
  );
  assert.deepEqual(getAvailableSchoolLifeCategories(ARTICLES, 'magee'), []);
  assert.equal(getSchoolLifeArticles(ARTICLES, 'student-council', 'point-grey').length, 2);
  assert.equal(getSchoolLifeArticles(ARTICLES, 'all', 'magee').length, 0);
});

test('Point Grey and Magee VSSAA pages expose their curated sport sub-bar tabs and filter accurately', () => {
  assert.deepEqual(
    getVssaaSchoolSportTabs('point-grey').map((s) => s.id),
    ['soccer', 'basketball', 'volleyball'],
  );
  assert.deepEqual(
    getVssaaSchoolSportTabs('magee').map((s) => s.id),
    ['swimming', 'soccer', 'basketball', 'volleyball', 'ice-hockey'],
  );
  assert.deepEqual(getVssaaSchoolSportTabs(undefined), []);

  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'soccer' }).length, 3);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'volleyball' }).length, 5);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'basketball' }).length, 0);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'swimming' }).length, 1);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'volleyball' }).length, 1);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'ice-hockey' }).length, 1);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'basketball' }).length, 0);
});
