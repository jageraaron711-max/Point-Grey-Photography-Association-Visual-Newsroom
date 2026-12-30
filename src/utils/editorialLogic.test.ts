import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildArticleSharePayload,
  buildArticleShareUrl,
  extractArticleIdFromUrl,
  filterArticles,
  formatRelativeTime,
  formatVancouverDate,
  getAdjacentPosterIndex,
  getAdditionalChannelArticles,
  getAllChronologicalArticles,
  getBreakingArticle,
  getChannelLayout,
  getLatestNewsStories,
  getNextThemeMode,
  getThoughtAtIndex,
  registerSubscriber,
  removeSubscriber,
  resolveIsDarkTheme,
  searchNewsroom,
  toggleSavedArticleId,
  validateSubscriptionEmail,
} from './editorialLogic';
import { localizeArticles, localizePosters } from '../i18n/translations';
import {
  ARTICLES,
  CAMPUS_SUB_SECTIONS,
  CHANNELS,
  NAV_SECTIONS,
  SPORTS_SUB_SECTIONS,
  TRENDING_TOPICS,
} from '../data/articles';
import {
  POSTER_ARCHIVE_META,
  POSTER_EDITIONS,
  THOUGHTS_OF_THE_DAY,
  WEEKLY_MATCH_REPORTS,
} from '../data/curatedArchive';

test('formatRelativeTime formats minutes, hours, and days cleanly in both styles', () => {
  assert.equal(formatRelativeTime(14, 'compact'), '14m ago');
  assert.equal(formatRelativeTime(14, 'editorial'), '14 mins ago');
  assert.equal(formatRelativeTime(60, 'compact'), '1h ago');
  assert.equal(formatRelativeTime(60, 'editorial'), '1 hour ago');
  assert.equal(formatRelativeTime(185, 'editorial'), '3 hours ago');
  assert.equal(formatRelativeTime(185, 'compact'), '3h ago');
  assert.equal(formatRelativeTime(1500, 'editorial'), '1 day ago');
  assert.equal(formatRelativeTime(1500, 'compact'), '1d ago');
});

test('unified Sports and Campus Life bars expose two selectable sub-partitions; focused channels keep 1 story and other channels yield expected layouts', () => {
  assert.deepEqual(
    NAV_SECTIONS.map((s) => s.id),
    [
      'pro-sports',
      'ubc',
      'vssaa',
      'supporter-culture',
      'campus',
      'cityscapes',
      'posters',
      'about',
      'contact',
      'contribute',
    ],
  );
  assert.deepEqual(
    SPORTS_SUB_SECTIONS.map((s) => s.id),
    ['pro-sports', 'ubc-thunderbirds'],
  );
  assert.equal(SPORTS_SUB_SECTIONS[1].label, 'UBC Thunderbirds');
  assert.deepEqual(
    CAMPUS_SUB_SECTIONS.map((s) => s.id),
    ['campus-sports', 'campus-events'],
  );

  for (const channel of CHANNELS) {
    const layout = getChannelLayout(ARTICLES, channel.id);
    assert.ok(layout.lead, `Expected lead story for channel ${channel.id}`);

    if (channel.id === 'ubc-thunderbirds') {
      assert.equal(
        layout.compact.length,
        0,
        `Expected strictly 1 featured story (0 compact) for channel ${channel.id}`,
      );
    } else if (channel.id === 'campus-events') {
      assert.equal(
        layout.compact.length,
        3,
        `Expected 3 compact stories alongside 1 lead for channel ${channel.id}`,
      );
      const ids = new Set([layout.lead.id, ...layout.compact.map((c) => c.id)]);
      assert.equal(ids.size, 4, `Duplicate article ID found in channel ${channel.id}`);
    } else if (channel.id === 'campus-sports') {
      assert.equal(
        layout.compact.length,
        8,
        `Expected 8 compact stories alongside 2 stacked leads for channel ${channel.id}`,
      );
      assert.ok(layout.secondaryLead, 'Expected stacked secondary lead story for Campus Sports');
      const ids = new Set([
        layout.lead.id,
        layout.secondaryLead.id,
        ...layout.compact.map((c) => c.id),
      ]);
      assert.equal(ids.size, 10, `Duplicate article ID found in channel ${channel.id}`);
    } else if (channel.id === 'cityscapes') {
      assert.equal(
        layout.compact.length,
        9,
        `Expected 9 compact stories for channel ${channel.id}`,
      );
      const ids = new Set([layout.lead.id, ...layout.compact.map((c) => c.id)]);
      assert.equal(ids.size, 10, `Duplicate article ID found in channel ${channel.id}`);
    } else if (channel.id === 'pro-sports') {
      assert.equal(
        layout.compact.length,
        9,
        `Expected 9 compact stories on Front Page for channel ${channel.id}`,
      );
      assert.ok(layout.secondaryLead, 'Expected stacked secondary lead story for Pro Sports');
      const ids = new Set([
        layout.lead.id,
        layout.secondaryLead.id,
        ...layout.compact.map((c) => c.id),
      ]);
      assert.equal(ids.size, 11, `Duplicate article ID found in channel ${channel.id}`);
    } else {
      assert.equal(
        layout.compact.length,
        4,
        `Expected exactly 4 compact stories for channel ${channel.id}`,
      );
      const ids = new Set([layout.lead.id, ...layout.compact.map((c) => c.id)]);
      assert.equal(ids.size, 5, `Duplicate article ID found in channel ${channel.id}`);
    }
  }
});

test('weekly match reports ticker items link cleanly to valid articles or STORMFRAME folio', () => {
  assert.ok(WEEKLY_MATCH_REPORTS.length >= 4);
  const articleIds = new Set(ARTICLES.map((a) => a.id));
  for (const report of WEEKLY_MATCH_REPORTS) {
    assert.ok(report.summary.trim().length > 10);
    if (report.articleId) {
      assert.ok(articleIds.has(report.articleId), `Missing linked article ${report.articleId}`);
    } else {
      assert.equal(report.scrollToFolio, true);
    }
  }
});

test('every trending topic matches at least one article', () => {
  for (const topic of TRENDING_TOPICS) {
    const matches = filterArticles(ARTICLES, { topic: topic.slug });
    assert.ok(matches.length > 0, `Expected articles for trending topic "${topic.label}"`);
  }
});

