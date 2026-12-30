import type {
  Article,
  CampusSubSection,
  DailyThought,
  Locale,
  NavSectionId,
  NavSectionMeta,
  PosterEdition,
  SportsSubSection,
  WeeklyReportItem,
} from '../types/editorial';
import { POSTER_ARCHIVE_META } from '../data/curatedArchive';
import { ARTICLE_EDITORIAL_META } from '../data/articleMeta';
import { ARTICLE_TRANSLATIONS_ZH } from './articleTranslationsZh';

export function getNextLocale(current: Locale): Locale {
  return current === 'en' ? 'zh' : 'en';
}

export interface UIStrings {
  // Brand & Masthead
  brandName: string;
  brandShort: string;
  brandTagline: string;
  skipToContent: string;

  // Header & Navigation
  openMenuAria: string;
  closeMenuAria: string;
  frontPageAria: string;
  emblemAlt: string;
  primarySectionsAria: string;
  mobileSectionsAria: string;
  frontPage: string;
  campus: string;
  proSports: string;
  allProSports: string;
  allTeams: string;
  ubcLabel: string;
  ubcThunderbirds: string;
  supporterCulture: string;
  supporterOverview: string;
  campusSports: string;
  campusEvents: string;
  selectedCoverage: string;
  copyLinkLabel: string;
  linkCopiedLabel: string;
  allTopicsLabel: string;
  allSportsLabel: string;
  askDesk: string;
  askDeskAria: string;
  askDeskTitle: string;
  themeAuto: string;
  themeLight: string;
  themeDark: string;
  themeAutoAria: string;
  themeLightAria: string;
  themeDarkAria: string;
  subscribe: string;
  languageSwitchLabel: string;
  languageSwitchAria: string;
  languageSwitchTitle: string;
  weeklyReportsAria: string;
  weeklyReportsLabel: string;
  pauseBriefs: string;
  resumeBriefs: string;
  hideBriefs: string;
  showBriefs: string;
  searchDispatchesAria: string;
  searchPlaceholder: string;
  clearSearchAria: string;
  searchLabel: string;

  // Hero & Channel sections
  heroSectionAria: string;
  editorsPickLabel: string;
  latestNews: string;
  breakingLabel: string;
  breakingDispatchAria: string;
  readTributeLabel: string;
  sportsDivisionsAria: string;
  campusDivisionsAria: string;
  photoEssayFiltersAria: string;
  filterAllEssays: string;
  filterUrbanEssays: string;
  filterNatureEssays: string;
  allSectionPrefix: string;
  readDispatch: string;
  moreInPrefix: string;
  archiveSubtitle: string;
  archiveDateFallback: string;
  updatedLabel: string;
  publishedLabel: string;
  editorialNoteHeading: string;
  reportOrContactLabel: string;

  // Filtered feed & Search
  savedReadingListTitle: string;
  savedLocalNote: string;
  personalArchiveSubtitle: string;
  searchResultsSubtitle: string;
  topicArchiveSubtitle: string;
  dispatchesFallbackTitle: string;
  returnToFrontPage: string;
  noStoriesFound: string;
  noStoriesFoundHint: string;
  clearFilter: string;
  matchingArticlesHeading: string;
  matchingPostersHeading: string;
  allTypesLabel: string;
  articlesOnlyLabel: string;
  postersOnlyLabel: string;
  browseTeamsPrompt: string;

  // Email validation
  emailInvalidDefault: string;
  emailSaveError: string;

  // Subscribe Modal
  dispatchEmailAlerts: string;
  subscribeModalTitle: string;
  closeSubscribeAria: string;
  preferencesUpdated: string;
  subscribedHeading: string;
  subscribedInstantBody: string;
  subscribedMorningBody: string;
  weWillNotifyPrefix: string;
  returnToNewsroom: string;
  changeEmail: string;
  unsubscribeLabel: string;
  subscribePrivacyNote: string;
  subscribeIntro: string;
  notificationCadence: string;
  instantAlertsTitle: string;
  instantAlertsDesc: string;
  morningBriefingTitle: string;
  morningBriefingOptionDesc: string;
  emailAddressLabel: string;
  subscribeCta: string;
  alertListCount: (count: number) => string;

  // Article Modal
  sharedAria: string;
  copiedAria: string;
  shareAria: string;
  shareTitle: string;
  sharedLabel: string;
  copiedLabel: string;
  retryLabel: string;
  shareLabel: string;
  savedLabel: string;
  saveLabel: string;
  closeArticleAria: string;
  backToSectionPrefix: string;
  playingVideoPrefix: string;
  dispatchFallback: string;
  previewVideoLabel: (duration: string) => string;
  frameCounter: (current: number, total: number) => string;
  viewFrameAria: (index: number) => string;
  prevFrameAria: string;
  nextFrameAria: string;
  zoomFrameLabel: string;
  exitZoomLabel: string;
  copyFrameLinkLabel: string;
  frameLinkCopiedLabel: string;
  topicsLabel: string;
  authorLabel: string;
  photographerLabel: string;
  eventDateLabel: string;
  venueLabel: string;
  scopeLabel: string;
  officialSourcesHeading: string;
  relatedDispatchesHeading: string;
  correctionHeading: string;

  // Poster Gallery & Lightbox
  inspectPosterAria: (code: string, title: string) => string;
  prevPosterAria: string;
  nextPosterAria: string;
  closePosterAria: string;
  copyPosterLinkLabel: string;
  posterLinkCopiedLabel: string;
  archivalProofSuffix: string;
  backgroundStoryHeading: string;
  designPrintNotesHeading: string;
  posterDesignLabel: string;
  photographyByLabel: string;
  locationLabel: string;
  cameraOpticsLabel: string;
  digitalPreviewLabel: string;
  printSpecLabel: string;
  editionLabel: string;

  // Footer
  thoughtOfTheDay: string;
  nextReflection: string;
  footerClubLine: string;
  footerSaved: (count: number) => string;
  footerManageAlerts: string;
  footerEmailAlerts: string;
  footerCopyright: string;
  footerMetaLine: string;

