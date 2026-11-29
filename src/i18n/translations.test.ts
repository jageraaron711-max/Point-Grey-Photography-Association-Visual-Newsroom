import test from 'node:test';
import assert from 'node:assert/strict';
import type { GalleryFrame } from '../types/editorial';
import { ARTICLES, CAMPUS_SUB_SECTIONS, NAV_SECTIONS, SPORTS_SUB_SECTIONS } from '../data/articles';
import {
  POSTER_EDITIONS,
  THOUGHTS_OF_THE_DAY,
  WEEKLY_MATCH_REPORTS,
} from '../data/curatedArchive';
import {
  buildArticleSpeechSegments,
  estimateListeningMinutes,
} from '../utils/editorialLogic';
import {
  getNextLocale,
  localizeArticle,
  localizeArticles,
  localizeCampusSubSections,
  localizeNavSections,
  localizePosterMeta,
  localizePosters,
  localizeSportsSubSections,
  localizeThoughts,
  localizeValidationError,
  localizeWeeklyReports,
  UI_STRINGS,
} from './translations';

test('getNextLocale toggles cleanly between en and zh', () => {
  assert.equal(getNextLocale('en'), 'zh');
  assert.equal(getNextLocale('zh'), 'en');
});

test('Whitecaps playoff march story credits Jerry Wang in both English and Chinese', () => {
  const englishStory = ARTICLES.find((a) => a.id === 'pro-whitecaps-playoff-march');
  assert.ok(englishStory, 'pro-whitecaps-playoff-march must exist');
  assert.equal(englishStory.author, 'Jerry Wang');
  assert.match(englishStory.photoCredit, /Jerry Wang/);
  assert.equal(englishStory.footerByline, 'by Jerry Wang');
  assert.ok(englishStory.pullQuote);
  assert.match(englishStory.pullQuote.attribution, /Jerry Wang/);
  assert.equal(englishStory.galleryFrames?.length, 4);
  for (const frame of englishStory.galleryFrames ?? []) {
    assert.equal(frame.photographer, 'Jerry Wang');
  }

  const zhStory = localizeArticle(englishStory, 'zh');
  assert.equal(zhStory.author, 'Jerry Wang');
  assert.match(zhStory.photoCredit, /Jerry Wang/);
  assert.equal(zhStory.footerByline, '摄影与报道：Jerry Wang');
  assert.equal(zhStory.galleryFrames?.length, 4);
  for (const frame of zhStory.galleryFrames ?? []) {
    assert.equal(frame.photographer, 'Jerry Wang');
  }

  const zhWeekly = localizeWeeklyReports(WEEKLY_MATCH_REPORTS, 'zh');
  const marchReport = zhWeekly.find((r) => r.id === 'wk-whitecaps-march');
  assert.ok(marchReport);
  assert.match(marchReport.summary, /Jerry Wang/);
});

test('all articles have complete Simplified Chinese translations preserving media metadata', () => {
  const zhArticles = localizeArticles(ARTICLES, 'zh');
  assert.equal(zhArticles.length, ARTICLES.length);

  for (let i = 0; i < ARTICLES.length; i += 1) {
    const en = ARTICLES[i];
    const zh = zhArticles[i];

    assert.equal(zh.id, en.id);
    assert.equal(zh.imageUrl, en.imageUrl);
    assert.equal(zh.preserveAspectRatio, en.preserveAspectRatio);
    assert.equal(zh.galleryFrames?.length, en.galleryFrames?.length);

    assert.notEqual(zh.headline, en.headline, `headline must be localized for ${en.id}`);
    assert.notEqual(zh.deck, en.deck, `deck must be localized for ${en.id}`);
    assert.ok(zh.body.length > 0, `body must be non-empty for ${en.id}`);
    assert.ok(zh.topics.length > 0, `topics must be non-empty for ${en.id}`);

    if (en.galleryFrames && zh.galleryFrames) {
      for (let f = 0; f < en.galleryFrames.length; f += 1) {
        const enFrame: GalleryFrame = en.galleryFrames[f];
        const zhFrame: GalleryFrame = zh.galleryFrames[f];
        assert.equal(zhFrame.imageUrl, enFrame.imageUrl);
        assert.equal(zhFrame.orientation, enFrame.orientation);
        assert.notEqual(
          zhFrame.caption,
          enFrame.caption,
          `gallery frame ${enFrame.id} caption must be localized`,
        );
      }
    }
  }
});