test('filterArticles supports channel, topic, and keyword queries and excludes removed labels', () => {
  const ubcThunderbirds = filterArticles(ARTICLES, { channel: 'ubc-thunderbirds' });
  assert.equal(ubcThunderbirds.length, 1);
  assert.ok(ubcThunderbirds.every((a) => a.channel === 'ubc-thunderbirds'));

  const campusEvents = filterArticles(ARTICLES, { channel: 'campus-events' });
  assert.equal(campusEvents.length, 4);
  assert.deepEqual(
    campusEvents.map((a) => a.id),
    [
      'campus-cs-club-2026-27',
      'campus-pg-stuco-pumpkin-pie',
      'campus-pg-stuco-fall-fiesta',
      'campus-pg-2025-hounds-game',
    ],
  );
  assert.equal(campusEvents[0].author, 'Bruce Guo');
  assert.equal(campusEvents[0].footerByline, 'by Bruce Guo');
  assert.equal(campusEvents[0].galleryFrames?.length, 2);

  const pumpkinPie = campusEvents[1];
  assert.equal(pumpkinPie.author, 'Lyna Hu');
  assert.equal(pumpkinPie.footerByline, 'by Lyna Hu');
  assert.equal(pumpkinPie.imageUrl, '/assets/aistudio/DSC06912_b5037863.jpg');
  assert.deepEqual(
    pumpkinPie.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC06912_b5037863.jpg',
      '/assets/aistudio/DSC06888_d59e312b.jpg',
      '/assets/aistudio/DSC06875_07e538e2.jpg',
      '/assets/aistudio/DSC06926_d7f84385.jpg',
    ],
  );

  const fallFiesta = campusEvents[2];
  assert.equal(fallFiesta.author, 'Lyna Hu');
  assert.equal(fallFiesta.footerByline, 'by Lyna Hu');
  assert.equal(fallFiesta.imageUrl, '/assets/aistudio/DSC07212_669ef19a.jpg');
  assert.deepEqual(
    fallFiesta.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC07212_669ef19a.jpg',
      '/assets/aistudio/DSC07179_f7b94e1b.jpg',
      '/assets/aistudio/DSC07183_471e4709.jpg',
      '/assets/aistudio/DSC07171_1f0f35e4.jpg',
      '/assets/aistudio/DSC07195_c4ff9ace.jpg',
    ],
  );
  assert.deepEqual(
    fallFiesta.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'portrait', 'portrait', 'portrait'],
  );

  const campusSports = filterArticles(ARTICLES, { channel: 'campus-sports' });
  assert.equal(campusSports.length, 28);
  assert.deepEqual(
    campusSports.map((a) => a.id),
    [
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
      'vssaa-magee-angel-un-swimming',
      'vssaa-magee-churchill-girls-hockey-media-day',
      'vssaa-magee-sr-girls-volleyball-media-day',
      'vssaa-magee-2026-sr-boys-volleyball-kitsilano',
      'vssaa-magee-2026-sr-boys-basketball-david-thompson',
      'vssaa-pg-byng-girls-soccer-semifinal',
      'vssaa-pg-magee-girls-soccer',
      'vssaa-pg-2025-king-george-boys-soccer',
      'vssaa-pg-2025-sr-boys-soccer-tryouts',
      'vssaa-pg-2025-jr-boys-basketball-cariboo-hill',
      'vssaa-pg-2025-jr-boys-basketball-tryouts',
      'vssaa-pg-2025-track-and-field-meet',
      'vssaa-pg-2025-jr-boys-volleyball-magee',
      'vssaa-pg-2025-badminton-churchill',
      'vssaa-pg-2025-killarney-championship-final',
      'vssaa-pg-2026-track-league-meet-3',
      'vssaa-pg-2026-sr-boys-basketball-john-oliver',
      'vssaa-pg-2026-track-city-championships',
    ],
  );

  const magee = campusSports[0];
  assert.equal(magee.author, 'Bela Hartmann');
  assert.equal(magee.footerByline, 'by Bela Hartmann');
  assert.equal(magee.imageUrl, '/assets/aistudio/DSC00006_f37e62b7.jpg');
  assert.deepEqual(
    magee.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC00006_f37e62b7.jpg',
      '/assets/aistudio/DSC09933_89ed6514.jpg',
      '/assets/aistudio/DSC08868_cefe329c.jpg',
      '/assets/aistudio/DSC08759_78aadf5b.jpg',
    ],
  );
  assert.deepEqual(
    magee.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'landscape', 'portrait'],
  );

  const seniorNightVb = campusSports[1];
  assert.equal(seniorNightVb.author, 'Lyna Hu');
  assert.equal(seniorNightVb.footerByline, 'by Lyna Hu');
  assert.equal(seniorNightVb.imageUrl, '/assets/aistudio/DSC08474_8a6f0b30.jpg');
  assert.deepEqual(
    seniorNightVb.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC08474_8a6f0b30.jpg',
      '/assets/aistudio/DSC07410_5eb9aa20.jpg',
      '/assets/aistudio/DSC07694_05b5a50f.jpg',
      '/assets/aistudio/DSC07263_9b3f44c7.jpg',
    ],
  );
  assert.deepEqual(
    seniorNightVb.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'portrait', 'portrait'],
  );

  const kitsVb = campusSports[2];
  assert.equal(kitsVb.author, 'Lyna Hu');
  assert.equal(kitsVb.footerByline, 'by Lyna Hu');
  assert.equal(kitsVb.imageUrl, '/assets/aistudio/DSC07133_345e3749.jpg');
  assert.deepEqual(
    kitsVb.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC07133_345e3749.jpg',
      '/assets/aistudio/DSC07146_fedfa131.jpg',
      '/assets/aistudio/DSC07015_84f1902d.jpg',
    ],
  );
  assert.deepEqual(
    kitsVb.galleryFrames?.map((f) => f.orientation),
    ['portrait', 'portrait', 'portrait'],
  );

  const churchillSrVb = campusSports[3];
  assert.equal(churchillSrVb.author, 'Lyna Hu');
  assert.equal(churchillSrVb.footerByline, 'by Lyna Hu');
  assert.equal(churchillSrVb.imageUrl, '/assets/aistudio/DSC00523_f5da868d.jpg');
  assert.deepEqual(
    churchillSrVb.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC00523_f5da868d.jpg',
      '/assets/aistudio/DSC00561_68e31f67.jpg',
      '/assets/aistudio/DSC00380_7bb7cafb.jpg',
    ],
  );
  assert.deepEqual(
    churchillSrVb.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'portrait'],
  );

  const fieldHockey = campusSports[4];
  assert.equal(fieldHockey.author, 'Lyna Hu');
  assert.equal(fieldHockey.footerByline, 'by Lyna Hu');
  assert.equal(fieldHockey.imageUrl, '/assets/aistudio/DSC09167_2b27813d.jpg');
  assert.deepEqual(
    fieldHockey.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC09167_2b27813d.jpg',
      '/assets/aistudio/DSC09151_e1d34244.jpg',
      '/assets/aistudio/DSC09164_f764f0b2.jpg',
      '/assets/aistudio/DSC09174_ef89cd8d.jpg',
    ],
  );
  assert.deepEqual(
    fieldHockey.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'landscape', 'portrait'],
  );

  const fieldHockeyBela = campusSports[5];
  assert.equal(fieldHockeyBela.author, 'Bela Hartmann');
  assert.equal(fieldHockeyBela.footerByline, 'by Bela Hartmann');
  assert.equal(fieldHockeyBela.imageUrl, '/assets/aistudio/2f8a58dff728e3944dd516e0422a8580_c4d0ba74.jpg');
  assert.deepEqual(
    fieldHockeyBela.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/2f8a58dff728e3944dd516e0422a8580_c4d0ba74.jpg',
      '/assets/aistudio/75368bbe3c2ba36723c1d3330dc32232.jpg_e3633348.jpeg',
      '/assets/aistudio/_____20261128211546_1621_19_d1e55fdc.jpg',
      '/assets/aistudio/_____20261128211544_1620_19_03eea5ea.jpg',
    ],
  );
  assert.deepEqual(
    fieldHockeyBela.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'landscape', 'portrait', 'portrait'],
  );

  const pwSoccer = campusSports[6];
  assert.equal(pwSoccer.author, 'Lyna Hu');
  assert.equal(pwSoccer.footerByline, 'by Lyna Hu');
  assert.equal(pwSoccer.imageUrl, '/assets/aistudio/DSC06242_86225024.jpg');
  assert.deepEqual(
    pwSoccer.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC06242_86225024.jpg',
      '/assets/aistudio/DSC06814_e27b46ff.jpg',
      '/assets/aistudio/DSC06710_98bd8d77.jpg',
      '/assets/aistudio/DSC06804_e71093ed.jpg',
    ],
  );
  assert.deepEqual(
    pwSoccer.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'portrait', 'portrait'],
  );

  const churchillJrVb = campusSports[7];
  assert.equal(churchillJrVb.author, 'Lyna Hu');
  assert.equal(churchillJrVb.footerByline, 'by Lyna Hu');
  assert.equal(churchillJrVb.imageUrl, '/assets/aistudio/DSC00117_99853b81.jpg');
  assert.deepEqual(
    churchillJrVb.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC00117_99853b81.jpg',
      '/assets/aistudio/DSC00057_441b9e74.jpg',
      '/assets/aistudio/DSC00139_755bb066.jpg',
      '/assets/aistudio/DSC00143_66ee9503.jpg',
    ],
  );
  assert.deepEqual(
    churchillJrVb.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'landscape', 'portrait'],
  );

  const volleyball = campusSports[8];
  assert.equal(volleyball.author, 'Bela Hartmann');
  assert.equal(volleyball.footerByline, 'by Bela Hartmann');
  assert.equal(volleyball.imageUrl, '/assets/aistudio/DSC01790_95545ae7.jpg');
  assert.deepEqual(
    volleyball.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC01790_95545ae7.jpg',
      '/assets/aistudio/DSC01596_44ce73c3.jpg',
      '/assets/aistudio/DSC01530_ae0e9b58.jpg',
      '/assets/aistudio/DSC01497_2021f2a0.jpg',
      '/assets/aistudio/DSC01610_14014f09.jpg',
    ],
  );
  assert.deepEqual(
    volleyball.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'portrait', 'portrait', 'landscape', 'landscape'],
  );

  const templeton = campusSports[9];
  assert.equal(templeton.author, 'Aaron Peng');
  assert.equal(templeton.footerByline, 'by Aaron Peng');
  assert.equal(templeton.imageUrl, '/assets/aistudio/DSC01277_10cf003f.jpg');
  assert.deepEqual(
    templeton.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC01277_10cf003f.jpg',
      '/assets/aistudio/DSC03659_0d180fd3.jpg',
      '/assets/aistudio/DSC00576_71147a0b.jpg',
      '/assets/aistudio/DSC00667_1a937755.jpg',
    ],
  );
  assert.ok(WEEKLY_MATCH_REPORTS.length <= 10, 'Ticker should stay concise (<= 10 recent briefs)');
  assert.ok(WEEKLY_MATCH_REPORTS.length >= 6);

  const cityscapes = filterArticles(ARTICLES, { channel: 'cityscapes' });
  assert.equal(cityscapes.length, 11);

  assert.equal(
    ARTICLES.some((a) => a.seriesLabel === 'Swiss Poster Systems'),
    false,
    'Swiss Poster Systems series label must be removed',
  );

  const searchResults = filterArticles(ARTICLES, { query: 'Thunderbirds' });
  assert.ok(searchResults.length >= 1);

  const emptyResults = filterArticles(ARTICLES, { query: 'zz-nonexistent-term-999' });
  assert.equal(emptyResults.length, 0);
});