  // Newsroom Assistant Drawer
  assistantTitle: string;
  assistantSubtitle: string;
  clearConversationAria: string;
  closeAssistantAria: string;
  groundingModeAria: string;
  modeSearchLabel: string;
  modeSearchDesc: string;
  modeFastLabel: string;
  modeFastDesc: string;
  assistantWelcome: string;
  suggestedPrompts: string;
  starterPrompts: {
    search: string[];
    fast: string[];
  };
  searchSourcesHeading: string;
  consultingDesk: string;
  askDeskInputSr: string;
  placeholderSearch: string;
  placeholderFast: string;
  sendAria: string;
  sendLabel: string;
  assistantReachError: string;
  assistantGenericError: string;
  assistantTrySiteSearch: string;
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  en: {
    brandName: 'PGPA Visual Newsroom',
    brandShort: 'PGPA',
    brandTagline: 'Youth-led photography and reporting on sports, schools and community life in Metro Vancouver.',
    skipToContent: 'Skip to main content',

    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    frontPageAria: 'PGPA Visual Newsroom Front Page',
    emblemAlt: 'PGPA Visual Newsroom emblem',
    primarySectionsAria: 'Primary sections',
    mobileSectionsAria: 'Mobile sections',
    frontPage: 'Front Page',
    campus: 'School Life',
    proSports: 'Professional Sports',
    allProSports: 'All professional sports',
    allTeams: 'All teams',
    ubcLabel: 'UBC',
    ubcThunderbirds: 'UBC Thunderbirds',
    supporterCulture: 'Southsiders',
    supporterOverview: 'Overview',
    campusSports: 'VSSAA High School Sports',
    campusEvents: 'School Life',
    selectedCoverage: 'Selected Coverage',
    copyLinkLabel: 'Copy link',
    linkCopiedLabel: 'Link copied',
    allTopicsLabel: 'All Topics',
    allSportsLabel: 'All Sports',
    askDesk: 'Ask Desk',
    askDeskAria: 'Open Newsroom Desk assistant',
    askDeskTitle: 'Open Newsroom Desk (Web Search & Quick Desk)',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeAutoAria: 'Theme: Follow System (click to switch to Light)',
    themeLightAria: 'Theme: Light Mode (click to switch to Dark)',
    themeDarkAria: 'Theme: Dark Mode (click to follow System)',
    subscribe: 'Alerts',
    languageSwitchLabel: '中文',
    languageSwitchAria: 'Switch language to Simplified Chinese',
    languageSwitchTitle: '切换至中文 (Switch to Chinese)',
    weeklyReportsAria: 'Recent newsroom briefs',
    weeklyReportsLabel: 'Recent Briefs',
    pauseBriefs: 'Pause',
    resumeBriefs: 'Resume',
    hideBriefs: 'Hide',
    showBriefs: 'Show briefs',
    searchDispatchesAria: 'Search stories and posters',
    searchPlaceholder: 'Search schools, teams, sports, VSSAA, photographers, posters',
    clearSearchAria: 'Clear search',
    searchLabel: 'Search',

    heroSectionAria: 'Featured coverage and latest dispatches',
    editorsPickLabel: 'Editor’s Pick',
    latestNews: 'Latest Coverage',
    breakingLabel: 'BREAKING',
    breakingDispatchAria: 'Breaking News Dispatch',
    readTributeLabel: 'Read Photo Tribute',
    sportsDivisionsAria: 'Sports divisions',
    campusDivisionsAria: 'Campus divisions',
    photoEssayFiltersAria: 'Cityscapes categories',
    filterAllEssays: 'All Works',
    filterUrbanEssays: 'Urban & Aerial',
    filterNatureEssays: 'Nature & Landscape',
    allSectionPrefix: 'All',
    readDispatch: 'Read Dispatch',
    moreInPrefix: 'More in',
    archiveSubtitle: 'Archive',
    archiveDateFallback: 'Archive',
    updatedLabel: 'Updated',
    publishedLabel: 'Published',
    editorialNoteHeading: 'Editorial Verification Note',
    reportOrContactLabel: 'Correction / Photo Request',

    savedReadingListTitle: 'Saved Reading List',
    savedLocalNote: 'Saved items are stored locally in this browser only and do not sync across devices.',
    personalArchiveSubtitle: 'Local Browser Archive',
    searchResultsSubtitle: 'Search Results',
    topicArchiveSubtitle: 'Topic Archive',
    dispatchesFallbackTitle: 'Dispatches',
    returnToFrontPage: 'Return to Front Page',
    noStoriesFound: 'No matching dispatches or posters',
    noStoriesFoundHint:
      'Try searching a team, photographer, event date, or STORMFRAME code, or browse a section below.',
    clearFilter: 'Clear filter',
    matchingArticlesHeading: 'Articles',
    matchingPostersHeading: 'STORMFRAME Posters',
    allTypesLabel: 'All',
    articlesOnlyLabel: 'Articles',
    postersOnlyLabel: 'Posters',
    browseTeamsPrompt: 'Browse coverage by team or desk:',

    emailInvalidDefault: 'Enter a valid email address.',
    emailSaveError: 'Unable to save alert preferences.',

    dispatchEmailAlerts: 'Editorial Alert Preferences',
    subscribeModalTitle: 'Newsroom Alert Preferences',
    closeSubscribeAria: 'Close alert preferences dialog',
    preferencesUpdated: 'Preferences Saved',
    subscribedHeading: 'Preferences Saved on This Device',
    subscribedInstantBody:
      'for immediate upload alerts once automated email delivery is activated.',
    subscribedMorningBody:
      'for rounded-up newsroom summaries once automated email delivery is activated.',
    weWillNotifyPrefix: 'Saved preference for',
    returnToNewsroom: 'Return to Newsroom',
    changeEmail: 'Change Email',
    unsubscribeLabel: 'Unsubscribe',
    subscribePrivacyNote:
      'Preferences are currently saved only in this browser while server-side email delivery is being verified. We never display your address publicly.',
    subscribeIntro:
      'Save your preferred cadence for PGPA Visual Newsroom updates. Automated email delivery is currently paused pending server verification.',
    notificationCadence: 'Notification Cadence',
    instantAlertsTitle: 'Instant Upload Alerts',
    instantAlertsDesc: 'Notify when new matchday galleries go live',
    morningBriefingTitle: 'Morning Briefing',
    morningBriefingOptionDesc: 'Single roundup of sports, campus, cityscapes & poster releases',
    emailAddressLabel: 'Email Address',
    subscribeCta: 'Save Alert Preference',
    alertListCount: (count) =>
      `${count} local ${count === 1 ? 'preference' : 'preferences'} saved on this browser`,

    sharedAria: 'Article shared',
    copiedAria: 'Article link copied to clipboard',
    shareAria: 'Share article link',
    shareTitle: 'Share or copy article link',
    sharedLabel: 'Shared',
    copiedLabel: 'Copied',
    retryLabel: 'Retry',
    shareLabel: 'Share',
    savedLabel: 'Saved',
    saveLabel: 'Save',
    closeArticleAria: 'Close article',
    backToSectionPrefix: 'Back to',
    playingVideoPrefix: 'Playing:',
    dispatchFallback: 'Dispatch',
    previewVideoLabel: (duration) => `Preview Video (${duration})`,
    frameCounter: (current, total) => `Frame ${current} / ${total}`,
    viewFrameAria: (index) => `View frame ${index}`,
    prevFrameAria: 'Previous frame',
    nextFrameAria: 'Next frame',
    zoomFrameLabel: 'Full size',
    exitZoomLabel: 'Exit full size',
    copyFrameLinkLabel: 'Copy frame link',
    frameLinkCopiedLabel: 'Frame link copied',
    topicsLabel: 'Topics:',
    authorLabel: 'By',
    photographerLabel: 'Photography',
    eventDateLabel: 'Event Date',
    venueLabel: 'Location',
    scopeLabel: 'Coverage Scope',
    officialSourcesHeading: 'Official Match Sources & References',
    relatedDispatchesHeading: 'Related Dispatches',
    correctionHeading: 'Editorial Correction',

    inspectPosterAria: (code, title) =>
      `Inspect ${code} ${title} poster and read background story`,
    prevPosterAria: 'Previous poster edition',
    nextPosterAria: 'Next poster edition',
    closePosterAria: 'Close poster view',
    copyPosterLinkLabel: 'Copy link',
    posterLinkCopiedLabel: 'Link copied',
    archivalProofSuffix: 'EDITION PLATE',
    backgroundStoryHeading: 'Background Story',
    designPrintNotesHeading: 'Design & Print Notes',
    posterDesignLabel: 'Poster Design',
    photographyByLabel: 'Photography',
    locationLabel: 'Location',
    cameraOpticsLabel: 'Credits',
    digitalPreviewLabel: 'Digital Preview',
    printSpecLabel: 'Print Spec',
    editionLabel: 'Series',

    thoughtOfTheDay: 'Editorial Note',
    nextReflection: 'Next note',
    footerClubLine: 'Youth-led photography and reporting on sports, schools and community life in Metro Vancouver.',
    footerSaved: (count) => `Saved (${count})`,
    footerManageAlerts: 'Manage alerts',
    footerEmailAlerts: 'Email Alerts',
    footerCopyright: '© 2026 PGPA Visual Newsroom. Metro Vancouver, British Columbia.',
    footerMetaLine: 'Professional Sports · UBC · VSSAA · Southsiders · School Life',

    assistantTitle: 'Newsroom Desk',
    assistantSubtitle: 'PGPA Visual Newsroom · Web Search & Quick Desk',
    clearConversationAria: 'Clear conversation',
    closeAssistantAria: 'Close Newsroom Desk',
    groundingModeAria: 'Assistant grounding mode',
    modeSearchLabel: 'Web Search',
    modeSearchDesc: 'Live web grounding for recent Vancouver sports & photography news',
    modeFastLabel: 'Quick Desk',
    modeFastDesc: 'Quick newsroom chat for camera settings, captions & poster craft',
    assistantWelcome:
      'Ask for Vancouver sports updates with Web Search, or use Quick Desk for camera settings, editorial headlines, and STORMFRAME poster notes.',
    suggestedPrompts: 'Suggested Prompts',
    starterPrompts: {
      search: [
        'What are the latest Vancouver Canucks scores and upcoming home schedule?',
        'What major high school basketball tournaments happen in British Columbia?',
      ],
      fast: [
        'Suggest shutter speed and ISO starting points for shooting high school gym basketball.',
        'Give me 3 clear broadsheet headlines for a rainy Vancouver sports photo essay.',
      ],
    },
    searchSourcesHeading: 'Search Sources',
    consultingDesk: 'Consulting Newsroom Desk...',
    askDeskInputSr: 'Ask the Newsroom Desk',
    placeholderSearch: 'Ask about sports, scores, or photography...',
    placeholderFast: 'Ask the Newsroom Desk...',
    sendAria: 'Send message',
    sendLabel: 'Send',
    assistantReachError:
      'Ask Desk is temporarily unavailable on this server. You can retry or search our published archive directly.',
    assistantGenericError:
      'Ask Desk could not complete this request right now. Please retry or use Site Search.',
    assistantTrySiteSearch: 'Search PGPA archive instead',
  },