test('all navigation, ticker, posters, and thoughts localize to Chinese without missing entries', () => {
  const zhNav = localizeNavSections(NAV_SECTIONS, 'zh');
  assert.equal(zhNav.length, NAV_SECTIONS.length);
  for (let i = 0; i < NAV_SECTIONS.length; i += 1) {
    assert.notEqual(zhNav[i].label, NAV_SECTIONS[i].label);
    assert.notEqual(zhNav[i].deskNote, NAV_SECTIONS[i].deskNote);
  }

  const zhSportsSubs = localizeSportsSubSections(SPORTS_SUB_SECTIONS, 'zh');
  assert.equal(zhSportsSubs.length, SPORTS_SUB_SECTIONS.length);
  for (let i = 0; i < SPORTS_SUB_SECTIONS.length; i += 1) {
    assert.notEqual(zhSportsSubs[i].label, SPORTS_SUB_SECTIONS[i].label);
  }

  const zhCampusSubs = localizeCampusSubSections(CAMPUS_SUB_SECTIONS, 'zh');
  assert.equal(zhCampusSubs.length, CAMPUS_SUB_SECTIONS.length);
  assert.deepEqual(
    zhCampusSubs.map((s) => s.label),
    ['校园体育', '校园活动'],
  );

  const zhWeekly = localizeWeeklyReports(WEEKLY_MATCH_REPORTS, 'zh');
  assert.equal(zhWeekly.length, WEEKLY_MATCH_REPORTS.length);
  for (let i = 0; i < WEEKLY_MATCH_REPORTS.length; i += 1) {
    assert.notEqual(zhWeekly[i].summary, WEEKLY_MATCH_REPORTS[i].summary);
  }

  const zhPosters = localizePosters(POSTER_EDITIONS, 'zh');
  assert.equal(zhPosters.length, POSTER_EDITIONS.length);
  for (let i = 0; i < POSTER_EDITIONS.length; i += 1) {
    assert.equal(zhPosters[i].imageUrl, POSTER_EDITIONS[i].imageUrl);
    assert.equal(zhPosters[i].designer, POSTER_EDITIONS[i].designer);
    assert.equal(zhPosters[i].photographer, POSTER_EDITIONS[i].photographer);
    assert.notEqual(zhPosters[i].title, POSTER_EDITIONS[i].title);
  }

  const zhMeta = localizePosterMeta('zh');
  assert.match(zhMeta.kicker, /影视飓风/);

  const zhThoughts = localizeThoughts(THOUGHTS_OF_THE_DAY, 'zh');
  assert.equal(zhThoughts.length, THOUGHTS_OF_THE_DAY.length);
  for (let i = 0; i < THOUGHTS_OF_THE_DAY.length; i += 1) {
    assert.notEqual(zhThoughts[i].quote, THOUGHTS_OF_THE_DAY[i].quote);
  }

  assert.equal(UI_STRINGS.en.languageSwitchLabel, '中文');
  assert.equal(UI_STRINGS.zh.languageSwitchLabel, 'EN');
  assert.match(localizeValidationError('Please enter an email address.', 'zh'), /电子邮箱/);
});

test('speech segments and listening duration support Simplified Chinese articles', () => {
  const enStory = ARTICLES.find((a) => a.id === 'pro-whitecaps-playoff-march')!;
  const zhStory = localizeArticle(enStory, 'zh');

  const segments = buildArticleSpeechSegments(zhStory, 'zh');
  assert.equal(segments[0].label, '标题');
  assert.equal(segments[1].label, '导语');
  assert.match(segments[2].label, /^第 1 \/ \d+ 段$/);

  const minutes = estimateListeningMinutes(segments);
  assert.ok(minutes >= 1);
});

test('Callum Irving breaking retirement tribute localizes completely to Simplified Chinese', () => {
  const enStory = ARTICLES.find((a) => a.id === 'pro-vfc-callum-irving-retirement');
  assert.ok(enStory, 'pro-vfc-callum-irving-retirement must exist');
  assert.equal(enStory.isBreaking, true);
  assert.ok(enStory.tribute);

  const zhStory = localizeArticle(enStory, 'zh');
  assert.equal(zhStory.isBreaking, true);
  assert.match(zhStory.headline, /Callum Irving/);
  assert.match(zhStory.headline, /退役|致敬/);
  assert.ok(zhStory.tribute);
  assert.notEqual(zhStory.tribute.kicker, enStory.tribute.kicker);
  assert.notEqual(zhStory.tribute.signoff, enStory.tribute.signoff);
  assert.equal(zhStory.tribute.stats.length, enStory.tribute.stats.length);
  assert.equal(UI_STRINGS.en.breakingLabel, 'BREAKING');
  assert.match(UI_STRINGS.zh.breakingLabel, /BREAKING/);
});