test('toggleSavedArticleId adds and removes IDs immutably', () => {
  const initial: string[] = [];
  const added = toggleSavedArticleId(initial, 'hero-stanford-sideline');
  assert.deepEqual(added, ['hero-stanford-sideline']);
  assert.deepEqual(initial, []);

  const removed = toggleSavedArticleId(added, 'hero-stanford-sideline');
  assert.deepEqual(removed, []);
});

test('validateSubscriptionEmail and registerSubscriber handle validation, deduplication, and removal', () => {
  assert.equal(validateSubscriptionEmail('').valid, false);
  assert.equal(validateSubscriptionEmail('bad-email').valid, false);
  assert.equal(validateSubscriptionEmail('photo@pgss.ca').valid, true);

  const invalid = registerSubscriber([], 'not-valid', 'instant', 'morning-briefing');
  assert.equal(invalid.ok, false);
  assert.equal(invalid.subscribers.length, 0);

  const first = registerSubscriber(
    [],
    'Student@PGSS.ca',
    'morning-briefing',
    'morning-briefing',
    '2026-11-24T21:15:00.000Z',
  );
  assert.equal(first.ok, true);
  assert.equal(first.alreadySubscribed, false);
  assert.equal(first.subscribers.length, 1);
  assert.equal(first.record?.email, 'student@pgss.ca');

  const duplicate = registerSubscriber(
    first.subscribers,
    'student@pgss.ca',
    'instant',
    'header-modal',
  );
  assert.equal(duplicate.ok, true);
  assert.equal(duplicate.alreadySubscribed, true);
  assert.equal(duplicate.subscribers.length, 1);
  assert.equal(duplicate.record?.frequency, 'instant');

  const afterRemove = removeSubscriber(duplicate.subscribers, 'student@pgss.ca');
  assert.equal(afterRemove.length, 0);
});