  zh: {
    brandName: 'PGPA 视觉新闻社',
    brandShort: 'PGPA',
    brandTagline: '由青年摄影师与撰稿人运营的大温哥华体育、校园与社区视觉新闻平台。',
    skipToContent: '跳至正文内容',

    openMenuAria: '打开导航菜单',
    closeMenuAria: '关闭导航菜单',
    frontPageAria: 'PGPA 视觉新闻社首页',
    emblemAlt: 'PGPA 视觉新闻社徽标',
    primarySectionsAria: '主栏目导航',
    mobileSectionsAria: '移动端栏目导航',
    frontPage: '首页',
    campus: '校园生活',
    proSports: '职业体育',
    allProSports: '全部职业体育',
    allTeams: '全部球队',
    ubcLabel: 'UBC',
    ubcThunderbirds: 'UBC 雷鸟队',
    supporterCulture: 'Southsiders',
    supporterOverview: '专题总览',
    campusSports: 'VSSAA 中学体育',
    campusEvents: '校园生活',
    selectedCoverage: '代表作精选',
    copyLinkLabel: '复制链接',
    linkCopiedLabel: '已复制链接',
    allTopicsLabel: '全部主题',
    allSportsLabel: '全部项目',
    askDesk: '问编辑部',
    askDeskAria: '打开新闻编辑部助手',
    askDeskTitle: '打开新闻编辑部（网络搜索与快速问答）',
    themeAuto: '自动',
    themeLight: '浅色',
    themeDark: '深色',
    themeAutoAria: '主题：跟随系统（点击切换至浅色模式）',
    themeLightAria: '主题：浅色模式（点击切换至深色模式）',
    themeDarkAria: '主题：深色模式（点击切换至跟随系统）',
    subscribe: '订阅设置',
    languageSwitchLabel: 'EN',
    languageSwitchAria: 'Switch language to English',
    languageSwitchTitle: 'Switch to English (切换至英文)',
    weeklyReportsAria: '近期编辑部速报',
    weeklyReportsLabel: '近期速报',
    pauseBriefs: '暂停',
    resumeBriefs: '继续',
    hideBriefs: '收起',
    showBriefs: '展开速报',
    searchDispatchesAria: '搜索报道与海报',
    searchPlaceholder: '搜索学校、球队、项目、VSSAA、摄影师或海报',
    clearSearchAria: '清空搜索',
    searchLabel: '搜索',

    heroSectionAria: '头条精选与最新报道',
    editorsPickLabel: '编辑精选',
    latestNews: '最新报道',
    breakingLabel: '快讯',
    breakingDispatchAria: '快讯报道',
    readTributeLabel: '阅读影像致敬',
    sportsDivisionsAria: '体育频道分区',
    campusDivisionsAria: '校园频道分区',
    photoEssayFiltersAria: '城市景观分类',
    filterAllEssays: '全部作品',
    filterUrbanEssays: '城市与航拍',
    filterNatureEssays: '自然风光',
    allSectionPrefix: '全部',
    readDispatch: '阅读全文',
    moreInPrefix: '更多',
    archiveSubtitle: '档案',
    archiveDateFallback: '归档报道',
    updatedLabel: '更新于',
    publishedLabel: '发布于',
    editorialNoteHeading: '编辑核实说明',
    reportOrContactLabel: '更正 / 照片反馈',

    savedReadingListTitle: '我的收藏列表',
    savedLocalNote: '收藏记录仅保存在当前浏览器本机，不会跨设备同步。',
    personalArchiveSubtitle: '本机浏览器收藏',
    searchResultsSubtitle: '站内检索结果',
    topicArchiveSubtitle: '主题归档',
    dispatchesFallbackTitle: '视觉报道',
    returnToFrontPage: '返回首页',
    noStoriesFound: '未找到匹配的报道或海报',
    noStoriesFoundHint: '可尝试搜索球队、摄影师、日期或 STORMFRAME 编号，或直接浏览下方球队与栏目。',
    clearFilter: '清除筛选',
    matchingArticlesHeading: '相关报道',
    matchingPostersHeading: 'STORMFRAME 海报',
    allTypesLabel: '全部',
    articlesOnlyLabel: '报道',
    postersOnlyLabel: '海报',
    browseTeamsPrompt: '快速浏览球队或栏目：',

    emailInvalidDefault: '请输入有效的电子邮箱地址。',
    emailSaveError: '暂时无法保存提醒偏好。',

    dispatchEmailAlerts: '邮件提醒偏好',
    subscribeModalTitle: '编辑部更新提醒设置',
    closeSubscribeAria: '关闭提醒设置弹窗',
    preferencesUpdated: '偏好已保存',
    subscribedHeading: '已在本机保存提醒偏好',
    subscribedInstantBody: '—— 待服务器端邮件投递服务验证上线后启用即时通知。',
    subscribedMorningBody: '—— 待服务器端邮件投递服务验证上线后启用晨间简报汇总。',
    weWillNotifyPrefix: '已记录邮箱',
    returnToNewsroom: '返回新闻站',
    changeEmail: '更换邮箱',
    unsubscribeLabel: '取消订阅',
    subscribePrivacyNote:
      '在服务端邮件投递验证完成前，该设置仅保存在当前浏览器本地，页面不会公开展示完整邮箱地址。',
    subscribeIntro:
      '在此管理 PGPA 视觉新闻社的更新提醒偏好。服务器端自动发信服务目前正在核验中，暂未启用自动推送。',
    notificationCadence: '提醒频率',
    instantAlertsTitle: '新稿上线提醒',
    instantAlertsDesc: '赛日图集发布后发送提醒',
    morningBriefingTitle: '精选简报汇总',
    morningBriefingOptionDesc: '定期汇总体育、校园、城市景观与海报更新',
    emailAddressLabel: '电子邮箱',
    subscribeCta: '保存提醒偏好',
    alertListCount: (count) => `本机已记录 ${count} 条偏好设置`,

    sharedAria: '文章已分享',
    copiedAria: '文章链接已复制到剪贴板',
    shareAria: '分享文章链接',
    shareTitle: '分享或复制文章链接',
    sharedLabel: '已分享',
    copiedLabel: '已复制',
    retryLabel: '重试',
    shareLabel: '分享',
    savedLabel: '已收藏',
    saveLabel: '收藏',
    closeArticleAria: '关闭文章阅读窗口',
    backToSectionPrefix: '返回',
    playingVideoPrefix: '正在播放：',
    dispatchFallback: '现场片段',
    previewVideoLabel: (duration) => `预览视频（${duration}）`,
    frameCounter: (current, total) => `第 ${current} / ${total} 帧`,
    viewFrameAria: (index) => `查看第 ${index} 帧`,
    prevFrameAria: '上一帧',
    nextFrameAria: '下一帧',
    zoomFrameLabel: '原比例放大',
    exitZoomLabel: '退出放大',
    copyFrameLinkLabel: '复制单帧链接',
    frameLinkCopiedLabel: '已复制单帧链接',
    topicsLabel: '关联标签：',
    authorLabel: '作者',
    photographerLabel: '摄影',
    eventDateLabel: '比赛 / 拍摄日期',
    venueLabel: '地点',
    scopeLabel: '拍摄范围',
    officialSourcesHeading: '官方赛事来源与参考资料',
    relatedDispatchesHeading: '相关报道',
    correctionHeading: '更正说明',

    inspectPosterAria: (code, title) => `查看 ${code} ${title} 海报并阅读幕后故事`,
    prevPosterAria: '上一张海报',
    nextPosterAria: '下一张海报',
    closePosterAria: '关闭海报详情',
    copyPosterLinkLabel: '复制链接',
    posterLinkCopiedLabel: '已复制链接',
    archivalProofSuffix: '海报版次',
    backgroundStoryHeading: '幕后故事',
    designPrintNotesHeading: '设计与印制说明',
    posterDesignLabel: '海报设计',
    photographyByLabel: '摄影拍摄',
    locationLabel: '拍摄地点',
    cameraOpticsLabel: '署名信息',
    digitalPreviewLabel: '数字预览规格',
    printSpecLabel: '印刷版说明',
    editionLabel: '所属系列',

    thoughtOfTheDay: '编辑部手记',
    nextReflection: '下一则',
    footerClubLine: '由青年摄影师与撰稿人运营的大温哥华体育、校园与社区视觉新闻平台。',
    footerSaved: (count) => `已收藏 (${count})`,
    footerManageAlerts: '管理提醒',
    footerEmailAlerts: '邮件提醒',
    footerCopyright: '© 2026 PGPA 视觉新闻社 · 大温哥华，不列颠哥伦比亚省。',
    footerMetaLine: '职业体育 · UBC · VSSAA · Southsiders · 校园生活',

    assistantTitle: '新闻编辑部助手',
    assistantSubtitle: 'PGPA 视觉新闻社 · 实时搜索与快速问答',
    clearConversationAria: '清空对话',
    closeAssistantAria: '关闭新闻编辑部助手',
    groundingModeAria: '助手检索模式',
    modeSearchLabel: '网络搜索',
    modeSearchDesc: '接入实时网络搜索，查询温哥华最新体育赛事与摄影资讯',
    modeFastLabel: '快速问答',
    modeFastDesc: '低延迟编辑部对话，解答相机参数、图注与海报排版问题',
    assistantWelcome:
      '可通过网络搜索查询温哥华最新赛况，或使用快速问答咨询相机参数、大报标题与 STORMFRAME 海报排版建议。',
    suggestedPrompts: '推荐提问',
    starterPrompts: {
      search: [
        '温哥华加人队（Vancouver Canucks）最近比分与接下来的主场赛程是什么？',
        '不列颠哥伦比亚省有哪些重要的高中篮球锦标赛？',
      ],
      fast: [
        '拍摄高中体育馆室内篮球赛时，快门速度和 ISO 建议如何起步设置？',
        '帮我为一组雨夜温哥华体育摄影专题起 3 个清晰克制的标题。',
      ],
    },
    searchSourcesHeading: '参考来源',
    consultingDesk: '正在连线新闻编辑部...',
    askDeskInputSr: '向新闻编辑部提问',
    placeholderSearch: '询问最新赛况、比分或摄影动态...',
    placeholderFast: '向新闻编辑部提问...',
    sendAria: '发送消息',
    sendLabel: '发送',
    assistantReachError: 'Ask Desk 服务当前暂不可用，请重试或直接使用站内搜索查找已发布报道。',
    assistantGenericError: '当前无法完成该请求，请稍后重试或改用站内搜索。',
    assistantTrySiteSearch: '改用站内搜索',
  },
};

