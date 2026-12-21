import type {
  ArticleContentType,
  ArticleCorrection,
  ArticleSectionId,
  ArticleSource,
} from '../types/editorial';

export interface ArticleEditorialMeta {
  slug: string;
  primarySection: ArticleSectionId;
  teamId?: string;
  ubcSportId?: string;
  supporterGroups?: string[];
  supporterFeatureIds?: string[];
  supporterTopicIds?: string[];
  eventGroupId?: string;
  headlineEn: string;
  headlineZh: string;
  eventDate?: string;
  publishedAt?: string;
  updatedAt?: string;
  venueEn?: string;
  venueZh?: string;
  contentType: ArticleContentType;
  essaySubCategory?: 'urban' | 'nature';
  isSelectedCoverage?: boolean;
  selectedCoverageGroup?: 'matchday' | 'supporter-culture';
  selectedCoverageOrder?: number;
  coverageScopeEn?: string;
  coverageScopeZh?: string;
  editorialNoteEn?: string;
  editorialNoteZh?: string;
  sources?: ArticleSource[];
  correctionEn?: ArticleCorrection;
  correctionZh?: ArticleCorrection;
  relatedArticleIds?: string[];
}

export const ARTICLE_EDITORIAL_META: Record<string, ArticleEditorialMeta> = {
  'hero-stanford-sideline': {
    slug: '2026-11-01-vancouver-rise-montreal-roses',
    primarySection: 'pro-sports',
    teamId: 'vancouver-rise-fc',
    headlineEn: 'Montréal beats Vancouver Rise 3–0 in semifinal opener',
    headlineZh: '蒙特利尔 3–0 客胜温哥华 Rise，拿下 NSL 半决赛首回合',
    eventDate: '2026-11-01',
    venueEn: 'Swangard Stadium, Burnaby',
    venueZh: '本拿比斯旺加德体育场',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 1,
    sources: [
      {
        label: 'Northern Super League — Nov 1 Semifinal Match Page',
        url: 'https://www.nsl.ca/games/2026-11-01-nsl-playoffs',
      },
    ],
    relatedArticleIds: ['pro-vfc-inter-toronto-3-3', 'school-lead'],
  },

  'school-lead': {
    slug: 'ubc-thunderbirds-ufv-cascades-2-0',
    primarySection: 'ubc',
    ubcSportId: 'mens-soccer',
    headlineEn: 'UBC Thunderbirds open Canada West home slate with 2–0 win over UFV',
    headlineZh: 'UBC 雷鸟队 Canada West 主场揭幕战 2–0 击败 UFV',
    venueEn: 'Thunderbird Stadium, UBC',
    venueZh: 'UBC 雷鸟体育场',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 9,
    sources: [
      {
        label: 'UBC Thunderbirds Men’s Soccer',
        url: 'https://gothunderbirds.ca/sports/mens-soccer',
      },
    ],
  },

  'campus-cs-club-2026-27': {
    slug: 'point-grey-computer-science-club-2026-27',
    primarySection: 'campus',
    headlineEn: 'Point Grey Computer Science Club gathers for 2026/27 group portraits',
    headlineZh: 'Point Grey 计算机科学社 2026/27 学年集体合影',
    venueEn: 'Point Grey Secondary Computer Lab, Vancouver',
    venueZh: '温哥华 Point Grey 中学计算机教室',
    contentType: 'campus-event',
    relatedArticleIds: ['campus-pg-stuco-pumpkin-pie', 'campus-pg-stuco-fall-fiesta'],
  },

  'campus-pg-stuco-pumpkin-pie': {
    slug: '2026-10-26-point-grey-stuco-pumpkin-pie-contest',
    primarySection: 'campus',
    headlineEn: 'Point Grey StuCo opens Halloween Week with Pumpkin Pie Eating Contest',
    headlineZh: 'Point Grey 学生会万圣节周吃南瓜派比赛现场四帧',
    eventDate: '2026-10-26',
    venueEn: 'Point Grey Secondary Auditorium, Vancouver',
    venueZh: '温哥华 Point Grey 中学礼堂',
    contentType: 'campus-event',
    relatedArticleIds: ['campus-pg-stuco-fall-fiesta', 'campus-cs-club-2026-27'],
  },

  'campus-pg-stuco-fall-fiesta': {
    slug: '2026-10-29-point-grey-stuco-fall-fiesta',
    primarySection: 'campus',
    headlineEn: 'Point Grey StuCo wraps Halloween Week with Oct 29 Fall Fiesta',
    headlineZh: 'Point Grey 学生会 10 月 29 日秋季嘉年华 Fall Fiesta 五帧',
    eventDate: '2026-10-29',
    venueEn: 'Point Grey Secondary Auditorium, Vancouver',
    venueZh: '温哥华 Point Grey 中学礼堂',
    contentType: 'campus-event',
    relatedArticleIds: ['campus-pg-stuco-pumpkin-pie', 'campus-pg-sr-vb-senior-night'],
  },

  'campus-pg-magee-soccer': {
    slug: '2026-10-15-point-grey-magee-boys-soccer',
    primarySection: 'campus',
    headlineEn: 'Point Grey boys soccer edges Magee 11–10 on penalties after 2–2 draw',
    headlineZh: 'Point Grey 男子足球 2–2（点球 11–10）险胜 Magee',
    eventDate: '2026-10-15',
    venueEn: 'Point Grey Secondary Turf, Vancouver',
    venueZh: '温哥华 Point Grey 中学足球场',
    contentType: 'photo-gallery',
    relatedArticleIds: ['campus-pg-pw-soccer', 'campus-pg-templeton-soccer'],
  },

  'campus-pg-sr-vb-senior-night': {
    slug: '2026-10-29-point-grey-volleyball-university-hill-senior-night',
    primarySection: 'campus',
    headlineEn: 'Point Grey defeats University Hill 2–1 on Oct 29 Senior Night',
    headlineZh: '10 月 29 日 Senior Night：Point Grey 排球主场 2–1 击败 University Hill',
    eventDate: '2026-10-29',
    venueEn: 'Point Grey Secondary Gym, Vancouver',
    venueZh: '温哥华 Point Grey 中学体育馆',
    contentType: 'photo-gallery',
    editorialNoteEn:
      'Editorial verification pending: PGPA published two October 29 Point Grey vs. University Hill (2–1) volleyball galleries with differing team division tags (Senior Boys vs. Girls Volleyball). Both photographer sets remain intact while editors verify the official school schedule and match records.',
    editorialNoteZh:
      '编辑核实中：10 月 29 日 Point Grey 2–1 战胜 University Hill 的两组排球图集目前在队别标注上存在不一致（男排 / 女排）。在核对学校原始赛程与摄影师记录前，保留两位摄影师各自独立图集与署名。',
    relatedArticleIds: ['campus-pg-uhill-volleyball', 'campus-pg-sr-vb-kitsilano'],
  },

  'campus-pg-sr-vb-kitsilano': {
    slug: '2026-10-27-point-grey-volleyball-kitsilano',
    primarySection: 'campus',
    headlineEn: 'Point Grey pushes 3A Kitsilano to three sets in 1–2 home loss',
    headlineZh: '10 月 27 日 Point Grey 排球主场 1–2 不敌 Kitsilano',
    eventDate: '2026-10-27',
    venueEn: 'Point Grey Secondary Gym, Vancouver',
    venueZh: '温哥华 Point Grey 中学体育馆',
    contentType: 'photo-gallery',
    relatedArticleIds: ['campus-pg-sr-vb-senior-night', 'campus-pg-sr-vb-churchill'],
  },

  'campus-pg-sr-vb-churchill': {
    slug: '2026-10-20-point-grey-volleyball-winston-churchill',
    primarySection: 'campus',
    headlineEn: 'Point Grey senior volleyball hosts Winston Churchill in 0–2 home match',
    headlineZh: '10 月 20 日 Point Grey 高年级排球主场 0–2 迎战 Winston Churchill',
    eventDate: '2026-10-20',
    venueEn: 'Point Grey Secondary Gym, Vancouver',
    venueZh: '温哥华 Point Grey 中学体育馆',
    contentType: 'photo-gallery',
    relatedArticleIds: ['campus-pg-churchill-jr-volleyball', 'campus-pg-sr-vb-kitsilano'],
  },

  'campus-pg-vantech-field-hockey': {
    slug: '2026-10-19-point-grey-girls-field-hockey-vantech',
    primarySection: 'campus',
    headlineEn: 'Point Grey girls field hockey shuts out Vancouver Technical 1–0',
    headlineZh: '10 月 19 日 Point Grey 女子曲棍球 1–0 击败 Vancouver Technical',
    eventDate: '2026-10-19',
    venueEn: 'Point Grey Secondary Turf, Vancouver',
    venueZh: '温哥华 Point Grey 中学草坪球场',
    contentType: 'photo-gallery',
    relatedArticleIds: ['campus-pg-field-hockey-bela'],
  },

  'campus-pg-field-hockey-bela': {
    slug: 'point-grey-girls-field-hockey-portraits-double-exposure',
    primarySection: 'campus',
    headlineEn: 'In photos — Point Grey girls field hockey portraits and double exposure',
    headlineZh: '图集：Point Grey 女子曲棍球人物特写与双重曝光创作',
    venueEn: 'Point Grey Secondary Turf, Vancouver',
    venueZh: '温哥华 Point Grey 中学草坪球场',
    contentType: 'creative-composite',
    coverageScopeEn: 'Includes creative double-exposure composite (Frame 4)',
    coverageScopeZh: '含双重曝光视觉合成创作（第 4 帧）',
    relatedArticleIds: ['campus-pg-vantech-field-hockey'],
  },

  'campus-pg-pw-soccer': {
    slug: '2026-10-22-point-grey-prince-of-wales-boys-soccer',
    primarySection: 'campus',
    headlineEn: 'Point Grey boys soccer draws Prince of Wales 0–0, falls 2–4 on pens',
    headlineZh: '10 月 22 日 Point Grey 男子足球 0–0（点球 2–4）惜败 Prince of Wales',
    eventDate: '2026-10-22',
    venueEn: 'Point Grey Secondary Turf, Vancouver',
    venueZh: '温哥华 Point Grey 中学足球场',
    contentType: 'photo-gallery',
    relatedArticleIds: ['campus-pg-magee-soccer', 'campus-pg-templeton-soccer'],
  },

  'campus-pg-churchill-jr-volleyball': {
    slug: '2026-10-20-point-grey-junior-girls-volleyball-churchill',
    primarySection: 'campus',
    headlineEn: 'Point Grey junior girls volleyball meets Winston Churchill at home (0–2)',
    headlineZh: '10 月 20 日 Point Grey 初级女排主场 0–2 迎战 Winston Churchill',
    eventDate: '2026-10-20',
    venueEn: 'Point Grey Secondary Gym, Vancouver',
    venueZh: '温哥华 Point Grey 中学体育馆',
    contentType: 'photo-gallery',
    relatedArticleIds: ['campus-pg-sr-vb-churchill'],
  },

  'campus-pg-uhill-volleyball': {
    slug: '2026-10-29-point-grey-volleyball-university-hill-gallery',
    primarySection: 'campus',
    headlineEn: 'In photos — Point Grey volleyball beats University Hill 2–1 on Oct 29',
    headlineZh: '图集：10 月 29 日 Point Grey 排球主场 2–1 战胜 University Hill（Bela Hartmann）',
    eventDate: '2026-10-29',
    venueEn: 'Point Grey Secondary Gym, Vancouver',
    venueZh: '温哥华 Point Grey 中学体育馆',
    contentType: 'photo-gallery',
    editorialNoteEn:
      'Editorial verification pending: PGPA published two October 29 Point Grey vs. University Hill (2–1) volleyball galleries with differing team division tags (Senior Boys vs. Girls Volleyball). Both photographer sets remain intact while editors verify the official school schedule and match records.',
    editorialNoteZh:
      '编辑核实中：10 月 29 日 Point Grey 2–1 战胜 University Hill 的两组排球图集目前在队别标注上存在不一致（男排 / 女排）。在核对学校原始赛程与摄影师记录前，保留两位摄影师各自独立图集与署名。',
    relatedArticleIds: ['campus-pg-sr-vb-senior-night'],
  },

  'campus-pg-templeton-soccer': {
    slug: '2026-10-01-point-grey-templeton-boys-soccer',
    primarySection: 'campus',
    headlineEn: 'Point Grey falls 3–4 to Templeton after Lukia Edmiidz’s opening volley',
    headlineZh: '10 月 1 日 Point Grey 男子足球 3–4 负于 Templeton，Lukia Edmiidz 侧勾首开纪录',
    eventDate: '2026-10-01',
    venueEn: 'Point Grey Secondary Turf, Vancouver',
    venueZh: '温哥华 Point Grey 中学足球场',
    contentType: 'match-report',
    relatedArticleIds: ['campus-pg-magee-soccer', 'campus-pg-pw-soccer'],
  },

  'pro-vancouver-canadians-g2': {
    slug: '2026-09-09-vancouver-canadians-eugene-game-2',
    primarySection: 'pro-sports',
    teamId: 'vancouver-canadians',
    headlineEn: 'Vancouver Canadians walk off Eugene 5–4 in 10 innings to lead Finals 2–0',
    headlineZh: '温哥华加拿大人队十局 5–4 再见尤金，西北联盟总决赛 2–0 领先',
    eventDate: '2026-09-09',
    venueEn: 'Rogers Field at Nat Bailey Stadium, Vancouver',
    venueZh: '温哥华纳特·贝利体育场（Nat Bailey Stadium）',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 7,
    sources: [
      {
        label: 'MiLB — Vancouver Canadians Official Schedule & Results',
        url: 'https://www.milb.com/vancouver/schedule/2026-09',
      },
    ],
    relatedArticleIds: ['pro-vancouver-canadians-g1', 'pro-vancouver-canadians-aug14'],
  },

  'pro-bc-lions-redblacks': {
    slug: 'bc-lions-ottawa-redblacks-bc-place',
    primarySection: 'pro-sports',
    teamId: 'bc-lions',
    headlineEn: 'In photos — BC Lions vs. Ottawa REDBLACKS at BC Place',
    headlineZh: '图集：温哥华 BC Place 球场 BC Lions 对阵 Ottawa REDBLACKS',
    venueEn: 'BC Place, Vancouver',
    venueZh: '温哥华 BC Place 球场',
    contentType: 'photo-gallery',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 2,
    sources: [
      {
        label: 'BC Lions 2026 Media Guide & Record Book',
        url: 'https://static.cfl.ca/wp-content/uploads/sites/2/2026-Media-Guide-and-Record-Book.pdf',
      },
    ],
  },

  'pro-vfc-callum-irving-retirement': {
    slug: '2026-11-12-callum-irving-vancouver-fc-retirement-tribute',
    primarySection: 'pro-sports',
    teamId: 'vancouver-fc',
    headlineEn: 'Callum Irving retires after 120 appearances as Vancouver FC’s inaugural captain',
    headlineZh: '温哥华 FC 建队队长兼 1 号门将 Callum Irving 宣布退役，留存 120 场出场纪录',
    eventDate: '2026-11-12',
    updatedAt: '2026-12-19',
    venueEn: 'Willoughby Community Park, Langley',
    venueZh: '兰里威洛比社区公园球场',
    contentType: 'photo-tribute',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 4,
    sources: [
      {
        label: 'Canadian Premier League — Callum Irving Retirement Announcement',
        url: 'https://www.cplsoccer.com/vancouverfc/news/vancouver-fc-captain-callum-irving-announces-retirement-from-professional-soccer',
      },
      {
        label: 'Vancouver FC — Official Club News',
        url: 'https://vancouverfc.canpl.ca/',
      },
    ],
    correctionEn: {
      date: '2026-12-19',
      note: 'Editorial update: Clarified that Callum Irving’s 120 appearances span four seasons with Vancouver FC rather than exclusively at Willoughby Community Park (the venue of the photographs), and replaced relative timing language with the November 12, 2026 announcement date.',
    },
    correctionZh: {
      date: '2026-12-19',
      note: '修订说明：明确 Callum Irving 的 120 次出场为效力温哥华 FC 四个赛季的俱乐部总出场数，威洛比社区公园球场为本组照片的拍摄地点；并将文中“前几周”改为确切公告日期 2026 年 11 月 12 日。',
    },
    relatedArticleIds: ['pro-vfc-inter-toronto-3-3', 'pro-vancouver-fc-finale'],
  },

  'pro-vfc-inter-toronto-3-3': {
    slug: '2026-09-23-vancouver-fc-inter-toronto-3-3',
    primarySection: 'pro-sports',
    teamId: 'vancouver-fc',
    headlineEn: 'Inter Toronto equalizes in stoppage time as Vancouver FC draws 3–3',
    headlineZh: '温哥华 FC 补时反超，读秒被追至 3–3',
    eventDate: '2026-09-23',
    updatedAt: '2026-12-19',
    venueEn: 'Willoughby Community Park, Langley',
    venueZh: '兰里威洛比社区公园球场',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 3,
    sources: [
      {
        label: 'Canadian Premier League — Official Match Report & Highlights',
        url: 'https://www.cplsoccer.com/forgefc/news/dramatic-draw-leaves-both-vancouver-inter-toronto-disappointed-highlights',
      },
    ],
    correctionEn: {
      date: '2026-12-19',
      note: 'Correction: An earlier version misidentified Inter Toronto’s 24th-minute scorer as Jorge Almagro; the official CPL match sheet records Ariel Almagro. The headline and stoppage-time summary were also updated to clarify that Luis Toomey’s 90+2′ goal put Vancouver FC ahead 3–2 before Tomasz Skublak equalized in 90+7′ for a 3–3 draw.',
    },
    correctionZh: {
      date: '2026-12-19',
      note: '更正说明：早期版本将国际多伦多第 24 分钟进球者误写为 Jorge Almagro，经核对加拿大超级联赛（CPL）官方赛报更正为 Ariel Almagro。同时修订标题与补时表述，明确第 90+2 分钟 Luis Toomey 攻入反超球、第 90+7 分钟 Tomasz Skublak 读秒扳平，最终比分为 3–3 平局。',
    },
    relatedArticleIds: ['pro-vfc-callum-irving-retirement', 'pro-vancouver-fc-supra'],
  },

  'pro-vancouver-fc-finale': {
    slug: 'vancouver-fc-halifax-wanderers-2-1-home-finale',
    primarySection: 'pro-sports',
    teamId: 'vancouver-fc',
    headlineEn: 'Vancouver FC closes regular-season home slate with 2–1 win over Halifax',
    headlineZh: '温哥华 FC 主场常规赛收官战 2–1 击败哈利法克斯流浪者',
    venueEn: 'Willoughby Community Park, Langley',
    venueZh: '兰里威洛比社区公园球场',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 6,
    relatedArticleIds: ['pro-vfc-inter-toronto-3-3', 'pro-vfc-callum-irving-retirement'],
  },

  'pro-whitecaps-playoff-march': {
    slug: 'whitecaps-supporters-march-bc-place-playoff-opener',
    primarySection: 'supporter-culture',
    supporterFeatureIds: ['vancouver-southsiders'],
    supporterGroups: ['Vancouver Southsiders', 'Rain City Brigade', 'The Sisters'],
    supporterTopicIds: ['march-to-the-match'],
    eventGroupId: 'whitecaps-playoff-opener-march',
    headlineEn: 'Whitecaps supporters march to BC Place ahead of playoff opener',
    headlineZh: '白浪队季后赛首战赛前：球迷从 Dublin Calling 游行至 BC Place',
    venueEn: 'Granville Street to BC Place, Vancouver',
    venueZh: '温哥华 Granville 街至 BC Place 球场外',
    contentType: 'supporter-culture',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'supporter-culture',
    selectedCoverageOrder: 1,
    coverageScopeEn: 'Pre-match supporter culture · Street photography outside BC Place',
    coverageScopeZh: '赛前球迷文化纪实 · 场外街道拍摄（非球场内持证拍摄）',
    sources: [
      {
        label: 'Vancouver Whitecaps FC — Official Club Match Coverage',
        url: 'https://www.whitecapsfc.com/',
      },
    ],
    relatedArticleIds: ['pro-whitecaps-march-amber-hao'],
  },

  'pro-whitecaps-march-amber-hao': {
    slug: 'whitecaps-playoff-march-granville-homer-amber-hao',
    primarySection: 'supporter-culture',
    supporterFeatureIds: ['vancouver-southsiders'],
    supporterGroups: ['Vancouver Southsiders', 'Rain City Brigade'],
    supporterTopicIds: ['march-to-the-match'],
    eventGroupId: 'whitecaps-playoff-opener-march',
    headlineEn: 'Street scenes from the Whitecaps playoff march along Granville and Homer',
    headlineZh: '街头视角：Amber Hao 纪实白浪队季后赛赛前游行',
    venueEn: 'Granville & Homer Street, Downtown Vancouver',
    venueZh: '温哥华市中心 Granville 街与 Homer 街',
    contentType: 'supporter-culture',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'supporter-culture',
    selectedCoverageOrder: 2,
    coverageScopeEn: 'Pre-match supporter culture · Street photography outside BC Place',
    coverageScopeZh: '赛前球迷文化纪实 · 场外街道拍摄（非球场内持证拍摄）',
    relatedArticleIds: ['pro-whitecaps-playoff-march'],
  },

  'pro-vancouver-canadians-aug14': {
    slug: '2026-08-14-vancouver-canadians-tri-city-4-5',
    primarySection: 'pro-sports',
    teamId: 'vancouver-canadians',
    headlineEn: 'Tri-City holds off Vancouver Canadians 5–4 before 5,750 at Nat Bailey',
    headlineZh: '8 月 14 日温哥华加拿大人队 4–5 不敌三城尘魔队，5,750 名观众观战纳特球场',
    eventDate: '2026-08-14',
    venueEn: 'Rogers Field at Nat Bailey Stadium, Vancouver',
    venueZh: '温哥华纳特·贝利体育场（Nat Bailey Stadium）',
    contentType: 'match-report',
    relatedArticleIds: ['pro-vancouver-canadians-tricity', 'pro-vancouver-canadians-g2'],
  },

  'pro-vancouver-canadians-tricity': {
    slug: '2026-08-13-vancouver-canadians-tri-city-14-4',
    primarySection: 'pro-sports',
    teamId: 'vancouver-canadians',
    headlineEn: 'Vancouver Canadians rally late to rout Tri-City 14–4 at Nat Bailey',
    headlineZh: '8 月 13 日温哥华加拿大人队末局发力 14–4 大胜三城尘魔队',
    eventDate: '2026-08-13',
    venueEn: 'Rogers Field at Nat Bailey Stadium, Vancouver',
    venueZh: '温哥华纳特·贝利体育场（Nat Bailey Stadium）',
    contentType: 'match-report',
    relatedArticleIds: ['pro-vancouver-canadians-aug14', 'pro-vancouver-canadians-g2'],
  },

  'pro-vancouver-fc-supra': {
    slug: '2026-09-06-vancouver-fc-fc-supra-3-2',
    primarySection: 'pro-sports',
    teamId: 'vancouver-fc',
    headlineEn: 'Vancouver FC rallies from two goals down to beat FC Supra 3–2',
    headlineZh: '9 月 6 日温哥华 FC 0–2 落后连入三球，3–2 逆转魁北克 Supra',
    eventDate: '2026-09-06',
    venueEn: 'Willoughby Community Park, Langley',
    venueZh: '兰里威洛比社区公园球场',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 5,
    relatedArticleIds: ['pro-vfc-inter-toronto-3-3', 'pro-vancouver-fc-pacific'],
  },

  'pro-vancouver-canadians-g1': {
    slug: 'vancouver-canadians-eugene-8-7-nwl-finals-game-1',
    primarySection: 'pro-sports',
    teamId: 'vancouver-canadians',
    headlineEn: 'Vancouver Canadians edge Eugene 8–7 in Northwest League Finals Game 1',
    headlineZh: '温哥华加拿大人队 8–7 击败尤金，拿下西北联盟总决赛首战',
    venueEn: 'Rogers Field at Nat Bailey Stadium, Vancouver',
    venueZh: '温哥华纳特·贝利体育场（Nat Bailey Stadium）',
    contentType: 'match-report',
    isSelectedCoverage: true,
    selectedCoverageGroup: 'matchday',
    selectedCoverageOrder: 8,
    sources: [
      {
        label: 'MiLB — Vancouver Canadians Official Schedule & Results',
        url: 'https://www.milb.com/vancouver/schedule/2026-09',
      },
    ],
    relatedArticleIds: ['pro-vancouver-canadians-g2'],
  },

  'pro-vancouver-fc-pacific': {
    slug: '2026-08-14-vancouver-fc-pacific-fc-1-1',
    primarySection: 'pro-sports',
    teamId: 'vancouver-fc',
    headlineEn: 'Terran Campbell’s 87th-minute goal earns Vancouver FC 1–1 draw with Pacific FC',
    headlineZh: '8 月 14 日 Terran Campbell 第 87 分钟破门，温哥华 FC 1–1 战平太平洋 FC',
    eventDate: '2026-08-14',
    venueEn: 'Willoughby Community Park, Langley',
    venueZh: '兰里威洛比社区公园球场',
    contentType: 'match-report',
    relatedArticleIds: ['pro-vancouver-fc-ottawa', 'pro-vancouver-fc-supra'],
  },

  'pro-vancouver-fc-ottawa': {
    slug: '2026-08-01-vancouver-fc-atletico-ottawa-3-1',
    primarySection: 'pro-sports',
    teamId: 'vancouver-fc',
    headlineEn: 'Vancouver FC scores three in first half to beat Atlético Ottawa 3–1',
    headlineZh: '8 月 1 日温哥华 FC 上半场连进三球，3–1 战胜渥太华竞技',
    eventDate: '2026-08-01',
    venueEn: 'Willoughby Community Park, Langley',
    venueZh: '兰里威洛比社区公园球场',
    contentType: 'match-report',
    relatedArticleIds: ['pro-vancouver-fc-pacific', 'pro-vancouver-fc-supra'],
  },

  'city-lead': {
    slug: 'glacier-peak-frozen-alpine-lake-coast-mountains',
    primarySection: 'photo-essays',
    headlineEn: 'Storm clouds over a frozen alpine lake in the Coast Mountains',
    headlineZh: '海岸山脉高地冰湖与风暴云层',
    venueEn: 'Coast Mountains, British Columbia',
    venueZh: '不列颠哥伦比亚省海岸山脉',
    contentType: 'photo-essay',
    essaySubCategory: 'nature',
    relatedArticleIds: ['city-alpine-mist-ridge', 'city-justin-woodland-cascade'],
  },

  'city-beijing-workers-stadium': {
    slug: 'beijing-workers-stadium-plaza-monument',
    primarySection: 'photo-essays',
    headlineEn: 'Backlit bronze monument outside Beijing Workers’ Stadium',
    headlineZh: '北京工人体育场广场逆光雕塑剪影',
    venueEn: 'Beijing Workers’ Stadium, Beijing',
    venueZh: '北京工人体育场',
    contentType: 'photo-essay',
    essaySubCategory: 'urban',
    relatedArticleIds: ['city-justin-shanghai-bund'],
  },

  'city-alpine-mist-ridge': {
    slug: 'snow-cliffs-conifers-mountain-cloud',
    primarySection: 'photo-essays',
    headlineEn: 'Snow-covered cliffs and conifers fading into mountain cloud',
    headlineZh: '风雪云雾中的高山峭壁与冷杉林',
    venueEn: 'Coast Mountains, British Columbia',
    venueZh: '不列颠哥伦比亚省海岸山脉',
    contentType: 'photo-essay',
    essaySubCategory: 'nature',
    relatedArticleIds: ['city-lead', 'city-justin-woodland-cascade'],
  },

  'city-lions-gate-aerial': {
    slug: 'lions-gate-bridge-first-narrows-aerial',
    primarySection: 'photo-essays',
    headlineEn: 'Aerial view of Lions Gate Bridge and First Narrows',
    headlineZh: '航拍温哥华狮门大桥与第一海峡航道',
    venueEn: 'Lions Gate Bridge, Vancouver',
    venueZh: '温哥华狮门大桥',
    contentType: 'photo-essay',
    essaySubCategory: 'urban',
    relatedArticleIds: ['city-justin-vancouver-aerial', 'city-justin-burrard-inlet'],
  },

  'city-justin-shanghai-bund': {
    slug: 'shanghai-bund-lujiazui-blue-hour',
    primarySection: 'photo-essays',
    headlineEn: 'Lujiazui skyline at blue hour from the Shanghai Bund',
    headlineZh: '上海外滩蓝调时刻远眺陆家嘴天际线',
    venueEn: 'The Bund, Shanghai',
    venueZh: '上海外滩',
    contentType: 'photo-essay',
    essaySubCategory: 'urban',
    relatedArticleIds: ['city-beijing-workers-stadium'],
  },

  'city-justin-woodland-cascade': {
    slug: 'long-exposure-woodland-cascade-study',
    primarySection: 'photo-essays',
    headlineEn: 'Long-exposure study of a stepped woodland waterfall',
    headlineZh: '林间阶梯瀑布慢门光影纪实',
    venueEn: 'Pacific Northwest Forest',
    venueZh: '太平洋西北林区',
    contentType: 'photo-essay',
    essaySubCategory: 'nature',
    relatedArticleIds: ['city-lead', 'city-alpine-mist-ridge'],
  },

  'city-justin-vancouver-aerial': {
    slug: 'downtown-vancouver-false-creek-aerial',
    primarySection: 'photo-essays',
    headlineEn: 'Downtown Vancouver and False Creek from above',
    headlineZh: '航拍温哥华市中心半岛与福溪',
    venueEn: 'Downtown Vancouver & False Creek',
    venueZh: '温哥华市中心与福溪',
    contentType: 'photo-essay',
    essaySubCategory: 'urban',
    relatedArticleIds: ['city-lions-gate-aerial', 'city-justin-burrard-inlet'],
  },

  'city-justin-seattle-rainier': {
    slug: 'seattle-space-needle-mount-rainier-afternoon',
    primarySection: 'photo-essays',
    headlineEn: 'Seattle Space Needle and Mount Rainier on a clear afternoon',
    headlineZh: '晴日西雅图太空针塔与雷尼尔雪山',
    venueEn: 'Seattle, Washington',
    venueZh: '美国华盛顿州西雅图',
    contentType: 'photo-essay',
    essaySubCategory: 'urban',
    relatedArticleIds: ['city-justin-vancouver-aerial'],
  },

  'city-justin-burrard-inlet': {
    slug: 'burrard-inlet-harbour-wakes-north-shore',
    primarySection: 'photo-essays',
    headlineEn: 'Harbour vessels crossing Burrard Inlet off North Vancouver',
    headlineZh: '航拍布拉德内湾与北温哥华港口船迹',
    venueEn: 'Burrard Inlet, Vancouver',
    venueZh: '温哥华布拉德内湾',
    contentType: 'photo-essay',
    essaySubCategory: 'urban',
    relatedArticleIds: ['city-lions-gate-aerial', 'city-justin-vancouver-aerial'],
  },
};