test('Thought of the Day leads with Tim Pan and wraps cleanly across indices', () => {
  assert.ok(THOUGHTS_OF_THE_DAY.length >= 3);
  const first = getThoughtAtIndex(THOUGHTS_OF_THE_DAY, 0);
  assert.ok(first);
  assert.match(first.author, /Tim Pan/);

  const wrappedForward = getThoughtAtIndex(THOUGHTS_OF_THE_DAY, THOUGHTS_OF_THE_DAY.length);
  assert.equal(wrappedForward?.id, first.id);

  const wrappedBack = getThoughtAtIndex(THOUGHTS_OF_THE_DAY, -1);
  assert.equal(wrappedBack?.id, THOUGHTS_OF_THE_DAY[THOUGHTS_OF_THE_DAY.length - 1].id);
  assert.equal(getThoughtAtIndex([], 0), null);
});

test('STORMFRAME poster folio surfaces the 5 PG Senior Boys Volleyball posters plus Bela Hartmann’s Girls Field Hockey double-exposure poster and wraps modal navigation', () => {
  assert.equal(POSTER_ARCHIVE_META.codeName, 'STORMFRAME');
  assert.match(POSTER_ARCHIVE_META.kicker, /STORMFRAME|Poster/i);
  assert.equal(POSTER_EDITIONS.length, 6);

  const ids = new Set<string>();
  for (const poster of POSTER_EDITIONS) {
    assert.ok(poster.editionCode.startsWith('SF-'));
    assert.ok(
      poster.imageUrl.startsWith('/assets/aistudio/'),
      `Expected uploaded poster image path for ${poster.id}`,
    );
    assert.ok(poster.backgroundStory.length >= 2, `Expected rich background story for ${poster.id}`);
    assert.ok(poster.designNotes.trim().length > 20);
    assert.ok(poster.cameraSpec.trim().length > 5);
    if (poster.id !== 'sf-pgfh-06-double-exposure') {
      assert.equal(poster.designer, 'Thien Lieu');
    }
    assert.equal(poster.photographer, 'Bela Hartmann');
    assert.equal(poster.preserveFullPlate, true);
    ids.add(poster.id);
  }
  assert.equal(ids.size, POSTER_EDITIONS.length);

  assert.deepEqual(
    POSTER_EDITIONS.map((p) => p.imageUrl),
    [
      '/assets/aistudio/FOCUS_70d1ce9e.png',
      '/assets/aistudio/h_3d169512.png',
      '/assets/aistudio/HOPE_b976a33c.png',
      '/assets/aistudio/ZONES_DAY_1_RESULTS_b2a9ccec.png',
      '/assets/aistudio/FIFTH_cbbc517a.png',
      '/assets/aistudio/_____20261128211544_1620_19_03eea5ea.jpg',
    ],
  );

  assert.equal(getAdjacentPosterIndex(0, 6, 'prev'), 5);
  assert.equal(getAdjacentPosterIndex(5, 6, 'next'), 0);
  assert.equal(getAdjacentPosterIndex(2, 6, 'next'), 3);
  assert.equal(getAdjacentPosterIndex(0, 0, 'next'), -1);
});

test('resolveIsDarkTheme and getNextThemeMode handle system-follow, light-off, and dark-on modes', () => {
  assert.equal(resolveIsDarkTheme('system', true), true);
  assert.equal(resolveIsDarkTheme('system', false), false);
  assert.equal(resolveIsDarkTheme('light', true), false);
  assert.equal(resolveIsDarkTheme('dark', false), true);

  assert.equal(getNextThemeMode('system'), 'light');
  assert.equal(getNextThemeMode('light'), 'dark');
  assert.equal(getNextThemeMode('dark'), 'system');
});

test('buildArticleShareUrl, extractArticleIdFromUrl, and buildArticleSharePayload build canonical shareable deep links', () => {
  const sample = ARTICLES[0];
  const url = buildArticleShareUrl('https://pgnewsroom.ca/?foo=1#stormframe-folio', sample);
  assert.equal(url, `https://pgnewsroom.ca/sports/${sample.slug}`);
  const framedUrl = buildArticleShareUrl('https://pgnewsroom.ca/', sample, 4);
  assert.equal(framedUrl, `https://pgnewsroom.ca/sports/${sample.slug}?frame=4`);
  assert.equal(extractArticleIdFromUrl(`?article=${encodeURIComponent(sample.id)}`), sample.id);
  assert.equal(extractArticleIdFromUrl('?other=123'), null);

  const payload = buildArticleSharePayload(sample, 'https://pgnewsroom.ca/');
  assert.equal(payload.title, `${sample.headline} — PGPA Visual Newsroom`);
  assert.equal(payload.text, sample.deck);
  assert.equal(payload.url, `https://pgnewsroom.ca/sports/${sample.slug}`);
});

