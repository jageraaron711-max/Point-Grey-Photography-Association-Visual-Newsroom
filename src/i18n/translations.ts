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
import { ARTICLE_TRANSLATIONS_ZH } from './articleTranslationsZh';

export function getNextLocale(current: Locale): Locale {
  return current === 'en' ? 'zh' : 'en';
}

export interface UIStrings {
  // Header & Navigation
  openMenuAria: string;
  closeMenuAria: string;
  frontPageAria: string;
  emblemAlt: string;
  primarySectionsAria: string;
  mobileSectionsAria: string;
  frontPage: string;
  proSports: string;
  ubcThunderbirds: string;
  campusSports: string;
  campusEvents: string;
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
  searchDispatchesAria: string;
  searchPlaceholder: string;
  clearSearchAria: string;
  searchLabel: string;

  // Hero & Channel sections
  heroSectionAria: string;
  latestNews: string;
  breakingLabel: string;
  breakingDispatchAria: string;
  readTributeLabel: string;
  sportsDivisionsAria: string;
  campusDivisionsAria: string;
  allSectionPrefix: string;
  readDispatch: string;
  moreInPrefix: string;
  archiveSubtitle: string;

  // Filtered feed
  savedReadingListTitle: string;
  personalArchiveSubtitle: string;
  searchResultsSubtitle: string;
  topicArchiveSubtitle: string;
  dispatchesFallbackTitle: string;
  returnToFrontPage: string;
  noStoriesFound: string;
  noStoriesFoundHint: string;
  clearFilter: string;

  // Morning Briefing
  morningBriefingKicker: string;
  morningBriefingHeading: string;
  morningBriefingDesc: string;
  alertsActiveLabel: string;
  alertsAlreadySubscribed: string;
  alertsConfirmed: string;
  alertsDefaultStatus: string;
  changeEmail: string;
  emailSrLabel: string;
  emailPlaceholder: string;
  emailInvalidDefault: string;
  emailSaveError: string;
  morningBriefingFootNote: string;
  readersSubscribed: (count: number) => string;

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
  useAnotherEmail: string;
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
  listenUnsupportedAria: string;
  listenUnsupportedTitle: string;
  pauseNarrationAria: string;
  resumeNarrationAria: string;
  listenStoryAria: (minutes: number) => string;
  listenStoryTitle: (minutes: number) => string;
  pauseLabel: string;
  resumeLabel: string;
  listenLabel: string;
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
  narrationError: string;
  dismissLabel: string;
  listeningStatus: string;
  pausedStatus: string;
  storyAudioFallback: string;
  minUnit: string;
  speedAria: (rate: number) => string;
  stopNarrationAria: string;
  stopLabel: string;
  playingVideoPrefix: string;
  dispatchFallback: string;
  previewVideoLabel: (duration: string) => string;
  frameCounter: (current: number, total: number) => string;
  viewFrameAria: (index: number) => string;
  topicsLabel: string;

  // Poster Gallery & Lightbox
  inspectPosterAria: (code: string, title: string) => string;
  prevPosterAria: string;
  nextPosterAria: string;
  closePosterAria: string;
  archivalProofSuffix: string;
  backgroundStoryHeading: string;
  designPrintNotesHeading: string;
  posterDesignLabel: string;
  photographyByLabel: string;
  locationLabel: string;
  cameraOpticsLabel: string;
  printSpecLabel: string;
  editionLabel: string;