const NAV_SECTIONS_ZH: Record<NavSectionId, { label: string; deskNote: string }> = {
  'pro-sports': {
    label: '职业体育',
    deskNote: '大温哥华职业赛场边线摄影，涵盖 Vancouver Canadians、Vancouver Rise FC、Vancouver FC 与 BC Lions。',
  },
  ubc: {
    label: 'UBC',
    deskNote: 'UBC 雷鸟队（Thunderbirds）Canada West 大学体育主场赛事与边线纪实。',
  },
  vssaa: {
    label: 'VSSAA',
    deskNote: '由学生摄影师独立记录温哥华公立中学体育协会（VSSAA）校际体育赛事。',
  },
  campus: {
    label: '校园生活',
    deskNote: '记录温哥华各中学的学生社团、校园活动、集会、音乐艺术与校园创意影像。',
  },
  'supporter-culture': {
    label: 'Southsiders',
    deskNote: 'PGPA 独立记录 Vancouver Southsiders 及大温哥华赛前游行、看台文化与球迷故事。',
  },
  cityscapes: {
    label: '城市景观',
    deskNote: '由 PGPA 摄影师拍摄的城市天际线、海岸航拍与自然风光单幅及组图作品。',
  },
  posters: {
    label: '海报',
    deskNote: 'STORMFRAME 视觉海报系列，结合赛场摄影与平面排版创作。',
  },
  latest: {
    label: '最新报道',
    deskNote: '按已核实比赛与活动日期排序的大温哥华视觉报道，未注明日期的归档报道排在后方。',
  },
  about: {
    label: '关于我们',
    deskNote: 'PGPA 视觉新闻社出版主体说明、编辑团队、报道范围与更正政策。',
  },
  contact: {
    label: '联系与更正',
    deskNote: '编辑部联络、媒体核验、事实更正、图片授权与校园照片反馈入口。',
  },
  contribute: {
    label: '加入我们',
    deskNote: 'PGPA 学生摄影师网络：欢迎温哥华中学摄影师、体育摄影师、学生记者与图片编辑加入。',
  },
};