test('All Sports surfaces Vancouver FC Aug 1 (DSC00246 cover & lead) and Aug 14 Salish Sea Derby dispatches outside the front page', () => {
  const proLayout = getChannelLayout(ARTICLES, 'pro-sports');
  const frontPageIds = [
    proLayout.lead?.id,
    proLayout.secondaryLead?.id,
    ...proLayout.compact.map((item) => item.id),
  ];
  const allSportsExtraIds = getAdditionalChannelArticles(ARTICLES, 'pro-sports', proLayout).map(
    (item) => item.id,
  );

  assert.equal(frontPageIds.includes('pro-vancouver-fc-ottawa'), false);
  assert.equal(frontPageIds.includes('pro-vancouver-fc-pacific'), false);
  assert.ok(allSportsExtraIds.includes('pro-vancouver-fc-ottawa'));
  assert.ok(allSportsExtraIds.includes('pro-vancouver-fc-pacific'));

  const ottawa = ARTICLES.find((a) => a.id === 'pro-vancouver-fc-ottawa');
  assert.ok(ottawa);
  assert.equal(ottawa.imageUrl, '/assets/aistudio/DSC00246_396339b8.JPG');
  assert.equal(ottawa.galleryFrames?.[0]?.imageUrl, '/assets/aistudio/DSC00246_396339b8.JPG');

  const pacific = ARTICLES.find((a) => a.id === 'pro-vancouver-fc-pacific');
  assert.ok(pacific);
  assert.equal(pacific.imageUrl, '/assets/aistudio/DSC04244_ea9a7b72.jpg');
  assert.equal(pacific.galleryFrames?.length, 4);
  assert.deepEqual(
    pacific.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC04244_ea9a7b72.jpg',
      '/assets/aistudio/DSC01851_465b570a.jpg',
      '/assets/aistudio/DSC01374_ce23ca11.jpg',
      '/assets/aistudio/DSC03720_888dbc4c.jpg',
    ],
  );
});

test('Pro Sports front page keeps top 9 compact stories (including FC Supra & Canadians Game 1 with swapped celebration cover)', () => {
  const proLayout = getChannelLayout(ARTICLES, 'pro-sports');

  assert.equal(proLayout.lead?.id, 'pro-vancouver-canadians-g2');
  assert.equal(proLayout.lead?.preserveAspectRatio, true);
  assert.deepEqual(
    proLayout.compact.map((item) => item.id),
    [
      'pro-vfc-callum-irving-retirement',
      'pro-vfc-inter-toronto-3-3',
      'pro-vancouver-fc-finale',
      'pro-whitecaps-playoff-march',
      'pro-whitecaps-march-amber-hao',
      'pro-vancouver-canadians-aug14',
      'pro-vancouver-canadians-tricity',
      'pro-vancouver-fc-supra',
      'pro-vancouver-canadians-g1',
    ],
  );
  assert.equal(proLayout.compact[2]?.preserveAspectRatio, true);

  const g1 = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-g1');
  assert.ok(g1);
  assert.equal(g1.imageUrl, '/assets/aistudio/DSC06818_b9256e0e.jpg');
  assert.deepEqual(
    g1.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC06818_b9256e0e.jpg',
      '/assets/aistudio/DSC07238_eb531296.jpg',
      '/assets/aistudio/DSC03734_66645c68.jpg',
    ],
  );

  const g2 = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-g2');
  assert.ok(g2);
  assert.equal(g2.imageUrl, '/assets/aistudio/DSC00202_f0753931.jpg');
  assert.equal(g2.galleryFrames?.length, 6);
  assert.deepEqual(
    g2.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC00202_f0753931.jpg',
      '/assets/aistudio/DSC02099_4896fdab.jpg',
      '/assets/aistudio/DSC00417_c1ff0710.jpg',
      '/assets/aistudio/DSC00951_2eb91e8c.jpg',
      '/assets/aistudio/DSC01883_52deecc1.jpg',
      '/assets/aistudio/DSC02461_080d0cff.jpg',
    ],
  );

  assert.ok(
    WEEKLY_MATCH_REPORTS.some((report) => report.articleId === 'pro-vancouver-canadians-g2'),
    'Expected Weekly Match Reports ticker to link to pro-vancouver-canadians-g2',
  );
});

test('All Sports archive places Pacific FC, Ottawa, and Vancouver Rise FC outside the front page', () => {
  const proLayout = getChannelLayout(ARTICLES, 'pro-sports');
  const frontPageCompactIds = proLayout.compact.map((item) => item.id);
  const additionalIds = getAdditionalChannelArticles(ARTICLES, 'pro-sports', proLayout).map(
    (item) => item.id,
  );

  assert.deepEqual(additionalIds, [
    'pro-vancouver-fc-pacific',
    'pro-vancouver-fc-ottawa',
    'hero-stanford-sideline',
    'pro-vancouver-canadians-g3',
  ]);
  for (const removedId of ['latest-3', 'pro-lead', 'pro-c3', 'pro-c4']) {
    assert.equal(
      ARTICLES.some((a) => a.id === removedId),
      false,
      `Deleted archive article ${removedId} must not remain in ARTICLES`,
    );
  }
  for (const movedId of additionalIds) {
    assert.equal(
      frontPageCompactIds.includes(movedId),
      false,
      `Moved story ${movedId} should not appear in Front Page Pro Sports compact list`,
    );
  }

  const supra = ARTICLES.find((a) => a.id === 'pro-vancouver-fc-supra');
  assert.ok(supra);
  assert.equal(supra.imageUrl, '/assets/aistudio/DSC02250_f30935b0.jpg');
  assert.equal(supra.galleryFrames?.length, 4);
  assert.deepEqual(
    supra.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC02250_f30935b0.jpg',
      '/assets/aistudio/DSC01158_7ce5c136.jpg',
      '/assets/aistudio/DSC00808_c0dbbf82.jpg',
      '/assets/aistudio/DSC01867_24357b46.jpg',
    ],
  );

  assert.ok(supra.galleryFrames?.every((frame) => Boolean(frame.alt && frame.alt.length > 5)));
});