  // Thought of the Day & Footer
  thoughtOfTheDay: string;
  nextReflection: string;
  footerClubLine: string;
  footerSaved: (count: number) => string;
  footerAlertsPrefix: string;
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
  modeMapsLabel: string;
  modeMapsDesc: string;
  modeFastLabel: string;
  modeFastDesc: string;
  assistantWelcome: string;
  suggestedPrompts: string;
  starterPrompts: {
    search: string[];
    maps: string[];
    fast: string[];
  };
  mapsSourcesHeading: string;
  searchSourcesHeading: string;
  consultingDesk: string;
  recordingStatus: string;
  transcribingStatus: string;
  stopVoiceAria: string;
  startVoiceAria: string;
  stopVoiceTitle: string;
  startVoiceTitle: string;
  askDeskInputSr: string;
  placeholderMaps: string;
  placeholderSearch: string;
  placeholderFast: string;
  sendAria: string;
  sendLabel: string;
  micUnsupported: string;
  recordingTooShort: string;
  transcribeFailed: string;
  noSpeechDetected: string;
  micDenied: string;
  assistantReachError: string;
  assistantGenericError: string;
  audioReadError: string;
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  en: {
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    frontPageAria: 'PG Visual Newsroom Front Page',
    emblemAlt: 'PG Visual Newsroom official emblem',
    primarySectionsAria: 'Primary sections',
    mobileSectionsAria: 'Mobile sections',
    frontPage: 'Front Page',
    proSports: 'Pro Sports',
    ubcThunderbirds: 'UBC Thunderbirds',
    campusSports: 'Campus Sports',
    campusEvents: 'Campus Events',
    askDesk: 'Ask Desk',
    askDeskAria: 'Open Newsroom Desk assistant',
    askDeskTitle: 'Open Newsroom Desk (Search, Maps & Voice)',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeAutoAria: 'Theme: Follow System (click to switch to Light)',
    themeLightAria: 'Theme: Light Mode (click to switch to Dark)',
    themeDarkAria: 'Theme: Dark Mode (click to follow System)',
    subscribe: 'Subscribe',
    languageSwitchLabel: '中文',
    languageSwitchAria: 'Switch language to Simplified Chinese',
    languageSwitchTitle: '切换至中文 (Switch to Chinese)',
    weeklyReportsAria: 'Weekly Match Reports',
    weeklyReportsLabel: 'Weekly Reports',
    searchDispatchesAria: 'Search dispatches',
    searchPlaceholder: 'Search stories...',
    clearSearchAria: 'Clear search',
    searchLabel: 'Search',

    heroSectionAria: 'Top visual story and latest news',
    latestNews: 'Latest News',
    breakingLabel: 'BREAKING',
    breakingDispatchAria: 'Breaking News Dispatch',
    readTributeLabel: 'Read Tribute',
    sportsDivisionsAria: 'Sports divisions',
    campusDivisionsAria: 'Campus Life divisions',
    allSectionPrefix: 'All',
    readDispatch: 'Read Dispatch',
    moreInPrefix: 'More in',
    archiveSubtitle: 'Archive',

    savedReadingListTitle: 'Saved Reading List',
    personalArchiveSubtitle: 'Personal Archive',
    searchResultsSubtitle: 'Search Results',
    topicArchiveSubtitle: 'Topic Archive',
    dispatchesFallbackTitle: 'Dispatches',
    returnToFrontPage: 'Return to Front Page',
    noStoriesFound: 'No stories found',
    noStoriesFoundHint:
      'No published stories matched your current search. Return to the front page to browse all sections.',
    clearFilter: 'Clear filter',

    morningBriefingKicker: 'Morning Briefing',
    morningBriefingHeading: 'New Sports Galleries, Cityscapes & STORMFRAME Drops — Straight to Your Inbox',
    morningBriefingDesc:
      'Sign up with your email so Point Grey Secondary School Photography Club can notify you first whenever new school sports, pro sideline stories, or poster editions go live.',
    alertsActiveLabel: 'Dispatch Alerts Active',
    alertsAlreadySubscribed: 'Your email is already on the Morning Briefing & upload alert list.',
    alertsConfirmed:
      'Confirmed — you will be notified first whenever PG Visual Newsroom publishes new stories.',
    alertsDefaultStatus:
      'You will be notified first when new PG Visual Newsroom reports are uploaded.',
    changeEmail: 'Change email',
    emailSrLabel: 'Email address for Morning Briefing',
    emailPlaceholder: 'Enter your email address (e.g. reader@pgss.ca)',
    emailInvalidDefault: 'Enter a valid email address.',
    emailSaveError: 'Unable to save email subscription.',
    morningBriefingFootNote: 'Instant upload alerts & Morning Briefing · Free for Point Grey readers',
    readersSubscribed: (count) => `${count} ${count === 1 ? 'reader' : 'readers'} subscribed`,

    dispatchEmailAlerts: 'Dispatch Email Alerts',
    subscribeModalTitle: 'Get Notified When New Stories Go Live',
    closeSubscribeAria: 'Close subscription dialog',
    preferencesUpdated: 'Alert Preferences Updated',
    subscribedHeading: 'You’re Subscribed to PG Visual Newsroom',
    subscribedInstantBody:
      'immediately whenever Point Grey Secondary Photography Club uploads new sports galleries, cityscapes, or STORMFRAME posters.',
    subscribedMorningBody:
      'with our curated Morning Briefing digest whenever new campus and pro dispatches publish.',
    weWillNotifyPrefix: 'We will notify',
    returnToNewsroom: 'Return to Newsroom',
    useAnotherEmail: 'Use Another Email',
    subscribeIntro:
      'Sign up free with your email so Point Grey Secondary School Photography Club can alert you first whenever new sports dispatches, cityscapes, or STORMFRAME posters are uploaded.',
    notificationCadence: 'Notification Cadence',
    instantAlertsTitle: 'Instant Upload Alerts',
    instantAlertsDesc: 'First-to-know email the moment new matchday galleries go live',
    morningBriefingTitle: 'Morning Briefing',
    morningBriefingOptionDesc: 'Single curated roundup of sports, cityscapes & poster drops',
    emailAddressLabel: 'Email Address',
    subscribeCta: 'Subscribe for Dispatch Alerts',
    alertListCount: (count) =>
      `${count} ${count === 1 ? 'reader' : 'readers'} currently on the alert list`,

    listenUnsupportedAria: 'Audio narration is not supported in this browser',
    listenUnsupportedTitle: 'Text-to-speech is not supported in this browser',
    pauseNarrationAria: 'Pause story narration',
    resumeNarrationAria: 'Resume story narration',
    listenStoryAria: (minutes) => `Listen to story (${minutes} min read)`,
    listenStoryTitle: (minutes) => `Listen to story (~${minutes} min)`,
    pauseLabel: 'Pause',
    resumeLabel: 'Resume',
    listenLabel: 'Listen',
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
    narrationError: 'Audio narration could not be started on this device.',
    dismissLabel: 'Dismiss',
    listeningStatus: 'Listening',
    pausedStatus: 'Paused',
    storyAudioFallback: 'Story Audio',
    minUnit: 'min',
    speedAria: (rate) => `Narration speed ${rate}x (click to change)`,
    stopNarrationAria: 'Stop story narration',
    stopLabel: 'Stop',
    playingVideoPrefix: 'Playing:',
    dispatchFallback: 'Dispatch',
    previewVideoLabel: (duration) => `Preview Video (${duration})`,
    frameCounter: (current, total) => `Frame ${current} / ${total}`,
    viewFrameAria: (index) => `View frame ${index}`,
    topicsLabel: 'Topics:',

    inspectPosterAria: (code, title) =>
      `Inspect ${code} ${title} poster and read background story`,
    prevPosterAria: 'Previous poster edition',
    nextPosterAria: 'Next poster edition',
    closePosterAria: 'Close poster view',
    archivalProofSuffix: 'ARCHIVAL PROOF',
    backgroundStoryHeading: 'Background Story',
    designPrintNotesHeading: 'Design & Print Notes',
    posterDesignLabel: 'Poster Design',
    photographyByLabel: 'Photography',
    locationLabel: 'Location',
    cameraOpticsLabel: 'Camera / Optics',
    printSpecLabel: 'Print Spec',
    editionLabel: 'Edition',

    thoughtOfTheDay: 'Thought of the Day',
    nextReflection: 'Next reflection',
    footerClubLine: 'Point Grey Secondary School Photography Club · West 37th Avenue, Vancouver',
    footerSaved: (count) => `Saved (${count})`,
    footerAlertsPrefix: 'Alerts:',
    footerEmailAlerts: 'Email Alerts',
    footerCopyright: '© 2026 PG Visual Newsroom — Point Grey Secondary School Photography Club.',
    footerMetaLine: 'Vancouver · Sports · Cityscapes · STORMFRAME',

    assistantTitle: 'Newsroom Desk',
    assistantSubtitle: 'PG Visual Newsroom · Search, Maps & Voice Notes',
    clearConversationAria: 'Clear conversation',
    closeAssistantAria: 'Close Newsroom Desk',
    groundingModeAria: 'Assistant grounding mode',
    modeSearchLabel: 'Web Search',
    modeSearchDesc: 'Live Google Search grounding for recent Vancouver sports & photography news',
    modeMapsLabel: 'Maps & Venues',
    modeMapsDesc: 'Google Maps grounding for stadiums, gyms, and cityscape photo spots',
    modeFastLabel: 'Quick Desk',
    modeFastDesc: 'Low-latency newsroom chat for camera settings, captions & poster craft',
    assistantWelcome:
      'Ask for live Vancouver sports updates with Google Search, scout photography venues with Google Maps, or tap the microphone to transcribe spoken field notes.',
    suggestedPrompts: 'Suggested Prompts',
    starterPrompts: {
      search: [
        'What are the latest Vancouver Canucks scores and upcoming home schedule?',
        'What major high school basketball tournaments happen in British Columbia?',
      ],
      maps: [
        'Recommend three scenic blue-hour skyline viewpoints near Point Grey Secondary in Vancouver.',
        'Where are the best track & field stadiums or rowing docks near False Creek?',
      ],
      fast: [
        'Suggest shutter speed and ISO starting points for shooting high school gym basketball.',
        'Give me 3 punchy broadsheet headlines for a rainy Vancouver dusk photo essay.',
      ],
    },
    mapsSourcesHeading: 'Google Maps Sources',
    searchSourcesHeading: 'Google Search Sources',
    consultingDesk: 'Consulting Newsroom Desk...',
    recordingStatus: 'Recording voice note — tap stop to transcribe...',
    transcribingStatus: 'Transcribing audio...',
    stopVoiceAria: 'Stop voice recording',
    startVoiceAria: 'Record voice note to transcribe',
    stopVoiceTitle: 'Stop recording',
    startVoiceTitle: 'Dictate via microphone',
    askDeskInputSr: 'Ask the Newsroom Desk',
    placeholderMaps: 'Ask about Vancouver venues or viewpoints...',
    placeholderSearch: 'Ask about live sports, scores, or photography...',
    placeholderFast: 'Ask the Newsroom Desk...',
    sendAria: 'Send message',
    sendLabel: 'Send',
    micUnsupported: 'Microphone recording is not supported in this browser.',
    recordingTooShort: 'Recording was too short. Hold and speak clearly, then stop.',
    transcribeFailed: 'Could not transcribe audio.',
    noSpeechDetected: 'No speech was detected in the recording.',
    micDenied: 'Microphone access was denied. Enable mic permissions to dictate.',
    assistantReachError: 'Unable to reach the Newsroom Assistant.',
    assistantGenericError: 'Something went wrong while contacting the desk.',
    audioReadError: 'Could not read recorded audio data.',
  },