const SPORTS_SUB_SECTIONS_ZH: Record<SportsSubSection, { label: string; deskNote: string }> = {
  'pro-sports': {
    label: '职业体育',
    deskNote: '大温哥华职业赛场、球迷文化与锦标赛场边纪实报道。',
  },
  'ubc-thunderbirds': {
    label: 'UBC 雷鸟队',
    deskNote: 'UBC 雷鸟队（Thunderbirds）Canada West 主场赛事与雷鸟体育场边线报道。',
  },
};

const CAMPUS_SUB_SECTIONS_ZH: Record<CampusSubSection, { label: string; deskNote: string }> = {
  'campus-sports': {
    label: '校园体育',
    deskNote: 'Point Grey 中学灰狗校队（Greyhounds）主场赛事、体育馆交锋与校际对决。',
  },
  'campus-events': {
    label: '校园活动',
    deskNote: 'Point Grey 中学学生社团、集体合影、校园集会与课后活动记录。',
  },
};

const WEEKLY_MATCH_REPORTS_ZH: Record<string, { tag: string; summary: string }> = {
  'wk-vfc-irving-retirement': {
    tag: '影像致敬 · 温哥华 FC',
    summary: '温哥华 FC 建队队长兼 1 号门将 Callum Irving 宣布退役，留存 120 场出场纪录（11 月 12 日）',
  },
  'wk-2': {
    tag: 'NSL 半决赛 · 11 月 1 日',
    summary: '蒙特利尔 3–0 客胜温哥华 Rise，拿下斯旺加德体育场半决赛首回合',
  },
  'wk-pg-sr-vb-senior-night': {
    tag: '校园体育 · 10 月 29 日',
    summary: '10 月 29 日 Senior Night：Point Grey 排球主场 2–1 击败 University Hill（摄影：Lyna Hu）',
  },
  'wk-pg-stuco-fall-fiesta': {
    tag: '校园活动 · 10 月 29 日',
    summary: 'Point Grey 学生会 10 月 29 日秋季嘉年华 Fall Fiesta 五帧图集（摄影：Lyna Hu）',
  },
  'wk-pg-sr-vb-kitsilano': {
    tag: '校园体育 · 10 月 27 日',
    summary: '10 月 27 日 Point Grey 排球主场 1–2 不敌 Kitsilano（摄影：Lyna Hu）',
  },
  'wk-vfc-3-3-draw': {
    tag: 'CPL · 9 月 23 日',
    summary: '温哥华 FC 补时反超，第 90+7 分钟被国际多伦多读秒追至 3–3',
  },
  'wk-canadians-g2': {
    tag: '加拿大人队 · 9 月 9 日',
    summary: '温哥华加拿大人队十局 5–4 再见尤金，拿下西北联盟总决赛第二战',
  },
  'wk-pgvb-posters': {
    tag: 'STORMFRAME · 海报系列',
    summary: '6 幅视觉海报（SF-01 至 SF-06）：Bela Hartmann 摄影、Thien Lieu 平面设计',
  },
};