test('Cityscapes channel replaces AI lead with snow mountain glacier lake and surfaces all three new photos alongside Justin Zhang’s five dispatches', () => {
  const cityLayout = getChannelLayout(ARTICLES, 'cityscapes');
  assert.equal(cityLayout.lead?.id, 'city-lead');
  assert.equal(cityLayout.lead?.imageUrl, '/assets/aistudio/IMG_9456_cc212450.JPG');
  assert.equal(cityLayout.lead?.preserveAspectRatio, true);
  assert.equal(
    ARTICLES.some(
      (a) =>
        a.channel === 'cityscapes' &&
        a.imageUrl.includes('thumb_vancouver_skyline_dusk_1795583524187'),
    ),
    false,
    'AI skyline lead image must be removed from Cityscapes',
  );
  assert.equal(cityLayout.compact.length, 9);

  assert.deepEqual(
    cityLayout.compact.map((s) => s.id),
    [
      'city-beijing-workers-stadium',
      'city-changsha-orange-isle',
      'city-alpine-mist-ridge',
      'city-lions-gate-aerial',
      'city-stanley-park-may-2025',
      'city-justin-shanghai-bund',
      'city-justin-woodland-cascade',
      'city-justin-vancouver-aerial',
      'city-justin-seattle-rainier',
    ],
  );
  assert.deepEqual(
    cityLayout.compact.map((s) => s.imageUrl),
    [
      '/assets/aistudio/_____20261126213013_657_169_9b3d2506.jpg',
      '/assets/aistudio/1040g2sg31m7e4upq58e05olbbbhmt7ri6fmnt90_nd_dft_wgth_jpg_3_a13f367e.jpeg',
      '/assets/aistudio/IMG_9457_a2b936c5.JPG',
      '/assets/aistudio/IMG_9129_93561283.JPG',
      '/assets/aistudio/city-stanley-park-sunset-cruise.jpg',
      '/assets/aistudio/IMG_1184_334581a6.JPG',
      '/assets/aistudio/IMG_0313_2213d903.JPG',
      '/assets/aistudio/IMG_7535_1__9a2d0dcf.JPG',
      '/assets/aistudio/IMG_7536_d58ae1d8.jpg',
    ],
  );
  for (const story of cityLayout.compact) {
    assert.equal(story.preserveAspectRatio, true);
  }
  const justinStories = cityLayout.compact.slice(5);
  for (const story of justinStories) {
    assert.equal(story.author, 'Justin Zhang');
    assert.match(story.photoCredit, /Justin Zhang/);
  }
});

test('Front Page Pro Sports surfaces August 14 and August 13 Vancouver Canadians dispatches with swapped Aug 13 cover & frame order', () => {
  const proLayout = getChannelLayout(ARTICLES, 'pro-sports');
  const frontPageCompactIds = proLayout.compact.map((item) => item.id);

  assert.equal(frontPageCompactIds[5], 'pro-vancouver-canadians-aug14');
  assert.equal(frontPageCompactIds[6], 'pro-vancouver-canadians-tricity');
  assert.equal(proLayout.lead?.id, 'pro-vancouver-canadians-g2');
  assert.ok(proLayout.compact.some((item) => item.id === 'pro-vancouver-fc-finale'));

  const aug14 = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-aug14');
  assert.ok(aug14);
  assert.equal(aug14.author, 'Aaron Peng');
  assert.equal(aug14.footerByline, 'by Aaron Peng');
  assert.equal(aug14.preserveAspectRatio, true);
  assert.equal(aug14.imageUrl, '/assets/aistudio/DSC01478_77480305.jpg');
  assert.equal(aug14.galleryFrames?.length, 5);
  assert.deepEqual(
    aug14.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC01478_77480305.jpg',
      '/assets/aistudio/DSC00803_2956c1ec.jpg',
      '/assets/aistudio/DSC00760_238dcab2.JPG',
      '/assets/aistudio/DSC09843_1d109781.jpg',
      '/assets/aistudio/DSC02572_9d5c5ea5.jpg',
    ],
  );

  const tricity = ARTICLES.find((a) => a.id === 'pro-vancouver-canadians-tricity');
  assert.ok(tricity);
  assert.equal(tricity.preserveAspectRatio, true);
  assert.equal(tricity.imageUrl, '/assets/aistudio/DSC08825_0d7840c3.JPG');
  assert.equal(tricity.galleryFrames?.length, 4);
  assert.equal(tricity.galleryFrames?.[3]?.orientation, 'portrait');
});

test('Pro Sports surfaces Vancouver Whitecaps FC Round One playoff march four-frame dispatch with upright portrait frame', () => {
  const proLayout = getChannelLayout(ARTICLES, 'pro-sports');
  const visibleIds = [proLayout.lead?.id, ...proLayout.compact.map((item) => item.id)];

  assert.ok(visibleIds.includes('pro-whitecaps-playoff-march'));
  assert.equal(proLayout.lead?.id, 'pro-vancouver-canadians-g2');
  assert.ok(visibleIds.includes('pro-vancouver-fc-finale'));

  const whitecaps = ARTICLES.find((a) => a.id === 'pro-whitecaps-playoff-march');
  assert.ok(whitecaps);
  assert.equal(whitecaps.preserveAspectRatio, true);
  assert.equal(whitecaps.imageUrl, '/assets/aistudio/FC_March_upload00055_75b427d4.jpg');
  assert.equal(whitecaps.galleryFrames?.length, 4);
  assert.deepEqual(
    whitecaps.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/FC_March_upload00055_75b427d4.jpg',
      '/assets/aistudio/FC_March_upload00052_9c4fe50e.jpg',
      '/assets/aistudio/FC_March_upload00033_70123082.jpg',
      '/assets/aistudio/FC_March_upload00038_0b7c3a60.jpg',
    ],
  );
  assert.equal(whitecaps.galleryFrames?.[3]?.orientation, 'portrait');
  assert.match(whitecaps.body.join(' '), /Southsiders/);
  assert.match(whitecaps.body.join(' '), /Rain City Brigade/);
  assert.match(whitecaps.body.join(' '), /The Sisters/);
  assert.match(whitecaps.body.join(' '), /Dublin Calling/);

  assert.ok(whitecaps.coverageScope, 'Whitecaps march must state outside-stadium supporter culture scope');

  assert.ok(visibleIds.includes('pro-whitecaps-march-amber-hao'));
  const amberMarch = ARTICLES.find((a) => a.id === 'pro-whitecaps-march-amber-hao');
  assert.ok(amberMarch);
  assert.equal(amberMarch.author, 'Amber Hao');
  assert.equal(amberMarch.footerByline, 'by Amber Hao');
  assert.equal(amberMarch.preserveAspectRatio, true);
  assert.equal(
    amberMarch.imageUrl,
    '/assets/aistudio/b99aa1_78a262e40ef042a5bc93389108b43265_mv2_18567cf0.jpeg',
  );
  assert.equal(amberMarch.galleryFrames?.length, 5);
  assert.deepEqual(
    amberMarch.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/b99aa1_78a262e40ef042a5bc93389108b43265_mv2_18567cf0.jpeg',
      '/assets/aistudio/b99aa1_6cd4df8b1b0141fdb978ab3500b84411_mv2_c5460add.jpeg',
      '/assets/aistudio/b99aa1_e44eba793e554f5c946680029590df6f_mv2_ffc54d65.jpeg',
      '/assets/aistudio/b99aa1_2d1ac64d8f2149719284d10c45f7b6aa_mv2_ff731f0f.jpeg',
      '/assets/aistudio/b99aa1_9c0e3647fc6d4769aca9fe1f3caab250_mv2_f98c9377.jpeg',
    ],
  );
  assert.deepEqual(
    amberMarch.galleryFrames?.map((f) => f.orientation),
    ['landscape', 'landscape', 'landscape', 'portrait', 'landscape'],
  );
  assert.ok(amberMarch.coverageScope, 'Whitecaps march must state outside-stadium supporter culture scope');
});