  zh: {
    openMenuAria: '打开导航菜单',
    closeMenuAria: '关闭导航菜单',
    frontPageAria: 'PG 视觉新闻社首页',
    emblemAlt: 'PG 视觉新闻社官方徽标',
    primarySectionsAria: '主栏目导航',
    mobileSectionsAria: '移动端栏目导航',
    frontPage: '头版首页',
    proSports: '职业体育',
    ubcThunderbirds: 'UBC 雷鸟队',
    campusSports: '校园体育',
    campusEvents: '校园活动',
    askDesk: '问编辑部',
    askDeskAria: '打开新闻编辑部助手',
    askDeskTitle: '打开新闻编辑部（搜索、地图与语音笔记）',
    themeAuto: '自动',
    themeLight: '浅色',
    themeDark: '深色',
    themeAutoAria: '主题：跟随系统（点击切换至浅色模式）',
    themeLightAria: '主题：浅色模式（点击切换至深色模式）',
    themeDarkAria: '主题：深色模式（点击切换至跟随系统）',
    subscribe: '订阅提醒',
    languageSwitchLabel: 'EN',
    languageSwitchAria: 'Switch language to English',
    languageSwitchTitle: 'Switch to English (切换至英文)',
    weeklyReportsAria: '每周赛事速报',
    weeklyReportsLabel: '每周速报',
    searchDispatchesAria: '搜索报道',
    searchPlaceholder: '搜索文章或摄影师...',
    clearSearchAria: '清空搜索',
    searchLabel: '搜索',

    heroSectionAria: '头条视觉专题与最新动态',
    latestNews: '最新动态',
    breakingLabel: '突发 BREAKING',
    breakingDispatchAria: '突发新闻快讯',
    readTributeLabel: '阅读致敬全文',
    sportsDivisionsAria: '体育频道分区',
    campusDivisionsAria: '校园生活分区',
    allSectionPrefix: '全部',
    readDispatch: '阅读全文',
    moreInPrefix: '更多',
    archiveSubtitle: '往期档案',

    savedReadingListTitle: '我的收藏列表',
    personalArchiveSubtitle: '个人阅读档案',
    searchResultsSubtitle: '搜索结果',
    topicArchiveSubtitle: '主题归档',
    dispatchesFallbackTitle: '视觉报道',
    returnToFrontPage: '返回头版',
    noStoriesFound: '未找到相关报道',
    noStoriesFoundHint: '当前搜索条件暂无匹配内容，请返回头版浏览全部栏目。',
    clearFilter: '清除筛选',

    morningBriefingKicker: '晨间简报',
    morningBriefingHeading: '最新体育图集、城市风貌与 STORMFRAME 海报 —— 第一时间送达邮箱',
    morningBriefingDesc:
      '留下您的邮箱，Point Grey 中学摄影社将在校园体育、职业赛场报道或全新海报上线时第一时间通知您。',
    alertsActiveLabel: '推送提醒已开启',
    alertsAlreadySubscribed: '该邮箱已在晨间简报与更新提醒名单中。',
    alertsConfirmed: '订阅成功 —— PG 视觉新闻社发布新报道时将第一时间通知您。',
    alertsDefaultStatus: 'PG 视觉新闻社上线新报道时，您将第一时间收到邮件提醒。',
    changeEmail: '更换邮箱',
    emailSrLabel: '用于接收晨间简报的电子邮箱',
    emailPlaceholder: '请输入电子邮箱（例如 reader@pgss.ca）',
    emailInvalidDefault: '请输入有效的电子邮箱地址。',
    emailSaveError: '暂时无法保存订阅信息。',
    morningBriefingFootNote: '即时上线通知与晨间简报 · Point Grey 读者免费订阅',
    readersSubscribed: (count) => `已有 ${count} 位读者订阅`,

    dispatchEmailAlerts: '邮件更新提醒',
    subscribeModalTitle: '新报道上线，第一时间获悉',
    closeSubscribeAria: '关闭订阅弹窗',
    preferencesUpdated: '推送偏好已更新',
    subscribedHeading: '您已订阅 PG 视觉新闻社',
    subscribedInstantBody:
      '—— 每当 Point Grey 中学摄影社上传全新体育图集、城市风貌或 STORMFRAME 海报时即刻发送通知。',
    subscribedMorningBody:
      '—— 每当校园与职业体育新报道发布时，为您送达精选晨间简报汇总。',
    weWillNotifyPrefix: '我们将发送通知至',
    returnToNewsroom: '返回新闻社',
    useAnotherEmail: '改用其他邮箱',
    subscribeIntro:
      '免费登记您的电子邮箱，Point Grey 中学摄影社将在体育现场图集、城市风貌与 STORMFRAME 海报发布时抢先告知。',
    notificationCadence: '推送频率',
    instantAlertsTitle: '即时上线提醒',
    instantAlertsDesc: '全新赛日图集一经发布，立即发信提醒',
    morningBriefingTitle: '晨间精选简报',
    morningBriefingOptionDesc: '汇总体育、城市风貌与海报上新的单封精选通讯',
    emailAddressLabel: '电子邮箱',
    subscribeCta: '确认订阅推送提醒',
    alertListCount: (count) => `当前共有 ${count} 位读者在推送名单中`,

    listenUnsupportedAria: '当前浏览器不支持语音朗读',
    listenUnsupportedTitle: '当前浏览器不支持文字转语音朗读',
    pauseNarrationAria: '暂停文章朗读',
    resumeNarrationAria: '继续文章朗读',
    listenStoryAria: (minutes) => `收听本文（约 ${minutes} 分钟）`,
    listenStoryTitle: (minutes) => `语音朗读本文（约 ${minutes} 分钟）`,
    pauseLabel: '暂停',
    resumeLabel: '继续',
    listenLabel: '听全文',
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
    narrationError: '当前设备暂时无法启动语音朗读。',
    dismissLabel: '关闭',
    listeningStatus: '正在朗读',
    pausedStatus: '已暂停',
    storyAudioFallback: '全文朗读',
    minUnit: '分钟',
    speedAria: (rate) => `当前语速 ${rate} 倍（点击切换）`,
    stopNarrationAria: '停止文章朗读',
    stopLabel: '停止',
    playingVideoPrefix: '正在播放：',
    dispatchFallback: '现场片段',
    previewVideoLabel: (duration) => `预览视频（${duration}）`,
    frameCounter: (current, total) => `第 ${current} / ${total} 帧`,
    viewFrameAria: (index) => `查看第 ${index} 帧`,
    topicsLabel: '关联标签：',

    inspectPosterAria: (code, title) => `查看 ${code} ${title} 海报并阅读幕后故事`,
    prevPosterAria: '上一张海报',
    nextPosterAria: '下一张海报',
    closePosterAria: '关闭海报详情',
    archivalProofSuffix: '典藏印样',
    backgroundStoryHeading: '幕后故事',
    designPrintNotesHeading: '设计与印制说明',
    posterDesignLabel: '海报设计',
    photographyByLabel: '摄影拍摄',
    locationLabel: '拍摄地点',
    cameraOpticsLabel: '器材与参数',
    printSpecLabel: '印制规格',
    editionLabel: '发行版次',

    thoughtOfTheDay: '每日一思',
    nextReflection: '下一则随想',
    footerClubLine: 'Point Grey 中学摄影社 · 温哥华西 37 街',
    footerSaved: (count) => `已收藏 (${count})`,
    footerAlertsPrefix: '已订阅：',
    footerEmailAlerts: '邮件提醒',
    footerCopyright: '© 2026 PG 视觉新闻社 — Point Grey 中学摄影社。',
    footerMetaLine: '温哥华 · 体育 · 城市风貌 · STORMFRAME',

    assistantTitle: '新闻编辑部助手',
    assistantSubtitle: 'PG 视觉新闻社 · 实时搜索、地图踩点与语音速记',
    clearConversationAria: '清空对话',
    closeAssistantAria: '关闭新闻编辑部助手',
    groundingModeAria: '助手检索模式',
    modeSearchLabel: '网络搜索',
    modeSearchDesc: '接入实时 Google 搜索，查询温哥华最新体育赛事与摄影资讯',
    modeMapsLabel: '地图踩点',
    modeMapsDesc: '接入 Google 地图，探索体育场馆与温哥华城市机位',
    modeFastLabel: '快速问答',
    modeFastDesc: '低延迟编辑部对话，解答相机参数、图注与海报排版问题',
    assistantWelcome:
      '可通过 Google 搜索查询温哥华最新赛况、使用 Google 地图发掘摄影机位，或点击麦克风将现场口述笔记转为文字。',
    suggestedPrompts: '推荐提问',
    starterPrompts: {
      search: [
        '温哥华加人队（Vancouver Canucks）最近比分与接下来的主场赛程是什么？',
        '不列颠哥伦比亚省有哪些重要的高中篮球锦标赛？',
      ],
      maps: [
        '推荐温哥华 Point Grey 中学附近三个适合拍蓝调时刻天际线的观景点。',
        '福溪（False Creek）附近有哪些最佳的田径场或赛艇码头拍摄点？',
      ],
      fast: [
        '拍摄高中体育馆室内篮球赛时，快门速度和 ISO 建议如何起步设置？',
        '帮我为一组雨夜温哥华暮色摄影专题起 3 个有力的大报标题。',
      ],
    },
    mapsSourcesHeading: 'Google 地图参考来源',
    searchSourcesHeading: 'Google 搜索参考来源',
    consultingDesk: '正在连线新闻编辑部...',
    recordingStatus: '正在录制语音笔记 —— 点击停止即可转写...',
    transcribingStatus: '正在转写语音...',
    stopVoiceAria: '停止录音',
    startVoiceAria: '录制语音笔记并转写',
    stopVoiceTitle: '停止录音',
    startVoiceTitle: '通过麦克风语音输入',
    askDeskInputSr: '向新闻编辑部提问',
    placeholderMaps: '询问温哥华场馆或城市摄影机位...',
    placeholderSearch: '询问最新赛况、比分或摄影动态...',
    placeholderFast: '向新闻编辑部提问...',
    sendAria: '发送消息',
    sendLabel: '发送',
    micUnsupported: '当前浏览器不支持麦克风录音。',
    recordingTooShort: '录音时间过短，请清晰说出内容后再停止。',
    transcribeFailed: '语音转写失败，请重试。',
    noSpeechDetected: '录音中未检测到清晰人声。',
    micDenied: '麦克风权限被拒绝，请开启权限后再使用语音输入。',
    assistantReachError: '暂时无法连接新闻编辑部助手。',
    assistantGenericError: '联系编辑部时发生异常，请稍后再试。',
    audioReadError: '无法读取录制的音频数据。',
  },
};