const POSTER_ARCHIVE_META_ZH = {
  codeName: 'STORMFRAME',
  kicker: 'STORMFRAME · 视觉海报系列',
  tagline: '体育纪实摄影与平面排版海报',
  description:
    'STORMFRAME 将赛场摄影与克制的网格排版结合，共收录 6 幅 4:5 数字预览海报（SF-01 至 SF-06）。如另有实体印刷版本，均会在详情中分开注明数字版幅与实际印制纸张规格。',
};

const POSTER_EDITIONS_ZH: Record<
  string,
  {
    title: string;
    subtitle: string;
    category: string;
    imageAlt: string;
    location: string;
    dimensions: string;
    printSpec: string;
    paperStock: string;
    cameraSpec?: string;
    editionRun: string;
    backgroundStory: string[];
    designNotes: string;
  }
> = {
  'sf-pgvb-01-focus': {
    title: 'FOCUS — 专注传球（29.10.26）',
    subtitle: '利落的大字排版与网前举球瞬间相交，定格 Point Grey 高年级男排的专注时刻。',
    category: 'PG 高年级男排 · 赛日海报',
    imageAlt:
      'Point Grey 高年级男排主题海报《FOCUS — SET. (29.10.26)》，由 Thien Lieu 设计、Bela Hartmann 摄影，二传手从横向球网画面中探出双手托球，融入深蓝大字排版',
    location: '温哥华 Point Grey 中学主体育馆',
    dimensions: '数字预览：4:5（1080 × 1350 px）',
    printSpec: '印刷版（按需印制）：4:5 裁切，300 克哑光艺术纯棉纸',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 赛季系列',
    backgroundStory: [
      '为 Point Grey 中学高年级男排 2026 赛季打造的《FOCUS》以克制的版面结构，凝练发球与组织进攻前的一瞬屏息。Bela Hartmann 的场边镜头定格二传手网前抬臂托球、目光紧锁排球的刹那。',
      '设计师 Thien Lieu 将球网画面裁切为利落的横幅视窗，让队员扬起的双臂破框探入粗体深蓝大字“FOCUS”之中，悬空的排球自然嵌在字母“C”上方，与“29.10.26”及右下角“SET.”构成视觉平衡。',
    ],
    designNotes: '大片米白留白衬托深蓝大字，破框人物剪影令照片窗口与标题排版产生层次。',
  },
  'sf-pgvb-02-hounds-united': {
    title: 'HOUNDS UNITED — 灰狗同心',
    subtitle: 'Point Grey 高年级男排全队合影与校徽徽章、深蓝大字及团队宣言融为一体。',
    category: 'PG 高年级男排 · 团队海报',
    imageAlt:
      'Point Grey 高年级男排主题海报《HOUNDS UNITED》，由 Thien Lieu 设计、Bela Hartmann 摄影，将全队深蓝球衣合影、PG 校徽、前景人物剪影与团队宣言分层排版',
    location: '温哥华 Point Grey 中学',
    dimensions: '数字预览：4:5（1080 × 1350 px）',
    printSpec: '印刷版（按需印制）：4:5 裁切，300 克哑光艺术纯棉纸',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 团队特辑',
    backgroundStory: [
      '以 Bela Hartmann 拍摄的全队合影为核心，《HOUNDS UNITED》定格了 Point Grey 高年级男排并肩欢笑的时刻——深蓝战袍（22 号、17 号、7 号、4 号、6 号、10 号等）展现球队在季后赛征程中的凝聚力。',
      'Thien Lieu 将圆角合照叠加在“HOUNDS UNITED”标题前，右侧嵌入 PG 校徽，左下角结合前景人物剪影、深蓝条纹色块与团队宣言。',
    ],
    designNotes: '融合独立杂志分层拼贴、深蓝几何条块与精致小字宣言。',
  },
  'sf-pgvb-03-grounded': {
    title: 'GROUNDED. — 2026 凝聚与起跳',
    subtitle: '深蓝与黑白双幅构图，将赛场欢笑围拢与地板球鞋特写并置呈现。',
    category: 'PG 高年级男排 · 视觉海报',
    imageAlt:
      'Point Grey 高年级男排主题海报《GROUNDED. 2026》，由 Thien Lieu 设计、Bela Hartmann 摄影，上方为深蓝衬底黑白围拢合影，下方为体育馆地板球鞋特写与穿插大字',
    location: '温哥华 Point Grey 中学',
    dimensions: '数字预览：4:5（1080 × 1350 px）',
    printSpec: '印刷版（按需印制）：4:5 裁切，300 克哑光艺术纯棉纸',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 年 10 月 29 日特辑',
    backgroundStory: [
      '由 Bela Hartmann 于 2026 年 10 月 29 日拍摄，《GROUNDED.》将排球赛场上两种视角并置——上方是队员围拢欢笑的瞬间，下方是木地板上的球鞋与长袜特写。',
      'Thien Lieu 采用上下对半分屏构图：上半幅以深蓝包裹居中黑白方图，辅以裁切的“20 / 26”数字；下半幅将白色“GRO”字母穿插于前景虚化与球鞋之间。',
    ],
    designNotes: '50/50 上下分屏结构，结合竖排小字与景深遮罩文字穿插技法。',
  },
  'sf-pgvb-04-zones-day-1': {
    title: 'ZONES DAY 1 RESULTS — 几何跃起战报',
    subtitle: '质感钴蓝弧形几何与六边形网纹交织，衬托 Point Grey 攻手腾空引臂扣杀的瞬间。',
    category: 'PG 高年级男排 · 季后赛海报',
    imageAlt:
      'Point Grey 高年级男排分区赛海报《ZONES DAY 1 RESULTS》，由 Thien Lieu 设计、Bela Hartmann 摄影，攻手腾空引臂扣杀，背景为钴蓝几何弧线与六边形球网纹样',
    location: '温哥华分区赛（Zones）首日',
    dimensions: '数字预览：4:5（1080 × 1350 px）',
    printSpec: '印刷版（按需印制）：4:5 裁切，300 克哑光艺术纯棉纸',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 分区赛系列',
    backgroundStory: [
      '为分区赛首日战报制作，Bela Hartmann 的高速快门定格 Point Grey 高年级男排攻手跃至高点、右臂充分后引准备扣球的姿态。',
      'Thien Lieu 在人物背后构筑钴蓝与天蓝几何半圆阵列，并叠印细密白色六边形网纹，突出扣球起跳的纵深感。',
    ],
    designNotes: '孔版颗粒质感多层次蓝调半圆模块，叠加纤细白色六边形网纹。',
  },
  'sf-pgvb-05-fifth-in-cities': {
    title: '5TH IN CITIES — 温哥华市赛第五名',
    subtitle: '单色印刷质感海报，以跃动灰狗徽标与凌空击球剪影记录 Point Grey 高年级男排市赛第五名。',
    category: 'PG 高年级男排 · 市赛纪念海报',
    imageAlt:
      'Point Grey 高年级男排市赛纪念海报《5TH IN CITIES》，由 Thien Lieu 设计、Bela Hartmann 摄影，暖白底纸排布炭黑深蓝大字与灰狗标志，凌空扣球球员剪影贯穿画面',
    location: '温哥华市高中排球锦标赛',
    dimensions: '数字预览：4:5（1080 × 1350 px）',
    printSpec: '印刷版（按需印制）：4:5 裁切，300 克暖白典藏艺术纸',
    paperStock: '300 克暖白典藏艺术纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 市赛收官纪念版',
    backgroundStory: [
      '为纪念 Point Grey 高年级男排在温哥华市锦标赛取得第五名，Bela Hartmann 捕捉下空中舒展扣球瞬间作为画面核心。',
      'Thien Lieu 在暖白底纸与外框内排布深蓝炭黑大字墙——“5TH”、圆角几何模块、灰狗徽标、“IN”与“CITIES”交错组合。',
    ],
    designNotes: '双色深蓝黑与暖米白印刷基调，辅以中性复古单色影调处理。',
  },
  'sf-pgfh-06-double-exposure': {
    title: 'BEYOND THE CAGE — 22 号双重曝光',
    subtitle: '高调双重曝光海报，将迈向阳光草坪的 Point Grey 女子曲棍球 22 号身影融入半透明 Mazon 门将头盔轮廓之中。',
    category: 'PG 女子曲棍球 · 视觉海报',
    imageAlt:
      'Point Grey 女子曲棍球双重曝光海报《BEYOND THE CAGE》，Bela Hartmann 摄影创作，白色球衣 22 号队员持杆走向阳光草坪的身影与半透明 Mazon 门将头盔叠合于纯白留白中',
    location: '温哥华 Point Grey 中学草坪球场',
    dimensions: '数字预览：4:5（1280 × 1600 px）',
    printSpec: '印刷版（按需印制）：4:5 裁切，300 克哑光艺术纯棉纸',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影与双重曝光创作：Bela Hartmann',
    editionRun: 'Point Grey 女子曲棍球 · 2026 视觉特辑',
    backgroundStory: [
      '由摄影师 Bela Hartmann 在女子曲棍球主场拍摄并创作，《BEYOND THE CAGE》以双重曝光手法将两种赛场尺度融进同一画面。',
      '在白色留白之上，手持球杆迈向阳光草坪的 22 号队员，与半透明的 Mazon 门将头盔及金属护网叠合。',
    ],
    designNotes: '高调纯白留白结合双重曝光叠化技法，纳入 4:5 竖版画幅。',
  },
};