test('Vancouver Rise FC remains front-page Hero AND appears inside Pro Sports while BC Lions vs. Ottawa REDBLACKS sits as the second large lead directly below Vancouver Canadians', () => {
  const hero = ARTICLES.find((a) => a.placement === 'hero');
  assert.ok(hero);
  assert.equal(hero.id, 'hero-stanford-sideline');
  assert.equal(hero.channel, 'pro-sports');

  const proLayout = getChannelLayout(ARTICLES, 'pro-sports');
  assert.equal(proLayout.lead?.id, 'pro-vancouver-canadians-g2');
  assert.equal(proLayout.secondaryLead?.id, 'pro-bc-lions-redblacks');

  const bcLions = proLayout.secondaryLead;
  assert.ok(bcLions);
  assert.equal(bcLions.preserveAspectRatio, true);
  assert.equal(bcLions.imageUrl, '/assets/aistudio/DSC04376_16e18dce.jpg');
  assert.equal(bcLions.galleryFrames?.length, 7);
  assert.deepEqual(
    bcLions.galleryFrames?.map((f) => f.imageUrl),
    [
      '/assets/aistudio/DSC04376_16e18dce.jpg',
      '/assets/aistudio/DSC03869_88c3770c.jpg',
      '/assets/aistudio/DSC04002_d0883b54.jpg',
      '/assets/aistudio/DSC08337_d2e48335.jpg',
      '/assets/aistudio/DSC04720_8a1604d3.jpg',
      '/assets/aistudio/DSC04230_f813fc7b.jpg',
      '/assets/aistudio/DSC00739_55813899.jpg',
    ],
  );
  assert.equal(bcLions.galleryFrames?.[6]?.orientation, 'portrait');

  const additionalIds = getAdditionalChannelArticles(ARTICLES, 'pro-sports', proLayout).map(
    (item) => item.id,
  );
  assert.ok(
    additionalIds.includes('hero-stanford-sideline'),
    'Vancouver Rise FC front-page hero dispatch must appear inside All Sports archive',
  );

  assert.equal(bcLions.venue, 'BC Place, Vancouver');
});

test('Latest News sidebar is strictly chronological descending, deduplicated, and excludes hero story', () => {
  const latest = getLatestNewsStories(ARTICLES, ['hero-stanford-sideline'], 4);
  assert.equal(latest.length, 4);
  assert.equal(
    latest.some((item) => item.id === 'hero-stanford-sideline'),
    false,
    'Latest News sidebar must not duplicate the lead hero story',
  );
  const uniqueIds = new Set(latest.map((item) => item.id));
  assert.equal(uniqueIds.size, 4);

  for (let i = 1; i < latest.length; i += 1) {
    const prevDate = latest[i - 1].publishedAt ?? latest[i - 1].eventDate ?? '';
    const currDate = latest[i].publishedAt ?? latest[i].eventDate ?? '';
    assert.ok(prevDate >= currDate, `Expected chronological order: ${prevDate} >= ${currDate}`);
  }

  const allChrono = getAllChronologicalArticles(ARTICLES);
  assert.equal(allChrono.length, ARTICLES.length);
  assert.equal(formatVancouverDate('2026-11-12', 'en'), 'Nov 12, 2026');
});

test('Breaking news expires automatically and Callum Irving tribute is archived as Photo Tribute (non-breaking)', () => {
  const dec19 = Date.parse('2026-12-19T12:00:00-08:00');
  assert.equal(getBreakingArticle(ARTICLES, dec19), null);

  const irving = ARTICLES.find((a) => a.id === 'pro-vfc-callum-irving-retirement')!;
  assert.equal(irving.isBreaking, false);
  assert.match(irving.seriesLabel ?? '', /Photo Tribute/);
  assert.equal(irving.eventDate, '2026-11-12');
  assert.equal(irving.imageUrl, '/assets/aistudio/_____20261126213857_659_169_2bc6e5e2.jpg');
  assert.equal(irving.galleryFrames?.length, 3);
  assert.ok(irving.tribute);
  assert.equal(irving.tribute.honoree, 'Callum Irving');
  assert.equal(irving.tribute.stats.length, 4);

  // Verify expiry mechanism works for active vs expired timestamps
  const synthetic = [
    { ...irving, isBreaking: true, breakingUntil: '2026-12-20T00:00:00-08:00' },
  ];
  assert.equal(getBreakingArticle(synthetic, dec19)?.id, irving.id);
  assert.equal(getBreakingArticle(synthetic, Date.parse('2026-12-21T00:00:00-08:00')), null);
});

test('Editorial corrections: Vancouver FC 3-3 credits Ariel Almagro with accurate stoppage-time draw copy and BC Lions #54 Peirson is not labeled defender', () => {
  const vfc = ARTICLES.find((a) => a.id === 'pro-vfc-inter-toronto-3-3')!;
  const combinedEn = [vfc.headline, vfc.deck, ...vfc.body, vfc.pullQuote?.text ?? ''].join(' ');
  assert.match(combinedEn, /Ariel Almagro/);
  assert.equal(/Jorge Almagro/i.test(combinedEn), false, 'Jorge Almagro must be corrected to Ariel Almagro');
  assert.equal(/\bwinner\b/i.test(vfc.headline), false, 'Headline must not call a 3-3 draw a winner');
  assert.equal(vfc.correction?.date, '2026-12-19');
  assert.ok(vfc.sources && vfc.sources.length >= 1);

  const lions = ARTICLES.find((a) => a.id === 'pro-bc-lions-redblacks')!;
  const lionsText = lions.body.join(' ');
  assert.equal(
    /defenders\s+#54\s+Peirson/i.test(lionsText),
    false,
    '#54 Andrew Peirson (OL) must not be described as a defender',
  );
  assert.equal(lions.galleryFrames?.length, 7);
  assert.ok(lions.galleryFrames?.every((f) => Boolean(f.alt && f.alt.trim().length > 10)));
});