const NAV_SECTIONS_ZH: Record<NavSectionId, { label: string; deskNote: string }> = {
  sports: {
    label: '体育赛事',
    deskNote: '大温哥华职业赛场与 UBC 雷鸟队高校联赛边线直击。',
  },
  'campus-life': {
    label: '校园生活',
    deskNote: 'Point Grey 中学本校校园体育、学生社团、集会活动与校园日常纪实。',
  },
  cityscapes: {
    label: '城市风貌',
    deskNote: '温哥华暮色天际线、海岸港湾晨雾、雨后轨交与城市光影。',
  },
};

const SPORTS_SUB_SECTIONS_ZH: Record<SportsSubSection, { label: string; deskNote: string }> = {
  'pro-sports': {
    label: '职业体育',
    deskNote: '大温哥华职业联赛、NCAA 高校赛场、田径巡回赛与球馆边线直击。',
  },
  'ubc-thunderbirds': {
    label: 'UBC 雷鸟队',
    deskNote: 'UBC 雷鸟队（Thunderbirds）Canada West 主场赛事与雷鸟体育场边线直击。',
  },
};

const CAMPUS_SUB_SECTIONS_ZH: Record<CampusSubSection, { label: string; deskNote: string }> = {
  'campus-sports': {
    label: '校园体育',
    deskNote: 'Point Grey 中学灰狗校队（Greyhounds）主场赛事、体育馆交锋与校际对决。',
  },
  'campus-events': {
    label: '校园活动',
    deskNote: 'Point Grey 中学学生社团、集体合影、校园集会与多彩课后日常。',
  },
};