test('Beijing Workers Stadium and Vancouver FC 3-3 stoppage-time thriller localize cleanly to Simplified Chinese', () => {
  const gongtiEn = ARTICLES.find((a) => a.id === 'city-beijing-workers-stadium')!;
  const gongtiZh = localizeArticle(gongtiEn, 'zh');
  assert.match(gongtiZh.headline, /北京工人体育场/);
  assert.match(gongtiZh.headline, /伟大的工人阶级/);

  const vfc33En = ARTICLES.find((a) => a.id === 'pro-vfc-inter-toronto-3-3')!;
  const vfc33Zh = localizeArticle(vfc33En, 'zh');
  assert.match(vfc33Zh.headline, /追平/);
  assert.match(vfc33Zh.headline, /绝杀/);
  assert.match(vfc33Zh.headline, /反绝杀/);
  assert.equal(vfc33Zh.galleryFrames?.length, 6);

  const pgSoccerEn = ARTICLES.find((a) => a.id === 'campus-pg-templeton-soccer')!;
  const pgSoccerZh = localizeArticle(pgSoccerEn, 'zh');
  assert.match(pgSoccerZh.headline, /侧勾/);
  assert.match(pgSoccerZh.headline, /世界波/);
  assert.match(pgSoccerZh.headline, /逆转/);
  assert.match(pgSoccerZh.headline, /3–4/);
  assert.match(pgSoccerZh.deck, /Lukia Edmiidz/);
  assert.equal(pgSoccerZh.galleryFrames?.length, 4);
  const pgMageeEn = ARTICLES.find((a) => a.id === 'campus-pg-magee-soccer')!;
  const pgMageeZh = localizeArticle(pgMageeEn, 'zh');
  assert.match(pgMageeZh.headline, /Magee/);
  assert.match(pgMageeZh.headline, /10 月 15 日/);
  assert.equal(pgMageeZh.galleryFrames?.length, 4);

  const pgVbEn = ARTICLES.find((a) => a.id === 'campus-pg-uhill-volleyball')!;
  const pgVbZh = localizeArticle(pgVbEn, 'zh');
  assert.match(pgVbZh.headline, /University Hill/);
  assert.match(pgVbZh.headline, /Bela Hartmann/);
  assert.equal(pgVbZh.galleryFrames?.length, 5);

  const pgPwEn = ARTICLES.find((a) => a.id === 'campus-pg-pw-soccer')!;
  const pgPwZh = localizeArticle(pgPwEn, 'zh');
  assert.match(pgPwZh.headline, /Prince of Wales/);
  assert.match(pgPwZh.headline, /0–0/);
  assert.equal(pgPwZh.galleryFrames?.length, 4);

  const pgJrVbEn = ARTICLES.find((a) => a.id === 'campus-pg-churchill-jr-volleyball')!;
  const pgJrVbZh = localizeArticle(pgJrVbEn, 'zh');
  assert.match(pgJrVbZh.headline, /Winston Churchill/);
  assert.match(pgJrVbZh.headline, /Junior/);
  assert.match(pgJrVbZh.headline, /Lyna Hu/);
  assert.equal(pgJrVbZh.galleryFrames?.length, 4);

  const pgFhEn = ARTICLES.find((a) => a.id === 'campus-pg-vantech-field-hockey')!;
  const pgFhZh = localizeArticle(pgFhEn, 'zh');
  assert.match(pgFhZh.headline, /Vancouver Technical/);
  assert.match(pgFhZh.headline, /1–0/);
  assert.match(pgFhZh.headline, /Lyna Hu/);
  assert.equal(pgFhZh.galleryFrames?.length, 4);

  const pgPieEn = ARTICLES.find((a) => a.id === 'campus-pg-stuco-pumpkin-pie')!;
  const pgPieZh = localizeArticle(pgPieEn, 'zh');
  assert.match(pgPieZh.headline, /吃南瓜派/);
  assert.match(pgPieZh.headline, /StuCo/);
  assert.equal(pgPieZh.galleryFrames?.length, 4);

  const pgFiestaEn = ARTICLES.find((a) => a.id === 'campus-pg-stuco-fall-fiesta')!;
  const pgFiestaZh = localizeArticle(pgFiestaEn, 'zh');
  assert.match(pgFiestaZh.headline, /Fall Fiesta/);
  assert.equal(pgFiestaZh.galleryFrames?.length, 5);

  const pgSeniorNightEn = ARTICLES.find((a) => a.id === 'campus-pg-sr-vb-senior-night')!;
  const pgSeniorNightZh = localizeArticle(pgSeniorNightEn, 'zh');
  assert.match(pgSeniorNightZh.headline, /Senior Night/);
  assert.match(pgSeniorNightZh.headline, /University Hill/);
  assert.match(pgSeniorNightZh.headline, /Lyna Hu/);
  assert.equal(pgSeniorNightZh.galleryFrames?.length, 4);

  const pgKitsEn = ARTICLES.find((a) => a.id === 'campus-pg-sr-vb-kitsilano')!;
  const pgKitsZh = localizeArticle(pgKitsEn, 'zh');
  assert.match(pgKitsZh.headline, /Kitsilano/);
  assert.match(pgKitsZh.headline, /10 月 27 日/);
  assert.equal(pgKitsZh.galleryFrames?.length, 3);

  const pgChurchillSrEn = ARTICLES.find((a) => a.id === 'campus-pg-sr-vb-churchill')!;
  const pgChurchillSrZh = localizeArticle(pgChurchillSrEn, 'zh');
  assert.match(pgChurchillSrZh.headline, /Winston Churchill/);
  assert.match(pgChurchillSrZh.headline, /10 月 20 日/);
  assert.equal(pgChurchillSrZh.galleryFrames?.length, 3);
});