const THOUGHTS_OF_THE_DAY_ZH: Record<
  string,
  {
    quote: string;
    author: string;
    role: string;
    context: string;
  }
> = {};

export function localizeNavSections(sections: NavSectionMeta[], locale: Locale): NavSectionMeta[] {
  if (locale === 'en') return sections;
  return sections.map((section) => {
    const tr = NAV_SECTIONS_ZH[section.id];
    if (!tr) return section;
    return {
      ...section,
      label: tr.label,
      deskNote: tr.deskNote,
    };
  });
}

export function localizeSportsSubSections(
  subs: { id: SportsSubSection; label: string; deskNote: string }[],
  locale: Locale,
): { id: SportsSubSection; label: string; deskNote: string }[] {
  if (locale === 'en') return subs;
  return subs.map((sub) => {
    const tr = SPORTS_SUB_SECTIONS_ZH[sub.id];
    if (!tr) return sub;
    return {
      ...sub,
      label: tr.label,
      deskNote: tr.deskNote,
    };
  });
}

export function localizeCampusSubSections(
  subs: { id: CampusSubSection; label: string; deskNote: string }[],
  locale: Locale,
): { id: CampusSubSection; label: string; deskNote: string }[] {
  if (locale === 'en') return subs;
  return subs.map((sub) => {
    const tr = CAMPUS_SUB_SECTIONS_ZH[sub.id];
    if (!tr) return sub;
    return {
      ...sub,
      label: tr.label,
      deskNote: tr.deskNote,
    };
  });
}

