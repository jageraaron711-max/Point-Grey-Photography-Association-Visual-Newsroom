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

test('VSSAA & School Life partition the 32 school-related articles accurately into 28 VSSAA dispatches and 4 School Life dispatches', () => {
  const vssaa = getVssaaArticles(ARTICLES);
  const schoolLife = getSchoolLifeArticles(ARTICLES);

  assert.equal(vssaa.length, 28);
  assert.equal(schoolLife.length, 4);
  assert.equal(vssaa.length + schoolLife.length, 32);

  // Student life, clubs and campus events stay in School Life (never VSSAA)
  assert.deepEqual(
    schoolLife.map((a) => a.id).sort(),
    [
      'campus-cs-club-2026-27',
      'campus-pg-2025-hounds-game',
      'campus-pg-stuco-fall-fiesta',
      'campus-pg-stuco-pumpkin-pie',
    ],
  );
  assert.equal(
    vssaa.some((a) => a.id === 'campus-pg-field-hockey-bela'),
    true,
    'Point Grey Girls Field Hockey gallery lives in VSSAA rather than School Life',
  );
});

test('Point Grey holds 23 VSSAA dispatches and Magee holds 5 dispatches sorted chronologically (Dec 4, Nov 27, Nov 6, Oct 6, Jan 23)', () => {
  const pgArticles = getVssaaArticlesForSchool(ARTICLES, 'point-grey');
  const mageeArticles = getVssaaArticlesForSchool(ARTICLES, 'magee');

  assert.equal(pgArticles.length, 23);
  assert.equal(mageeArticles.length, 5);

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
  assert.equal(srGirlsVb.galleryFrames?.length, 3);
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

  const mageeSrBoysVb = mageeArticles[3]!;
  assert.equal(mageeSrBoysVb.id, 'vssaa-magee-2026-sr-boys-volleyball-kitsilano');
  assert.equal(mageeSrBoysVb.sport, 'volleyball');
  assert.equal(mageeSrBoysVb.ageLevel, 'senior');
  assert.equal(mageeSrBoysVb.genderCategory, 'boys');
  assert.equal(mageeSrBoysVb.eventDate, '2026-10-06');
  assert.equal(mageeSrBoysVb.finalScore, '1–2');
  assert.equal(mageeSrBoysVb.author, 'Daisy Chan');
  assert.equal(mageeSrBoysVb.galleryFrames?.length, 3);

  const mageeSrBball = mageeArticles[4]!;
  assert.equal(mageeSrBball.id, 'vssaa-magee-2026-sr-boys-basketball-david-thompson');
  assert.equal(mageeSrBball.sport, 'basketball');
  assert.equal(mageeSrBball.ageLevel, 'senior');
  assert.equal(mageeSrBball.genderCategory, 'boys');
  assert.equal(mageeSrBball.eventDate, '2026-01-23');
  assert.equal(mageeSrBball.finalScore, undefined);
  assert.equal(mageeSrBball.author, 'Daisy Chan');
  assert.equal(mageeSrBball.galleryFrames?.length, 3);

  const pgMagee = pgArticles.find((a) => a.id === 'campus-pg-magee-soccer')!;
  assert.ok(pgMagee);
  assert.equal(
    getArticleCanonicalPath(pgMagee, 'en'),
    '/campus/2026-10-15-point-grey-magee-boys-soccer',
  );
  assert.equal(pgMagee.finalScore, '2–2 (11–10 pens)');

  const pgGirlsSemi = pgArticles.find((a) => a.id === 'vssaa-pg-byng-girls-soccer-semifinal')!;
  assert.ok(pgGirlsSemi);
  assert.equal(pgGirlsSemi.sport, 'soccer');
  assert.equal(pgGirlsSemi.genderCategory, 'girls');
  assert.equal(pgGirlsSemi.eventDate, '2026-05-14');
  assert.equal(pgGirlsSemi.finalScore, undefined);
  assert.equal(pgGirlsSemi.author, 'Aaron Peng');
  assert.equal(pgGirlsSemi.galleryFrames?.length, 4);

  const pgGirlsMagee = pgArticles.find((a) => a.id === 'vssaa-pg-magee-girls-soccer')!;
  assert.ok(pgGirlsMagee);
  assert.equal(pgGirlsMagee.sport, 'soccer');
  assert.equal(pgGirlsMagee.genderCategory, 'girls');
  assert.equal(pgGirlsMagee.eventDate, '2026-04-30');
  assert.equal(pgGirlsMagee.finalScore, '5–0');
  assert.equal(pgGirlsMagee.author, 'Aaron Peng');
  assert.equal(pgGirlsMagee.galleryFrames?.length, 2);

  const pg2025Kg = pgArticles.find((a) => a.id === 'vssaa-pg-2025-king-george-boys-soccer')!;
  assert.ok(pg2025Kg);
  assert.equal(pg2025Kg.sport, 'soccer');
  assert.equal(pg2025Kg.ageLevel, 'senior');
  assert.equal(pg2025Kg.genderCategory, 'boys');
  assert.equal(pg2025Kg.season, '2025');
  assert.equal(pg2025Kg.eventDate, '2025-10-28');
  assert.equal(pg2025Kg.finalScore, '4–1');
  assert.equal(pg2025Kg.galleryFrames?.length, 3);

  const pg2025Tryouts = pgArticles.find((a) => a.id === 'vssaa-pg-2025-sr-boys-soccer-tryouts')!;
  assert.ok(pg2025Tryouts);
  assert.equal(pg2025Tryouts.sport, 'soccer');
  assert.equal(pg2025Tryouts.ageLevel, 'senior');
  assert.equal(pg2025Tryouts.genderCategory, 'boys');
  assert.equal(pg2025Tryouts.season, '2025');
  assert.equal(pg2025Tryouts.eventDate, '2025-09-09');
  assert.equal(pg2025Tryouts.galleryFrames?.length, 3);

  const pg2025JrCariboo = pgArticles.find((a) => a.id === 'vssaa-pg-2025-jr-boys-basketball-cariboo-hill')!;
  assert.ok(pg2025JrCariboo);
  assert.equal(pg2025JrCariboo.sport, 'basketball');
  assert.equal(pg2025JrCariboo.ageLevel, 'junior');
  assert.equal(pg2025JrCariboo.genderCategory, 'boys');
  assert.equal(pg2025JrCariboo.season, '2025');
  assert.equal(pg2025JrCariboo.eventDate, '2025-11-25');
  assert.equal(pg2025JrCariboo.finalScore, undefined);
  assert.equal(pg2025JrCariboo.galleryFrames?.length, 3);

  const pg2025JrBball = pgArticles.find((a) => a.id === 'vssaa-pg-2025-jr-boys-basketball-tryouts')!;
  assert.ok(pg2025JrBball);
  assert.equal(pg2025JrBball.sport, 'basketball');
  assert.equal(pg2025JrBball.ageLevel, 'junior');
  assert.equal(pg2025JrBball.genderCategory, 'boys');
  assert.equal(pg2025JrBball.season, '2025');
  assert.equal(pg2025JrBball.galleryFrames?.length, 6);

  const pg2025Track = pgArticles.find((a) => a.id === 'vssaa-pg-2025-track-and-field-meet')!;
  assert.ok(pg2025Track);
  assert.equal(pg2025Track.sport, 'track-and-field');
  assert.equal(pg2025Track.season, '2025');
  assert.equal(pg2025Track.eventDate, undefined);
  assert.equal(pg2025Track.author, 'Aaron Peng');
  assert.equal(pg2025Track.galleryFrames?.length, 3);

  const pg2025JrVbMagee = pgArticles.find((a) => a.id === 'vssaa-pg-2025-jr-boys-volleyball-magee')!;
  assert.ok(pg2025JrVbMagee);
  assert.equal(pg2025JrVbMagee.sport, 'volleyball');
  assert.equal(pg2025JrVbMagee.ageLevel, 'junior');
  assert.equal(pg2025JrVbMagee.genderCategory, 'boys');
  assert.equal(pg2025JrVbMagee.season, '2025');
  assert.equal(pg2025JrVbMagee.eventDate, '2025-10-22');
  assert.equal(pg2025JrVbMagee.finalScore, '3–1');
  assert.equal(pg2025JrVbMagee.author, 'Aaron Peng');
  assert.equal(pg2025JrVbMagee.galleryFrames?.length, 3);

  const pg2025Badminton = pgArticles.find((a) => a.id === 'vssaa-pg-2025-badminton-churchill')!;
  assert.ok(pg2025Badminton);
  assert.equal(pg2025Badminton.sport, 'badminton');
  assert.equal(pg2025Badminton.season, '2025');
  assert.equal(pg2025Badminton.eventDate, '2025-04-25');
  assert.equal(pg2025Badminton.finalScore, '4–3');
  assert.equal(pg2025Badminton.author, 'Aaron Peng');
  assert.equal(pg2025Badminton.galleryFrames?.length, 3);

  const pg2025KillarneyFinal = pgArticles.find((a) => a.id === 'vssaa-pg-2025-killarney-championship-final')!;
  assert.ok(pg2025KillarneyFinal);
  assert.equal(pg2025KillarneyFinal.sport, 'soccer');
  assert.equal(pg2025KillarneyFinal.ageLevel, 'senior');
  assert.equal(pg2025KillarneyFinal.genderCategory, 'boys');
  assert.equal(pg2025KillarneyFinal.season, '2025');
  assert.equal(pg2025KillarneyFinal.eventDate, '2025-11-06');
  assert.equal(pg2025KillarneyFinal.finalScore, '1–2');
  assert.ok(pg2025KillarneyFinal.editorialNote?.includes('1–2'));
  assert.equal(pg2025KillarneyFinal.author, 'Aaron Peng');
  assert.equal(pg2025KillarneyFinal.galleryFrames?.length, 3);

  const pg2026TrackMeet3 = pgArticles.find((a) => a.id === 'vssaa-pg-2026-track-league-meet-3')!;
  assert.ok(pg2026TrackMeet3);
  assert.equal(pg2026TrackMeet3.sport, 'track-and-field');
  assert.equal(pg2026TrackMeet3.season, '2026');
  assert.equal(pg2026TrackMeet3.eventDate, '2026-04-24');
  assert.equal(pg2026TrackMeet3.author, 'Tiger Zhao');
  assert.equal(pg2026TrackMeet3.galleryFrames?.length, 3);

  const pg2026SrBballJo = pgArticles.find((a) => a.id === 'vssaa-pg-2026-sr-boys-basketball-john-oliver')!;
  assert.ok(pg2026SrBballJo);
  assert.equal(pg2026SrBballJo.sport, 'basketball');
  assert.equal(pg2026SrBballJo.ageLevel, 'senior');
  assert.equal(pg2026SrBballJo.genderCategory, 'boys');
  assert.equal(pg2026SrBballJo.season, '2026');
  assert.equal(pg2026SrBballJo.eventDate, '2026-01-26');
  assert.equal(pg2026SrBballJo.finalScore, '49–77');
  assert.equal(pg2026SrBballJo.author, 'Tiger Zhao');
  assert.equal(pg2026SrBballJo.galleryFrames?.length, 4);

  const pg2026TrackCity = pgArticles.find((a) => a.id === 'vssaa-pg-2026-track-city-championships')!;
  assert.ok(pg2026TrackCity);
  assert.equal(pg2026TrackCity.sport, 'track-and-field');
  assert.equal(pg2026TrackCity.season, '2026');
  assert.equal(pg2026TrackCity.eventDate, '2026-05-14');
  assert.equal(pg2026TrackCity.author, 'Tiger Zhao');
  assert.equal(pg2026TrackCity.galleryFrames?.length, 6);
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
    ['basketball', 'soccer', 'volleyball', 'field-hockey', 'ice-hockey', 'badminton', 'track-and-field', 'swimming'],
  );
  // Empty sports like rugby and ultimate must never appear
  assert.equal(filters.sports.some((s) => s.id === 'rugby' || s.id === 'ultimate'), false);
  assert.deepEqual(
    filters.ageLevels.map((a) => a.id),
    ['senior', 'junior'],
  );

  const seniorSoccer = filterVssaaArticles(ARTICLES, { sport: 'soccer', ageLevel: 'senior' });
  assert.equal(seniorSoccer.length, 6);
  assert.equal(countActiveVssaaFilters({ sport: 'soccer', ageLevel: 'senior' }), 2);

  const lynaVolleyball = filterVssaaArticles(ARTICLES, {
    sport: 'volleyball',
    photographer: 'Lyna Hu',
  });
  assert.equal(lynaVolleyball.length, 4);

  const schoolLifeCats = getAvailableSchoolLifeCategories(ARTICLES);
  assert.deepEqual(
    schoolLifeCats.map((c) => c.id),
    ['student-council', 'school-events', 'clubs'],
  );
  assert.deepEqual(
    schoolLifeCats.map((c) => c.labelEn),
    ['PG StuCo', 'School Events', 'Clubs'],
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
    ['student-council', 'school-events', 'clubs'],
  );
  assert.deepEqual(getAvailableSchoolLifeCategories(ARTICLES, 'magee'), []);
  assert.equal(getSchoolLifeArticles(ARTICLES, 'student-council', 'point-grey').length, 2);
  assert.equal(getSchoolLifeArticles(ARTICLES, 'school-events', 'point-grey').length, 1);
  assert.equal(getSchoolLifeArticles(ARTICLES, 'all', 'magee').length, 0);
});

test('Point Grey and Magee VSSAA pages expose their curated sport sub-bar tabs and filter accurately', () => {
  assert.deepEqual(
    getVssaaSchoolSportTabs('point-grey').map((s) => s.id),
    ['soccer', 'basketball', 'volleyball', 'badminton', 'track-and-field'],
  );
  assert.deepEqual(
    getVssaaSchoolSportTabs('magee').map((s) => s.id),
    ['swimming', 'soccer', 'basketball', 'volleyball', 'ice-hockey'],
  );
  assert.deepEqual(getVssaaSchoolSportTabs(undefined), []);

  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'soccer' }).length, 8);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'volleyball' }).length, 6);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'basketball' }).length, 3);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'badminton' }).length, 1);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'point-grey', sport: 'track-and-field' }).length, 3);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'swimming' }).length, 1);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'volleyball' }).length, 2);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'ice-hockey' }).length, 1);
  assert.equal(filterVssaaArticles(ARTICLES, { schoolSlug: 'magee', sport: 'basketball' }).length, 1);
});