const WEEKLY_MATCH_REPORTS_ZH: Record<string, { tag: string; summary: string }> = {
  'wk-pg-sr-vb-senior-night': {
    tag: '校园体育 · SENIOR NIGHT',
    summary: '10 月 29 日 Senior Night：Point Grey 排球校队主场 2–1 力克 University Hill —— 四帧图集（摄影：Lyna Hu）',
  },
  'wk-pg-sr-vb-kitsilano': {
    tag: '校园体育 · 10 月 27 日',
    summary: '10 月 27 日 Point Grey 排球校队主场 1–2 激战 Kitsilano —— 三帧网前图集（摄影：Lyna Hu）',
  },
  'wk-pg-sr-vb-churchill': {
    tag: '校园体育 · 10 月 20 日',
    summary: '10 月 20 日 Point Grey 排球校队主场 0–2 迎战 Winston Churchill —— 三帧网前图集（摄影：Lyna Hu）',
  },
  'wk-pg-vantech-field-hockey': {
    tag: '校园体育 · 10 月 19 日',
    summary: 'Point Grey 女子曲棍球 1–0 力克 Vancouver Technical —— 金色逆光主场四帧（摄影：Lyna Hu）',
  },
  'wk-pg-stuco-pumpkin-pie': {
    tag: '校园活动 · 10 月 26 日',
    summary: 'Point Grey 学生会（StuCo）万圣节周吃南瓜派比赛点燃礼堂舞台 —— 四帧现场图集（摄影：Lyna Hu）',
  },
  'wk-pg-stuco-fall-fiesta': {
    tag: '校园活动 · 10 月 29 日',
    summary: '灰狗吉祥物、手绘万圣节沙包游戏与校园欢笑：Point Grey StuCo 秋季嘉年华 Fall Fiesta 五帧（摄影：Lyna Hu）',
  },
  'wk-pg-magee-soccer': {
    tag: '校园体育 · 10 月 15 日',
    summary: 'Point Grey 男子足球 2–2（点球 11–10）险胜 Magee —— 四帧秋日场边图集（摄影：Bela Hartmann）',
  },
  'wk-pg-pw-soccer': {
    tag: '校园体育 · 10 月 22 日',
    summary: 'Point Grey 男子足球常规时间 0–0 铁血零封 Prince of Wales、点球 2–4 惜败 —— 四帧场边图集（摄影：Lyna Hu）',
  },
  'wk-pg-churchill-jr-volleyball': {
    tag: '校园体育 · Junior 女排',
    summary: '10 月 20 日 Point Grey Junior 女排 0–2 迎战 Winston Churchill —— 四帧主场图集（摄影：Lyna Hu）',
  },
  'wk-pg-uhill-volleyball': {
    tag: '校园体育 · 女排图集',
    summary: '10 月 29 日 Point Grey 排球 2–1 战胜 University Hill —— 五帧主场图集（摄影：Bela Hartmann）',
  },
  'wk-pgvb-posters': {
    tag: 'STORMFRAME · PG 男排海报',
    summary: 'Point Grey 高年级男排 5 幅全新主题海报上线 STORMFRAME（海报设计：Thien Lieu · 摄影：Bela Hartmann）',
  },
  'wk-pg-templeton-soccer': {
    tag: '校园体育 · 足球',
    summary: 'Lukia Edmiidz 开局侧勾破门世界波！Point Grey 主场遭逆转 3–4 惜败 Templeton（4 帧场边图集）',
  },
  'wk-pg-cs-club-2026-27': {
    tag: '校园生活 · 计算机科学社',
    summary: 'Point Grey 计算机科学社（Computer Science Club）2026/27 学年集体合影（摄影：Bruce Guo）',
  },
  'wk-vfc-irving-retirement': {
    tag: '突发 · 温哥华 FC',
    summary: '突发 BREAKING：温哥华 FC 建队首位签约、传奇队长兼一号门神 Callum Irving 宣布退役，120 场坚守铸就传奇 —— 视觉致敬特辑',
  },
  'wk-vfc-3-3-thriller': {
    tag: 'CPL · 3–3 过山车',
    summary: '追平、90+2’ 绝杀、90+7’ 反绝杀：温哥华 FC 兰里雾夜 3–3 荡气回肠六帧纪实',
  },
  'wk-beijing-gongti': {
    tag: '城市风貌 · 北京工体',
    summary: '北京工人体育场：破云逆光下的雕塑剪影，致敬伟大的工人阶级',
  },
  'wk-bc-lions-redblacks': {
    tag: 'BC LIONS · CFL',
    summary: '穹顶之下的硬核碰撞：BC Lions 对阵 Ottawa REDBLACKS 温哥华 BC Place 场边七帧纪实',
  },
  'wk-1': {
    tag: 'UBC 足球',
    summary: 'UBC 雷鸟队主场揭幕战在雷鸟体育场 2–0 零封 UFV Cascades',
  },
  'wk-vfc': {
    tag: '温哥华 FC',
    summary: '温哥华 FC 兰里夜灯下 2–1 力克哈利法克斯流浪者队，主场常规赛完美收官',
  },
  'wk-whitecaps-march': {
    tag: '白浪队 · MLS 季后赛',
    summary: 'Southsiders、Rain City Brigade 与 The Sisters 赛前从 Dublin Calling 游行至 BC Place，助威白浪队首轮 2–0 取胜（摄影：Jerry Wang）',
  },
  'wk-canadians-g2': {
    tag: '加拿大人队 · 9 月 9 日',
    summary: '温哥华加拿大人队十局 5–4 再见尤金夺下第二战，系列赛 2–0 占得先机（6 帧图集）',
  },
  'wk-canadians-tricity': {
    tag: '加拿大人队 · 8 月 13 日',
    summary: '温哥华加拿大人队末局爆发，凭 Maddox Latta 三分炮与 Max Viera 满贯全垒打 14–4 大胜三城尘魔队',
  },
  'wk-vfc-supra': {
    tag: 'CPL · 9 月 6 日',
    summary: '温哥华 FC 0–2 落后连扳三球，凭 Lys Mousset 与 Thierno Bah 第 72 分钟绝杀 3–2 逆转魁北克 Supra',
  },
  'wk-vfc-pacific': {
    tag: 'CPL · 8 月 14 日',
    summary: 'Terran Campbell 第 87 分钟绝平旧主，助温哥华 FC 1–1 战平太平洋 FC 守住萨利什海德比不败',
  },
  'wk-vfc-ottawa': {
    tag: 'CPL · 8 月 1 日',
    summary: '温哥华 FC 上半场连进三球，兰里主场 3–1 完胜渥太华竞技',
  },
  'wk-2': {
    tag: '温哥华 RISE FC',
    summary: 'NSL 季后赛半决赛首回合斯旺加德体育场：温哥华 Rise FC 对阵蒙特利尔 Roses FC 四帧边线纪实',
  },
  'wk-3': {
    tag: '海岸赛艇',
    summary: '太平洋杯赛艇选拔赛：国家选拔队划破清晨海雾',
  },
  'wk-4': {
    tag: '田径赛场',
    summary: '太平洋邀请赛黄昏百米决赛：雨后跑道上的极速定格',
  },
  'wk-5': {
    tag: '职业冰球',
    summary: '冰面护板视角直击：周五主场之夜 1/2500 秒定格底角激战',
  },
};