export function localizeWeeklyReports(
  reports: WeeklyReportItem[],
  locale: Locale,
): WeeklyReportItem[] {
  if (locale === 'en') return reports;
  return reports.map((report) => {
    const tr = WEEKLY_MATCH_REPORTS_ZH[report.id];
    if (!tr) return report;
    return {
      ...report,
      tag: tr.tag,
      summary: tr.summary,
    };
  });
}

export function localizePosterMeta(locale: Locale) {
  return locale === 'zh' ? POSTER_ARCHIVE_META_ZH : POSTER_ARCHIVE_META;
}

export function localizePosters(posters: PosterEdition[], locale: Locale): PosterEdition[] {
  if (locale === 'en') return posters;
  return posters.map((poster) => {
    const tr = POSTER_EDITIONS_ZH[poster.id];
    if (!tr) return poster;
    return {
      ...poster,
      title: tr.title,
      subtitle: tr.subtitle,
      category: tr.category,
      imageAlt: tr.imageAlt,
      location: tr.location,
      dimensions: tr.dimensions,
      printSpec: tr.printSpec,
      paperStock: tr.paperStock,
      cameraSpec: tr.cameraSpec ?? poster.cameraSpec,
      editionRun: tr.editionRun,
      backgroundStory: tr.backgroundStory,
      designNotes: tr.designNotes,
    };
  });
}

export function localizeThoughts(thoughts: DailyThought[], locale: Locale): DailyThought[] {
  if (locale === 'en') return thoughts;
  return thoughts.map((thought) => {
    const tr = THOUGHTS_OF_THE_DAY_ZH[thought.id];
    if (!tr) return thought;
    return {
      ...thought,
      quote: tr.quote,
      author: tr.author,
      role: tr.role,
      context: tr.context,
    };
  });
}

export function localizeArticle(article: Article, locale: Locale): Article {
  if (locale === 'en') return article;
  const tr = ARTICLE_TRANSLATIONS_ZH[article.id];
  const meta = ARTICLE_EDITORIAL_META[article.id];
  if (!tr && !meta) return article;

  const localizedCategory =
    article.primarySection === 'vssaa'
      ? 'VSSAA'
      : article.primarySection === 'campus'
        ? '校园生活'
        : article.primarySection === 'supporter-culture'
          ? 'Vancouver Southsiders'
          : article.primarySection === 'ubc'
            ? 'UBC 雷鸟队'
            : article.channel === 'cityscapes'
              ? '城市景观'
              : tr?.categoryLabel ?? article.categoryLabel;

  return {
    ...article,
    categoryLabel: localizedCategory,
    seriesLabel: tr?.seriesLabel !== undefined ? tr.seriesLabel : article.seriesLabel,
    headline: meta?.headlineZh ?? tr?.headline ?? article.headline,
    deck: tr?.deck ?? article.deck,
    authorRole: tr?.authorRole ?? article.authorRole,
    imageAlt: tr?.photoCaption ?? article.imageAlt,
    photoCredit: tr?.photoCredit ?? article.photoCredit,
    photoCaption: tr?.photoCaption ?? article.photoCaption,
    topics: tr?.topics ?? article.topics,
    body: tr?.body ?? article.body,
    pullQuote: tr?.pullQuote ?? article.pullQuote,
    tribute: tr?.tribute ?? article.tribute,
    roster: tr?.roster ?? article.roster,
    footerByline: tr?.footerByline !== undefined ? tr.footerByline : article.footerByline,
    venue: meta?.venueZh ?? article.venue,
    coverageScope: meta?.coverageScopeZh ?? article.coverageScope,
    editorialNote: meta?.editorialNoteZh ?? article.editorialNote,
    correction: meta?.correctionZh ?? article.correction,
    galleryFrames: article.galleryFrames?.map((frame) => {
      const frameTr = tr?.galleryFrames?.[frame.id];
      if (!frameTr) return frame;
      return {
        ...frame,
        caption: frameTr.caption,
        alt: frameTr.caption,
        exif: frameTr.exif,
        photographer: frameTr.photographer ?? frame.photographer,
      };
    }),
    videoMeta: article.videoMeta
      ? {
          ...article.videoMeta,
          credit: article.videoMeta.creditZh ?? article.videoMeta.credit,
          chapters: article.videoMeta.chapters.map((chapter) => ({
            ...chapter,
            label: tr?.videoChapters?.[chapter.timestamp] ?? chapter.label,
          })),
          clips: article.videoMeta.clips?.map((clip) => ({
            ...clip,
            title: clip.titleZh ?? clip.title,
            credit: clip.creditZh ?? clip.credit,
            chapters: clip.chapters.map((chapter) => ({
              ...chapter,
              label:
                tr?.videoClipChapters?.[clip.id]?.[chapter.timestamp] ??
                tr?.videoChapters?.[chapter.timestamp] ??
                chapter.label,
            })),
          })),
        }
      : undefined,
  };
}

export function localizeArticles(articles: Article[], locale: Locale): Article[] {
  if (locale === 'en') return articles;
  return articles.map((article) => localizeArticle(article, locale));
}

export function localizeValidationError(rawError: string | undefined, locale: Locale): string {
  if (locale === 'en') {
    return rawError ?? UI_STRINGS.en.emailInvalidDefault;
  }
  if (!rawError) return UI_STRINGS.zh.emailInvalidDefault;
  if (rawError.includes('Please enter an email address')) {
    return '请输入用于接收更新提醒的电子邮箱。';
  }
  if (rawError.includes('Enter a valid email address')) {
    return '请输入有效的电子邮箱地址（例如 reader@example.com）。';
  }
  return rawError;
}