test('Unified bilingual search returns consistent EN+ZH results and finds STORMFRAME posters', () => {
  const articlesZh = localizeArticles(ARTICLES, 'zh');
  const postersZh = localizePosters(POSTER_EDITIONS, 'zh');

  const whitecapsEn = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'Whitecaps',
  });
  const whitecapsZhQueryInEn = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: '白浪',
  });
  const whitecapsEnQueryInZh = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'zh', {
    query: 'Whitecaps',
  });

  assert.equal(whitecapsEn.articles.length, 2);
  assert.equal(whitecapsZhQueryInEn.articles.length, 2);
  assert.equal(whitecapsEnQueryInZh.articles.length, 2);

  const southsidersEn = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'Southsiders',
  });
  const southsidersZh = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'zh', {
    query: 'Vancouver Southsiders',
  });
  assert.equal(southsidersEn.articles.length, 2);
  assert.equal(southsidersZh.articles.length, 2);
  assert.deepEqual(
    southsidersEn.articles.map((a) => a.id).sort(),
    ['pro-whitecaps-march-amber-hao', 'pro-whitecaps-playoff-march'],
  );

  const stormframe = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'STORMFRAME',
  });
  assert.equal(stormframe.posters.length, 6);

  const vssaaSearch = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'VSSAA',
  });
  assert.equal(vssaaSearch.articles.length, 27);

  const mageeSearch = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'Magee',
  });
  assert.ok(mageeSearch.articles.some((a) => a.id === 'campus-pg-magee-soccer'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-pg-magee-girls-soccer'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-pg-2025-jr-boys-volleyball-magee'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-magee-angel-un-swimming'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-magee-churchill-girls-hockey-media-day'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-magee-sr-girls-volleyball-media-day'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-magee-2026-sr-boys-volleyball-kitsilano'));
  assert.ok(mageeSearch.articles.some((a) => a.id === 'vssaa-magee-2026-sr-boys-basketball-david-thompson'));

  const pgSearch = searchNewsroom(ARTICLES, articlesZh, POSTER_EDITIONS, postersZh, 'en', {
    query: 'PG',
  });
  assert.ok(pgSearch.articles.length >= 9);

  const gongti = ARTICLES.find((a) => a.id === 'city-beijing-workers-stadium')!;
  assert.equal(gongti.essaySubCategory, 'urban');
});

test('Callum Irving tribute accurately states 120 appearances over four seasons without relative-time phrasing and cites official CPL announcement', () => {
  const irvingEn = ARTICLES.find((a) => a.id === 'pro-vfc-callum-irving-retirement')!;
  const irvingZh = localizeArticles(ARTICLES, 'zh').find(
    (a) => a.id === 'pro-vfc-callum-irving-retirement',
  )!;

  const combinedEn = [irvingEn.headline, irvingEn.deck, ...irvingEn.body, irvingEn.pullQuote?.text ?? ''].join(' ');
  const combinedZh = [irvingZh.headline, irvingZh.deck, ...irvingZh.body, irvingZh.pullQuote?.text ?? ''].join(' ');

  assert.match(combinedEn, /120 appearances over four seasons/i);
  assert.equal(/a few weeks ago/i.test(combinedEn), false, 'Must not keep stale relative timing "A few weeks ago"');
  assert.equal(/前几周|几周前/.test(combinedZh), false, 'Chinese copy must not keep stale relative timing "前几周/几周前"');
  assert.match(combinedZh, /四个赛季/);
  assert.match(combinedZh, /120/);
  assert.ok(
    irvingEn.sources?.some((s) => s.url.includes('cplsoccer.com/vancouverfc/news/vancouver-fc-captain-callum-irving')),
    'Expected official CPL retirement announcement source URL',
  );
});

test('October 29 University Hill volleyball dispatches carry bilingual editorial verification notes', () => {
  const zhArticles = localizeArticles(ARTICLES, 'zh');
  for (const id of ['campus-pg-sr-vb-senior-night', 'campus-pg-uhill-volleyball']) {
    const en = ARTICLES.find((a) => a.id === id)!;
    const zh = zhArticles.find((a) => a.id === id)!;
    assert.ok(en.editorialNote && en.editorialNote.includes('October 29'), `Expected EN editorialNote for ${id}`);
    assert.ok(zh.editorialNote && zh.editorialNote.includes('10 月 29 日'), `Expected ZH editorialNote for ${id}`);
  }
});

test('Selected Coverage metadata uses single-source grouping separating matchday photography from supporter culture', () => {
  const matchday = ARTICLES.filter(
    (a) => a.isSelectedCoverage && a.selectedCoverageGroup === 'matchday',
  );
  const supporter = ARTICLES.filter(
    (a) => a.isSelectedCoverage && a.selectedCoverageGroup === 'supporter-culture',
  );

  assert.equal(matchday.length, 9);
  assert.equal(supporter.length, 2);
  assert.deepEqual(
    supporter.map((a) => a.id).sort(),
    ['pro-whitecaps-march-amber-hao', 'pro-whitecaps-playoff-march'],
  );
  for (const item of supporter) {
    assert.ok(item.coverageScope, `Supporter culture dispatch ${item.id} must state outside-stadium scope`);
  }
});

test('buildArticleShareUrl preserves Chinese locale prefix and frame query parameter', () => {
  const sample = ARTICLES.find((a) => a.id === 'hero-stanford-sideline')!;
  const zhUrl = buildArticleShareUrl('https://pgpavisualnewsroom.netlify.app', sample, 3, 'zh');
  assert.equal(
    zhUrl,
    `https://pgpavisualnewsroom.netlify.app/zh/sports/${sample.slug}?frame=3`,
  );
  const zhPayload = buildArticleSharePayload(sample, 'https://pgpavisualnewsroom.netlify.app', 2, 'zh');
  assert.equal(
    zhPayload.url,
    `https://pgpavisualnewsroom.netlify.app/zh/sports/${sample.slug}?frame=2`,
  );
  assert.match(zhPayload.title, /PGPA 视觉新闻社/);
});