const POSTER_ARCHIVE_META_ZH = {
  codeName: 'STORMFRAME',
  kicker: '无限进步 · 典藏微喷海报集 — 致敬影视飓风（Mediastorm）',
  tagline: '流动光影、精密网格与无限视觉进步',
  description:
    '以致敬影视飓风（Mediastorm）与潘天鸿（Tim Pan）“无限进步”理念为名，STORMFRAME 将太平洋体育的澎湃动能与像素级打磨融为一体，把 Point Grey 中学最出色的体育与温哥华城市影像淬炼为极简 A2 艺术画廊海报。',
};

const POSTER_EDITIONS_ZH: Record<
  string,
  {
    title: string;
    subtitle: string;
    category: string;
    location: string;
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
    location: '温哥华 Point Grey 中学主体育馆',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 赛季系列',
    backgroundStory: [
      '为 Point Grey 中学高年级男排 2026 赛季打造的《FOCUS》以极简克制的杂志级视觉，凝练发球与组织进攻前的一瞬屏息。Bela Hartmann 的场边镜头精准定格二传手网前抬臂托球、目光紧锁排球的专注刹那。',
      '设计师 Thien Lieu 将球网画面裁切为利落的横幅视窗，让队员扬起的双臂破框探入粗体深蓝大字“FOCUS”之中，悬空的排球自然嵌在字母“C”上方，与“29.10.26”及右下角“SET.”构成极具节奏感的视觉平衡。',
    ],
    designNotes: '大片米白留白衬托 Point Grey 校队深蓝大字，破框人物剪影令照片窗口与标题排版产生立体层次。',
  },
  'sf-pgvb-02-hounds-united': {
    title: 'HOUNDS UNITED — 灰狗同心',
    subtitle: 'Point Grey 高年级男排全队合影与校徽徽章、深蓝大字及团队宣言融为一体。',
    category: 'PG 高年级男排 · 团队海报',
    location: '温哥华 Point Grey 中学',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 团队特辑',
    backgroundStory: [
      '以 Bela Hartmann 拍摄的全队合影为核心，《HOUNDS UNITED》定格了 Point Grey 高年级男排并肩欢笑的凝聚时刻——搭肩而立的深蓝战袍（22 号、17 号、7 号、4 号、6 号、10 号等）洋溢着团队信任与青春热忱。',
      'Thien Lieu 将圆角合照叠加在醒目的“HOUNDS UNITED”标题前，右侧嵌入经典 PG 校徽，左下角结合前景人物剪影、深蓝条纹色块与手绘椭圆轨迹，并配以关于放下自我、齐心逐梦的团队宣言。',
    ],
    designNotes: '融合独立杂志分层拼贴、校队深蓝几何条块与精致小字宣言，展现鲜明的校园视觉气质。',
  },
  'sf-pgvb-03-grounded': {
    title: 'GROUNDED. — 2026 凝聚与起跳',
    subtitle: '深蓝与黑白双幅构图，将赛场欢笑围拢与地板球鞋特写并置呈现。',
    category: 'PG 高年级男排 · 视觉海报',
    location: '温哥华 Point Grey 中学',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 年 10 月 29 日特辑',
    backgroundStory: [
      '由 Bela Hartmann 于 2026 年 10 月 29 日拍摄，《GROUNDED.》将排球赛场上两种截然不同却彼此呼应的视角并置——上方是队员围拢欢笑的温热凝聚，下方是紧踏木地板、蓄势待发的球鞋与长袜特写。',
      'Thien Lieu 采用上下对半分屏构图：上半幅以深沉校队蓝包裹居中黑白方图，并以裁切的“20 / 26”数字及竖排微字点缀；下半幅将巨幅白色“GRO”字母穿插于前景浅景深虚化与球鞋之间，落款“GROUNDED.”厚重有力。',
    ],
    designNotes: '50/50 上下分屏视觉结构，结合瑞士风格竖排小字与景深遮罩文字穿插技法。',
  },
  'sf-pgvb-04-zones-day-1': {
    title: 'ZONES DAY 1 RESULTS — 几何跃起战报',
    subtitle: '质感钴蓝弧形几何与六边形网纹交织，衬托 Point Grey 攻手腾空引臂扣杀的瞬间。',
    category: 'PG 高年级男排 · 季后赛海报',
    location: '温哥华分区赛（Zones）首日',
    paperStock: '300 克哑光艺术纯棉纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 分区赛系列',
    backgroundStory: [
      '为分区赛首日战报特别制作，Bela Hartmann 的高速快门清晰定格 Point Grey 高年级男排攻手跃至最高点、右臂充分后引准备重扣的凌空姿态。',
      'Thien Lieu 在人物背后构筑了一组富有孔版肌理的钴蓝与天蓝几何半圆阵列，并叠印细密白色六边形蜂窝网纹，在向现代几何海报美学致敬的同时，进一步放大扣球起跳的腾空张力。',
    ],
    designNotes: '孔版颗粒质感多层次蓝调半圆模块，叠加纤细白色六边形网纹与底部悬浮投影，凸显人物滞空感。',
  },
  'sf-pgvb-05-fifth-in-cities': {
    title: '5TH IN CITIES — 温哥华市赛第五名',
    subtitle: '复古单色印刷质感海报，以跃动灰狗徽标与凌空击球剪影致敬 Point Grey 高年级男排勇夺市赛第五名。',
    category: 'PG 高年级男排 · 市赛纪念海报',
    location: '温哥华市高中排球锦标赛',
    paperStock: '300 克暖白典藏艺术纸',
    cameraSpec: '摄影：Bela Hartmann · 海报设计：Thien Lieu',
    editionRun: 'Point Grey 高年级男排 · 2026 市赛收官纪念版',
    backgroundStory: [
      '为纪念 Point Grey 高年级男排在温哥华市锦标赛奋力拼得第五名佳绩，Bela Hartmann 捕捉下极具雕塑感的空中舒展扣球瞬间，成为整幅画面的绝对视觉核心。',
      'Thien Lieu 在暖白底纸与利落外框内筑起极具冲击力的深蓝炭黑大字墙——“5TH”、圆角几何模块、跃动的灰狗校队剪影、“IN”与顶天立地的“CITIES”交错排布，让纵身跃起的球员横跨整组字体结构，力量感十足。',
    ],
    designNotes: '双色深海蓝黑与暖米白印刷基调，辅以中性复古单色影调处理与互锁式几何字块构图。',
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
> = {
  'tim-pan-infinite-progress': {
    quote: '无限进步从不是等待更好的器材，而是对下一帧画面保持执念，直到清晰与精准成为本能。',
    author: '潘天鸿（Tim Pan）',
    role: '影视飓风（Mediastorm）创始人',
    context: '新闻社创作信条',
  },
  'tim-pan-light-and-patience': {
    quote: '一张决定性画面的分量，来自于开场哨吹响之前一百次悄无声息的测试与打磨。',
    author: '潘天鸿（Tim Pan）',
    role: '影视飓风（Mediastorm）创始人',
    context: '外拍制作手记',
  },
  'muller-brockmann-grid': {
    quote: '排版与摄影中的秩序从不会束缚情绪；恰恰相反，它为决定性瞬间留出了呼吸的空间。',
    author: '约瑟夫·米勒-布罗克曼（Josef Müller-Brockmann）',
    role: '瑞士平面设计大师',
    context: '印刷与网格纪律',
  },
  'cartier-bresson-geometry': {
    quote: '按下快门，是在几何秩序消散之前，将头脑、眼睛与心灵对准在同一条轴线上。',
    author: '亨利·卡蒂埃-布列松（Henri Cartier-Bresson）',
    role: '玛格南图片社联合创始人',
    context: '边线纪实准则',
  },
};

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
      location: tr.location,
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
  if (!tr) return article;

  return {
    ...article,
    categoryLabel: tr.categoryLabel,
    seriesLabel: tr.seriesLabel !== undefined ? tr.seriesLabel : article.seriesLabel,
    headline: tr.headline,
    deck: tr.deck,
    authorRole: tr.authorRole,
    photoCredit: tr.photoCredit,
    photoCaption: tr.photoCaption,
    topics: tr.topics,
    body: tr.body,
    pullQuote: tr.pullQuote ?? article.pullQuote,
    tribute: tr.tribute ?? article.tribute,
    footerByline: tr.footerByline !== undefined ? tr.footerByline : article.footerByline,
    galleryFrames: article.galleryFrames?.map((frame) => {
      const frameTr = tr.galleryFrames?.[frame.id];
      if (!frameTr) return frame;
      return {
        ...frame,
        caption: frameTr.caption,
        exif: frameTr.exif,
        photographer: frameTr.photographer ?? frame.photographer,
      };
    }),
    videoMeta: article.videoMeta
      ? {
          ...article.videoMeta,
          chapters: article.videoMeta.chapters.map((chapter) => ({
            ...chapter,
            label: tr.videoChapters?.[chapter.timestamp] ?? chapter.label,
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
    return '请输入有效的电子邮箱地址（例如 reader@pgss.ca）。';
  }
  return rawError;
}