test('all articles except Jerry Wang, Amber Hao, Justin Zhang, Bruce Guo, Bela Hartmann, and Lyna Hu are credited to Aaron Peng in English and Chinese', () => {
  const jerryIds = new Set(['pro-whitecaps-playoff-march']);
  const amberIds = new Set(['pro-whitecaps-march-amber-hao']);
  const bruceIds = new Set(['campus-cs-club-2026-27']);
  const belaIds = new Set(['campus-pg-magee-soccer', 'campus-pg-uhill-volleyball']);
  const lynaIds = new Set([
    'campus-pg-sr-vb-senior-night',
    'campus-pg-sr-vb-kitsilano',
    'campus-pg-sr-vb-churchill',
    'campus-pg-vantech-field-hockey',
    'campus-pg-stuco-pumpkin-pie',
    'campus-pg-stuco-fall-fiesta',
    'campus-pg-pw-soccer',
    'campus-pg-churchill-jr-volleyball',
  ]);
  const justinIds = new Set([
    'city-justin-shanghai-bund',
    'city-justin-woodland-cascade',
    'city-justin-vancouver-aerial',
    'city-justin-seattle-rainier',
    'city-justin-burrard-inlet',
  ]);

  let aaronCount = 0;
  for (const en of ARTICLES) {
    const zh = localizeArticle(en, 'zh');
    const expected = jerryIds.has(en.id)
      ? 'Jerry Wang'
      : amberIds.has(en.id)
        ? 'Amber Hao'
        : bruceIds.has(en.id)
          ? 'Bruce Guo'
          : belaIds.has(en.id)
            ? 'Bela Hartmann'
            : lynaIds.has(en.id)
              ? 'Lyna Hu'
              : justinIds.has(en.id)
                ? 'Justin Zhang'
                : 'Aaron Peng';

    if (expected === 'Aaron Peng') aaronCount += 1;

    assert.equal(en.author, expected, `EN author mismatch for ${en.id}`);
    assert.equal(zh.author, expected, `ZH author mismatch for ${en.id}`);
    assert.ok(en.photoCredit.includes(expected), `EN photoCredit mismatch for ${en.id}`);
    assert.ok(zh.photoCredit.includes(expected), `ZH photoCredit mismatch for ${en.id}`);
    assert.equal(en.footerByline, `by ${expected}`, `EN footerByline mismatch for ${en.id}`);
    assert.equal(zh.footerByline, `摄影与报道：${expected}`, `ZH footerByline mismatch for ${en.id}`);

    for (const frame of en.galleryFrames ?? []) {
      assert.equal(frame.photographer, expected, `EN gallery photographer mismatch for ${en.id}/${frame.id}`);
    }
    for (const frame of zh.galleryFrames ?? []) {
      assert.equal(frame.photographer, expected, `ZH gallery photographer mismatch for ${en.id}/${frame.id}`);
    }
  }

  assert.equal(
    aaronCount,
    ARTICLES.length -
      jerryIds.size -
      amberIds.size -
      justinIds.size -
      bruceIds.size -
      belaIds.size -
      lynaIds.size,
  );
});

