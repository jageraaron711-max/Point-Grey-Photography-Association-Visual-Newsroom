import type { ArticleRoster, ArticleTribute } from '../types/editorial';

export interface ArticleTranslationZh {
  categoryLabel: string;
  seriesLabel?: string;
  headline: string;
  deck: string;
  authorRole: string;
  photoCredit: string;
  photoCaption: string;
  topics: string[];
  body: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  tribute?: ArticleTribute;
  roster?: ArticleRoster;
  footerByline?: string;
  galleryFrames?: Record<
    string,
    {
      caption: string;
      exif: string;
      photographer?: string;
    }
  >;
  videoChapters?: Record<string, string>;
  videoClipChapters?: Record<string, Record<string, string>>;
}

export const ARTICLE_TRANSLATIONS_ZH: Record<string, ArticleTranslationZh> = {
  'pro-vfc-callum-irving-retirement': {
    categoryLabel: '职业体育',
    seriesLabel: '影像致敬 · 温哥华 FC',
    headline: '温哥华 FC 建队队长兼 1 号门将 Callum Irving 宣布退役，留存 120 场出场纪录',
    deck: 'Callum Irving 在四个赛季中为温哥华 FC 出场 120 次。这组在兰里拍摄的照片回顾了俱乐部首任队长的赛场瞬间。',
    authorRole: 'CPL 场边纪实与致敬特辑 · PGPA 视觉新闻社',
    photoCredit: '视觉致敬：Aaron Peng / PGPA 视觉新闻社 · 兰里威洛比社区公园球场',
    photoCaption: '身戴荧光绿队长袖标走过阳光下的威洛比球场：Callum Irving 双手戴着门将手套紧握水壶与毛巾，步履沉稳地走向属于他的小禁区。',
    topics: ['温哥华 FC', '加拿大超级联赛'],
    body: [
      '当温哥华 FC 在 2023 赛季加拿大超级联赛（CPL）元年白手起家建队时，俱乐部需要的不仅是一名主力门将，更是一位真正懂得低陆平原足球温度的精神领袖。他们找到了土生土长的温哥华人 Callum Irving——俱乐部历史上签下的第一位球员，也是建队以来的首位队长。',
      '2026 年 11 月 12 日，Irving 正式宣布结束职业球员生涯，在身体依然健康、竞技状态犹存之际，选择以自己的方式告别绿茵场。在效力温哥华 FC 的四个赛季里，身披 1 号战袍的他共代表俱乐部出战 120 场各项赛事，陪伴球队走过初创磨合与萨利什海德比；本组照片拍摄于兰里威洛比社区公园球场。',
      '队长袖标背后，是一段跨越十年的坚实职业履历：从里奥格兰德河谷公牛、租借休斯敦迪纳摩、渥太华狂怒，到 2021 年随太平洋 FC 捧起加拿大超级联赛总冠军奖杯并入选加拿大成年国家队出场。但对每一位站在兰里球场挡板后的球迷而言，Irving 最令人难忘的永远是那些炽热而真实的瞬间——袖间系着荧光队长袖标、手握毛巾走过阳光球场的专注身影，在门线前舒展全身将必进球拒之门外的极限飞扑，以及扑救后与 16 号队友 Lee 并肩振臂的激情怒吼。',
      '而最动人的队长风范，总发生在终场哨响之后。即便夜灯渐暗，Callum Irving 依然戴着黑色队长袖标缓步走过草坪，径直来到看台护栏前，伸出手与寒风中一路相随的死忠球迷紧握致意。值此奔赴人生新篇章之际，PGPA 视觉新闻社向这位赋予温哥华 FC 骨气、声音与温度的传奇队长致以最诚挚的敬意。',
    ],
    pullQuote: {
      text: '一支球队的首任队长，为后来每一件战袍定下底色。效力温哥华 FC 四个赛季、累计 120 次出场，Callum Irving 用沉稳担当与看台前的每一次握手，永远铭刻在俱乐部历史之中。',
      attribution: 'Aaron Peng · 致敬 1 号队长',
    },
    tribute: {
      kicker: '特别致敬 · 永远的温哥华 FC 一号门神',
      honoree: 'Callum Irving',
      roleLine: '温哥华 FC 建队首签 & 队长（2023–2026）',
      stats: [
        { label: '球衣号码', value: '#1' },
        { label: '温哥华 FC 出场', value: '120 场' },
        { label: 'CPL 总冠军', value: '2021' },
        { label: '国家队履历', value: '加拿大' },
      ],
      signoff: '感谢你的每一次飞身扑救、每一次禁区怒吼，以及终场后在看台护栏前与球迷紧握的双手。致敬队长，祝你在人生下一段旅程一切顺利。',
    },
    galleryFrames: {
      'vfc-irving-cover': {
        caption: '赛场上的定海神针：Callum Irving 身披灰白条纹门将战袍与荧光队长袖标，在阳光下的兰里草坪手握水壶与毛巾走向球门。',
        exif: '兰里威洛比社区公园球场 · 温哥华 FC 1 号 · 队长封面肖像',
      },
      'vfc-irving-action-collage': {
        caption: '门线统治力：Callum Irving（1 号）横身飞扑化解贴地劲射、与 16 号队友 Lee 门前激情怒吼庆祝，并在夜灯下沉稳怀抱比赛用球。',
        exif: '兰里威洛比社区公园球场 · 温哥华 FC 1 号 · 赛场致敬组图',
      },
      'vfc-irving-farewell-collage': {
        caption: '队长与球迷之间：佩戴黑色队长袖标走过威洛比夜场草坪，终场后高举手臂越过挡板与温哥华 FC 死忠球迷紧握双手。',
        exif: '兰里威洛比社区公园球场 · 队长袖标与看台握手致意',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vfc-inter-toronto-3-3': {
    categoryLabel: '职业体育',
    seriesLabel: 'CPL · 3–3 平局',
    headline: '温哥华 FC 补时反超，读秒被追至 3–3',
    deck: '9 月 23 日威洛比社区公园球场的加拿大超级联赛（CPL）夜战中，温哥华 FC 在第 90+2 分钟由 Luis Toomey 反超至 3–2，国际多伦多则在第 90+7 分钟由 Tomasz Skublak 读秒扳平，最终战成 3–3。',
    authorRole: 'CPL 场边摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 兰里威洛比社区公园球场',
    photoCaption: '兰里夜雾中的贴身拼抢：温哥华 FC 8 号 Luis Toomey 在泛光灯雾霭里抢先伸脚捅球，正面化解客队 3 号的飞身滑铲。',
    topics: ['温哥华 FC', '加拿大超级联赛'],
    body: [
      '2026 年 9 月 23 日，秋夜薄雾笼罩兰里威洛比社区公园球场，温哥华 FC 与国际多伦多（Inter Toronto FC）在加拿大超级联赛打进六球，补时阶段两度改写比分，最终以 3–3 握手言和。',
      '开场第 8 分钟，温哥华 FC 由 3 号 Morey Doner 率先破门取得 1–0 领先，进球后他与两名队友在场边相拥庆祝。客队在上半场迅速回应：第 24 分钟 Ariel Almagro 扳平为 1–1（画面中远处记分牌定格在 1–1，温哥华 6 号在 21 号 Kibato 身前起脚射门），第 44 分钟 Steffen Yeates 再入一球反超为 1–2。',
      '下半场雾气渐浓，温哥华 FC 持续施压。第 71 分钟，23 号 Kian Proctor 破门将比分扳为 2–2；远处记分牌亮着“77:00 · HOME 2 · GUEST 2”，随后面对客队前场任意球，温哥华 4 人人墙齐跃封堵、7 号 Thierno Bah 卧草防低射，门将 Callum Irving 在门线后沉稳指挥，守住防线。',
      '伤停补时第 90+2 分钟，8 号 Luis Toomey 攻入反超进球将比分改写为 3–2，他握拳冲过客队 5 号队长，张开双臂迎向冲来的队友与主场看台。但在补时第 90+7 分钟，客队 Tomasz Skublak 读秒扳平，最终将比分定格在 3–3。',
    ],
    pullQuote: {
      text: '第 71 分钟追平、第 90+2 分钟补时反超，又在第 90+7 分钟被读秒追平——六帧雾夜画面记录兰里 3–3 平局。',
      attribution: 'Aaron Peng · 兰里威洛比社区公园球场',
    },
    galleryFrames: {
      'vfc-33-mist-duel': {
        caption: '浓雾中的拼抢：温哥华 FC 8 号 Luis Toomey 抢先伸腿捅开皮球，越过滑铲而来的白衣 3 号防守球员，客队 6 号与主裁判紧随其后。',
        exif: '兰里威洛比社区公园球场 · 2026 年 9 月 23 日 · 温哥华 FC 3–3 国际多伦多',
      },
      'vfc-33-toomey-celebrate': {
        caption: '第 90+2 分钟反超时刻：双联竖图定格 8 号 Luis Toomey 握拳掠过客队 5 号队长，随后张开双臂迎向奔来拥抱的队友。',
        exif: '威洛比社区公园球场 · 第 90+2 分钟反超进球 · 双联竖图',
      },
      'vfc-33-doner-embrace': {
        caption: '先声夺人的怒吼：第 8 分钟首开纪录的 3 号 Morey Doner 身穿黑红细纹球衣，与两名欣喜若狂的队友贴面激情相拥。',
        exif: '威洛比社区公园球场 · 第 8 分钟破门 · Morey Doner（3 号）',
      },
      'vfc-33-midfield-shot': {
        caption: '1–1 胶着对抗：温哥华 FC 6 号在对手飞铲封堵与 21 号 Kibato 注视下果断起脚射门。',
        exif: '威洛比社区公园球场 · 上半场 1–1 对攻',
      },
      'vfc-33-scoreboard-77': {
        caption: '决战前的静谧与张力：薄雾弥漫的球场全景中，右侧记分牌亮着“77:00 · HOME 2 · GUEST 2”，记录 Kian Proctor 追平后的白热化拉锯。',
        exif: '威洛比社区公园球场 · 77:00 · 2–2 追平瞬间',
      },
      'vfc-33-freekick-wall': {
        caption: '严防死守：温哥华 FC 5 号、3 号、21 号等人墙齐跃封堵，7 号 Thierno Bah 卧草防贴地斩，门神 Callum Irving（1 号）在后紧盯高飞的任意球。',
        exif: '威洛比社区公园球场 · 任意球人墙防守 · Callum Irving（1 号）',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-bc-lions-redblacks': {
    categoryLabel: '职业体育',
    seriesLabel: 'CFL · BC Place 夜赛',
    headline: '穹顶之下的硬核碰撞：直击 BC Lions 对阵 Ottawa REDBLACKS 场边七帧纪实',
    deck: '从滚滚烈焰与浓烟的赛前入场、草皮上震耳欲聋的群体对撞，到 Mathieu Betts 的场边专注与全队围坐欢庆，七帧贴地影像记录温哥华 BC Place 的加拿大橄榄球之夜。',
    authorRole: 'CFL 场边摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 温哥华 BC Place',
    photoCaption: 'BC Place 草皮上的正面碰撞：BC Lions（54 号 Peirson、59 号）与 Ottawa REDBLACKS（1 号 Morgan、19 号 Cormier）在黑橙交错的主场看台前撞作一团。',
    topics: ['BC Lions', 'CFL'],
    body: [
      '在温哥华 BC Place 的穹顶之下，没有什么比站在距离草皮仅数寸的边线更能感受加拿大橄榄球联盟（CFL）夜赛的原始张力。BC Lions 主场迎战 Ottawa REDBLACKS 之战在开球前便已气势拉满——耀眼的金色焰火与翻涌白烟升腾而起，将渥太华四分卫 McLeod Bethel-Thompson（3 号）及队友（31 号、32 号 Jordan）勾勒在充满电影感的场内薄雾之中。',
      '开球哨响，每一码推进都伴随着黑橙与白红球衣的剧烈冲撞。作为本组七帧报道封面的瞬间，正是两队多名球员在草皮上迎面相撞的硬核混战：BC Lions 的 54 号 Peirson 与 59 号迎击扑上来的渥太华 1 号 Morgan、19 号 Cormier，十余名球员在沸腾的主队看台前绞杀成团。',
      '紧接着是一记极具冲击力的一对一拦截——BC Lions 9 号持球手 Williams Sr. 高速推进时遭到渥太华防守球员正面阻截，球鞋在草皮上掀飞大片黑色橡胶颗粒，队友 0 号与 8 号紧随其后；而当雄狮队打成关键进攻与防守回合，9 号怀抱橄榄球立于中央，24 号 Rene、90 号 Mathieu Betts、29 号 Beaulieu 与 33 号 Findlay 等队友在草地上排开围坐，献上极具感染力的团队庆祝。',
      '在激烈碰撞之外，同样动人的是橄榄球场上的沉静切片：21 号 Kent Jr. 站在黄色门柱下凝望端区巨大的橙色 BC Lions 巨幅旗帜；戴着荧光橙色手套与护齿的雄狮球员在浅景深虚化中神情专注；以及一帧竖构图特写里，防守锋线核心 90 号 Mathieu Betts 双手叉腰、在夜灯下调整呼吸的硬朗剪影。',
    ],
    pullQuote: {
      text: '在 BC Place 的草皮高度，CFL 橄榄球始终在两种极致间切换——上一秒是十余名球员轰然对撞的雷鸣，下一秒便是边线灯光下沉默而锋利的专注。',
      attribution: 'Aaron Peng · BC Place 场边',
    },
    galleryFrames: {
      'bcl-pileup': {
        caption: '群体硬核对撞：BC Lions（54 号 Peirson、59 号）与 Ottawa REDBLACKS（1 号 Morgan、19 号 Cormier）在 BC Place 草皮上轰然相撞。',
        exif: '温哥华 BC Place · CFL · BC Lions 对阵 Ottawa REDBLACKS · 群体对撞',
      },
      'bcl-hit': {
        caption: '橡胶粒四溅的正面冲撞：BC Lions 9 号 Williams Sr. 迎面遭遇渥太华防守球员拦截，队友 0 号与 8 号从后方跟进。',
        exif: '温哥华 BC Place · CFL · 正面擒抱',
      },
      'bcl-celebration': {
        caption: '草皮上的团队欢庆：BC Lions 9 号怀抱橄榄球，24 号 Rene、90 号 Betts、29 号 Beaulieu 与 33 号 Findlay 围坐庆祝。',
        exif: '温哥华 BC Place · CFL · 团队庆祝',
      },
      'bcl-pyro': {
        caption: '穹顶之下的烈焰与浓烟：渥太华四分卫 3 号 McLeod Bethel-Thompson、31 号与 32 号 Jordan 逆光立于耀眼赛前烟火前。',
        exif: '温哥华 BC Place · CFL · 赛前焰火',
      },
      'bcl-kent-endzone': {
        caption: '凝望橙色端区：BC Lions 21 号 Kent Jr. 立于黄色门柱之下，正对端区看台巨大的 BC Lions 巨幅旗帜。',
        exif: '温哥华 BC Place · CFL · 端区瞬间',
      },
      'bcl-gloves-portrait': {
        caption: '黑橙锋芒：戴着亮橙色手套与护齿的 BC Lions 球员场边特写，身后是虚化中的 4 号队友。',
        exif: '温哥华 BC Place · CFL · 场边特写',
      },
      'bcl-betts-portrait': {
        caption: '攻防间隙的沉静：BC Lions 防守锋线 90 号 Mathieu Betts 双手叉腰立于夜灯下的竖幅场边肖像。',
        exif: '温哥华 BC Place · CFL · 竖幅肖像（5:7）',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'hero-stanford-sideline': {
    categoryLabel: '职业体育',
    seriesLabel: 'NSL 半决赛 · 首回合',
    headline: '北岸暮色之下：直击温哥华 Rise FC 斯旺加德体育场 NSL 半决赛首回合激战',
    deck: '在 2026 赛季北美北部超级联赛（NSL）季后赛半决赛首回合的强硬对决中，蒙特利尔 Roses FC 在本拿比客场高效拿下 3–0；然而从黄昏开哨到夜灯终场，场边每一次拼抢都在诉说更炽烈的故事。',
    authorRole: '首席体育摄影师 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 本拿比斯旺加德体育场',
    photoCaption: '斯旺加德体育场边线上的片刻沉静：温哥华 Rise FC 12 号手捧比赛用球准备界外球，身后是被晚霞与薄雾笼罩的北岸群山。',
    topics: ['温哥华 Rise FC', 'NSL 季后赛'],
    body: [
      '当十一月的暮色落在伯纳比斯旺加德体育场上空，西侧边线外的北岸山脉渐隐于青灰色雾霭之中，球场泛光灯骤然点亮草坪。在 2026 赛季北部超级联赛（NSL）季后赛半决赛首回合，温哥华 Rise FC 坐镇主场迎战蒙特利尔 Roses FC，整座球场在淘汰赛的紧张气压下沸腾起来。',
      '客队蒙特利尔凭借高效的反击转换率先掌控局面：据北美北部超级联赛（NSL）官方赛事记录，伊莉丝·贝内特（Elyse Bennett）在第 11 分钟打破僵局，玛丽-亚斯明·阿利杜（Marie-Yasmine Alidou）在第 30 分钟扩大领先，第 72 分钟丽莎·佩切尔斯基（Lisa Pechersky，温哥华 Rise 赛报记为第 73 分钟）再入一球，帮助客队带走 3–0 的首回合优势。',
      '但单看比分远不足以概括场边贴地视角的真实对抗。九十分钟里，温哥华 Rise FC 寸土必争——在“Stronger by Nature”边线挡板前全力飞铲解围，中场核心妮基·斯坦顿（Nikki Stanton，7 号）肩并肩硬扛拼抢，在夜幕下的伯纳比一次次腾空争顶。',
      '从温柔的海岸黄昏一路拍到凌厉的夜间泛光灯，这组四帧边线视觉纪实记录了温哥华 Rise FC 半决赛之夜的沉着、血性与高强度对抗。',
    ],
    pullQuote: {
      text: '即便记分牌写着主队 0–3 落后，站在边线高度依然能感受到季后赛足球最真实的脉搏：界外球前的镇定、毫无保留的飞铲，以及绝不退缩的眼神。',
      attribution: 'Aaron Peng · 斯旺加德体育场边线',
    },
    galleryFrames: {
      'rise-sf-cover': {
        caption: '重开比赛前的沉静：温哥华 Rise FC 12 号在斯旺加德边线托球观察，身后是薄雾缭绕的北岸群峰。',
        exif: '斯旺加德体育场 · NSL 半决赛首回合 · 温哥华 Rise FC 对阵蒙特利尔 Roses FC',
      },
      'rise-sf-tackle': {
        caption: '全力飞铲：温哥华 Rise FC 后卫在“Stronger by Nature”边线挡板前干脆利落地放铲断下蒙特利尔 Roses FC 的突破。',
        exif: '斯旺加德体育场 · NSL 半决赛首回合 · 边线铲断',
      },
      'rise-sf-stanton': {
        caption: '中场肉搏：妮基·斯坦顿（7 号）在上半场高强度对抗中护球争抢中路球权。',
        exif: '斯旺加德体育场 · NSL 半决赛首回合 · 中场对抗',
      },
      'rise-sf-night': {
        caption: '伯纳比夜灯之下：比赛尾声阶段与蒙特利尔 Roses FC 77 号在空中高抬腿停球对决。',
        exif: '斯旺加德体育场 · NSL 半决赛首回合 · 夜间激战',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'school-lead': {
    categoryLabel: 'UBC 雷鸟队',
    seriesLabel: 'Canada West 主场揭幕战',
    headline: '草坡之下的零封夜：UBC 雷鸟队主场揭幕战 2–0 完胜 UFV',
    deck: 'Max Comsia 上半场点球首开纪录，Sebastian Agerskov 第 81 分钟斩获雷鸟生涯首球，助 UBC 在雷鸟体育场沉稳拿下 2–0 主场开门红。',
    authorRole: '高校体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社',
    photoCaption: '第 81 分钟锁定 2–0 胜局后，Sebastian Agerskov（19 号）高举双臂转身庆祝，身后是跪地目送的 UFV 门将。',
    topics: ['UBC 雷鸟队', 'Canada West 足球'],
    body: [
      '雷鸟体育场的主场揭幕战总带着夏末特有的静谧，直到暮色缓缓漫过东侧草坡。面对身着深绿球衣、逼抢严密的菲沙河谷大学（UFV Cascades），UBC 雷鸟队迅速掌控节奏，凭借 Max Comsia 稳健罚入的点球早早取得 1–0 领先。',
      '下半场大半时间里，UFV 在中场展开寸步不让的身体对抗，迫使 UBC 攻击群在边线之间争夺每一寸草皮。我们的体育组携大光圈长焦变焦镜头低位蹲守边线，紧跟中场 Sebastian Agerskov（19 号）强硬突入客队防线腹地，同时队友 Markus Rukavina（27 号）在侧翼拉开宽度策应。',
      '决定胜负的时刻在第 81 分钟到来：Comsia 精准直塞送出单刀，Agerskov 冷静推射收获雷鸟生涯首粒进球。皮球尚未在网窝停稳，19 号便张开双臂奔向边线、双指指向夜空——镜头正好定格 UBC 锁定 2–0 零封首胜的瞬间。',
    ],
    pullQuote: {
      text: '上一帧是两名绿衣防守者夹击中的硬派拼抢，下一帧便是主场灯光下生涯首球爆发的纯粹释放。',
      attribution: 'Aaron Peng · UBC 雷鸟体育场边线',
    },
    galleryFrames: {
      'ubc-opener-celebration': {
        caption: 'Sebastian Agerskov（19 号）第 81 分钟打入 UBC 生涯首球后激情庆祝，为球队锁定 2–0 揭幕战胜利。',
        exif: '雷鸟体育场 · UBC 2–0 UFV Cascades · 第 81 分钟进球庆祝',
      },
      'ubc-opener-strike': {
        caption: 'Agerskov（19 号）在 UFV 防守球员（5 号与队长 12 号）包夹下带球推进，Markus Rukavina（27 号）在后方跟进。',
        exif: '雷鸟体育场 · UBC 2–0 UFV Cascades · 中场进攻',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'campus-cs-club-2026-27': {
    categoryLabel: '校园生活',
    seriesLabel: '校园活动 · 社团合影',
    headline: 'Point Grey 计算机科学社（Computer Science Club）2026/27 学年集体合影',
    deck: 'Point Grey 中学计算机科学社成员与指导老师齐聚计算机教室，以两幅定格画面记录 2026/27 学年全员合影与课后欢聚瞬间。',
    authorRole: '校园摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Bruce Guo / PGPA 视觉新闻社 · Point Grey 计算机教室',
    photoCaption: 'Point Grey 计算机科学社 2026/27 学年成员与指导老师在计算机教室投影幕布前拍下全员集体合影。',
    topics: ['PG 灰狗校队', '计算机科学社'],
    body: [
      '每周放学后，Point Grey 中学计算机教室里的一排排显示器总会准时亮起——算法讨论、竞赛刷题与创意项目在这里轮番上演。为纪念 2026/27 新学年，计算机科学社在社团活动间隙放下键盘，齐聚教室中央走廊留下了年度集体合影。',
      '在 Bruce Guo 的镜头下，第一张合影定格了指导老师与二十余位社员在投影幕布前整齐列队的温暖瞬间；第二张则彻底释放出校园社团的鲜活默契——前排同学席地而坐、竖起大拇指与比耶大笑，后排伙伴探身凑近镜头，满满都是放学后最真实的青春气息。',
      '这两张合影记录的不只是社团名单，更是 Point Grey 中学学生社团的凝聚力、好奇心与并肩成长的校园时光。',
    ],
    pullQuote: {
      text: '第一张让大家齐刷刷看向镜头，第二张才真正拍出了下课铃响后社团最真实的样子。',
      attribution: 'Bruce Guo · PGPA 视觉新闻社',
    },
    galleryFrames: {
      'cs-club-2026-27-full': {
        caption: 'Point Grey 计算机科学社（Computer Science Club）2026/27 全员与指导老师在计算机教室投影幕布前的正式集体合影。',
        exif: 'Point Grey 中学计算机教室 · Computer Science Club 2026/27 · 第 1 帧',
        photographer: 'Bruce Guo',
      },
      'cs-club-2026-27-candid': {
        caption: '计算机教室里的第二张随性合影，社员们围坐在一起竖起大拇指与比耶互动，气氛热烈轻松。',
        exif: 'Point Grey 中学计算机教室 · Computer Science Club 2026/27 · 第 2 帧',
        photographer: 'Bruce Guo',
      },
    },
    footerByline: '摄影与报道：Bruce Guo',
  },

  'campus-pg-stuco-pumpkin-pie': {
    categoryLabel: '校园生活',
    seriesLabel: '校园活动 · StuCo 万圣节周',
    headline: '空派盘高举与舞台欢呼：Point Grey 学生会（StuCo）万圣节周吃南瓜派比赛现场四帧',
    deck: '10 月 26 日 Point Grey 学生会（StuCo）在学校礼堂举办万圣节周吃南瓜派比赛——由 Lyna Hu 拍摄的四帧舞台影像，定格全力冲刺的参赛者、高举空盘的胜利瞬间、台前主持与万圣节主题大合影。',
    authorRole: '校园活动摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学礼堂',
    photoCaption: '空盘致敬：10 月 26 日 StuCo 万圣节周吃南瓜派比赛上，一名参赛同学在礼堂舞台高举吃空的铝箔派盘，身旁同学忍俊不禁。',
    topics: ['PG 灰狗校队', '学生会活动'],
    body: [
      '2026 年 10 月 26 日周一，Point Grey 学生会（StuCo）在学校礼堂以人气满满的“吃南瓜派比赛（Pumpkin Pie Eating Contest）”正式拉开万圣节周（Halloween Week）序幕，同学们踊跃登台角逐荣誉与 $10 礼品卡。',
      '在 Lyna Hu 的礼堂聚光灯镜头下，这组四帧影像串起了当天午间的热烈氛围：挂满蛛网装饰的舞台边 StuCo 主持人手持麦克风控场、戴着黑手套的选手俯身红桌冲刺最后几口南瓜派、完赛同学高举空锡盘引发身旁伙伴爆笑互动，以及全员背着童年卡通书包、怀抱毛绒玩偶的万圣节周舞台大合影。',
    ],
    pullQuote: {
      text: '礼堂追光、舞台边垂落的万圣节蛛网，以及高举过头的空锡盘与满场欢笑。',
      attribution: 'Lyna Hu · 10 月 26 日 Point Grey 中学礼堂',
    },
    galleryFrames: {
      'pg-pie-tin-victory': {
        caption: '空盘时刻：参赛同学在舞台追光下高高举起吃空的铝箔派盘，身旁两位同学笑着围观互动。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 26 日 · StuCo 万圣节周 · 吃南瓜派比赛',
        photographer: 'Lyna Hu',
      },
      'pg-pie-table-slice': {
        caption: '最后冲刺：戴着黑色手套的选手俯身红色折叠桌前，专注解决手中最后一块南瓜派。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 26 日 · 赛场特写',
        photographer: 'Lyna Hu',
      },
      'pg-pie-stage-host': {
        caption: '台前主持：StuCo 主持人手握麦克风立于舞台中央，同学们聚集在装饰着白色蛛网的舞台边缘。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 26 日 · 活动主持',
        photographer: 'Lyna Hu',
      },
      'pg-pie-backpack-group': {
        caption: '万圣节周主题合影：两排 Point Grey 同学带着色彩缤纷的童年卡通背包与毛绒玩偶在礼堂舞台留影。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 26 日 · 主题周合影',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-stuco-fall-fiesta': {
    categoryLabel: '校园生活',
    seriesLabel: '校园活动 · StuCo Fall Fiesta',
    headline: '灰狗吉祥物、手绘沙包游戏与礼堂暖灯：直击 10 月 29 日 Point Grey 秋季嘉年华（Fall Fiesta）',
    deck: '10 月 29 日 Point Grey 学生会（StuCo）秋季嘉年华 Fall Fiesta 五帧纪实，由 Lyna Hu 拍摄——定格舞台上的灰狗吉祥物、手绘万圣节沙包摊位、系着围裙的志愿同学与老礼堂窗前的灿烂笑容。',
    authorRole: '校园活动摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学礼堂',
    photoCaption: '沙包游戏摊位：10 月 29 日 Fall Fiesta 活动现场，三位 Point Grey 同学围在手绘蝙蝠与女巫帽图案的沙包板旁开心比耶。',
    topics: ['PG 灰狗校队', '学生会活动'],
    body: [
      '2026 年 10 月 29 日周四，Point Grey 学生会（StuCo）举办了热闹的秋季嘉年华 Fall Fiesta，以美食、趣味投沙包游戏、面部彩绘与互动挑战为万圣节周画上精彩句点。',
      '由 Lyna Hu 拍摄的这五帧鲜活画面，记录了 Point Grey 礼堂内的秋日欢聚：三位同学守在手绘蝙蝠与女巫帽沙包板旁俏皮合影、灰狗吉祥物登场站上舞台中央、反戴棒球帽并系着围裙的志愿搭档手持烤夹与锅铲摆出酷炫姿势，还有同学们在复古彩格窗与暖黄壁灯下留下的青春定格。',
    ],
    pullQuote: {
      text: '手绘万圣节沙包板、聚光灯下的灰狗吉祥物，与暖黄壁灯映照下的校园欢笑。',
      attribution: 'Lyna Hu · 10 月 29 日 Point Grey 中学礼堂',
    },
    galleryFrames: {
      'pg-fiesta-cornhole-trio': {
        caption: '游戏摊位小分队：三位同学席地围坐在手绘蝙蝠与女巫帽图案的沙包板旁，摆出俏皮手势面对镜头。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 29 日 · StuCo Fall Fiesta · 沙包游戏摊位',
        photographer: 'Lyna Hu',
      },
      'pg-fiesta-mascot': {
        caption: '灰狗吉祥物登场：Point Grey 灰狗吉祥物站在礼堂舞台中央，一旁摆放着绘有南瓜图案的沙包游戏板。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 29 日 · StuCo Fall Fiesta · 校队吉祥物',
        photographer: 'Lyna Hu',
      },
      'pg-fiesta-apron-duo': {
        caption: '现场志愿搭档：两位反戴鸭舌帽、身系围裙的同学在礼堂暖色壁灯下手持夹子与锅铲帅气合影。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 29 日 · StuCo Fall Fiesta · 志愿团队',
        photographer: 'Lyna Hu',
      },
      'pg-fiesta-stage-pose': {
        caption: '局间抓拍：舞台帷幕与沙包游戏区之间，同学高举双手摆出搞怪惊喜表情。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 29 日 · StuCo Fall Fiesta · 舞台花絮',
        photographer: 'Lyna Hu',
      },
      'pg-fiesta-window-duo': {
        caption: '复古花窗前：两位好友在 Point Grey 礼堂极具标志性的格栅玻璃窗与木质座椅前微笑比耶留影。',
        exif: 'Point Grey 中学礼堂 · 2026 年 10 月 29 日 · StuCo Fall Fiesta · 校园合影',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-magee-soccer': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 男子足球',
    headline: '点球大战险胜 Magee：10 月 15 日 Point Grey 男子足球 2–2（点球 11–10）秋日场边图集',
    deck: '10 月 15 日 Point Grey 男子足球对阵 Magee 的四帧秋日暮光图集——定格点球瞬间、草坪脚下细节、逆光肖像与赛后簇拥门将的欢庆画面。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Bela Hartmann / PGPA 视觉新闻社 · Point Grey 中学足球场',
    photoCaption: '秋日暖阳下的终场狂欢：10 月 15 日险胜 Magee 后，Point Grey 男子足球队员们簇拥着橙衣门将在金黄秋叶下放声欢呼。',
    topics: ['PG 灰狗校队', '校园足球'],
    body: [
      '2026 年 10 月 15 日周四，Point Grey 男子足球队在主场迎来与西区对手 Magee 的交锋，双方常规时间战成 2–2，最终 Point Grey 在点球大战中以 11–10 险胜（官方比分：Point Grey 2+11，Magee 2+10）。',
      '本组由 Bela Hartmann 拍摄的四帧影像以画面为主记录当日氛围：金黄树影下全队围拢门将的欢呼、队友肩影之间定格的点球起脚瞬间、白线旁的球鞋与足球贴地特写，以及暮色逆光中的静谧场边肖像。',
    ],
    pullQuote: {
      text: '秋日暖光、点球大战 11–10 险胜 Magee，以及金黄叶影下全队簇拥门将的灿烂瞬间。',
      attribution: 'Bela Hartmann · 10 月 15 日 Point Grey 中学球场',
    },
    galleryFrames: {
      'pg-magee-celebrate': {
        caption: '终场欢呼：10 月 15 日险胜 Magee 后，Point Grey 男子足球队员在秋日金黄树影下簇拥橙衣门将纵情欢笑。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 15 日 · Point Grey 2–2（点球 11–10）Magee',
        photographer: 'Bela Hartmann',
      },
      'pg-magee-penalty': {
        caption: '点球瞬间：透过两位队友的前景肩影，白衣粉靴的 Point Grey 球员在阳光草坪上助跑主罚点球。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 15 日 · 点球大战',
        photographer: 'Bela Hartmann',
      },
      'pg-magee-footwork': {
        caption: '草皮特写：午后斜阳下球鞋与足球掠过白色边线的贴地瞬间。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 15 日 · 场边细节',
        photographer: 'Bela Hartmann',
      },
      'pg-magee-portrait': {
        caption: '逆光专注：金色秋阳勾勒出 5 号队友肩后静静凝望赛场的 Point Grey 球员侧影。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 15 日 · 场边肖像',
        photographer: 'Bela Hartmann',
      },
    },
    footerByline: '摄影与报道：Bela Hartmann',
  },

  'campus-pg-sr-vb-senior-night': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 排球 Senior Night',
    headline: 'Senior Night 主场 2–1 力克 University Hill：10 月 29 日 Point Grey 排球校队四帧图集（摄影：Lyna Hu）',
    deck: '10 月 29 日 Point Grey 高年级排球校队 Senior Night 主场 2–1 战胜 University Hill 的四帧场边图集，由 Lyna Hu 拍摄——定格手绘 Senior 海报合影、记分牌下的高空网前交锋、暂停围拢与场边欢笑瞬间。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '“Release the Hounds” 墙标下的 Senior Night 留念：10 月 29 日赛后，同学们举着手工制作的 “Eason #13 V-Ball Senior” 拼贴海报灿烂合影。',
    topics: ['PG 灰狗校队', '高年级排球'],
    body: [
      '2026 年 10 月 29 日周四晚 6 点，Point Grey（2A）在主场体育馆迎来 Senior Night 纪念之夜，并以 2–1 拿下对阵 University Hill（2A）的常规赛胜利。',
      '本组由 Lyna Hu 拍摄的四帧影像既记录了球网前的激情对抗，也留住了 Senior Night 最温暖的校园情谊：在“Release the Hounds”墙标下高举“Eason #13 V-Ball Senior”手绘海报的五人合影、22 号在蓝色记分牌下方高高跃起迎击对手拦网、蓝白折线墙前全队暂停围拢与光亮木地板倒影，以及网边队友搭肩相视而笑的动人瞬间。',
    ],
    pullQuote: {
      text: '“Release the Hounds” 墙标下的手绘纪念海报、记分牌下的腾空对决，以及值得珍藏的 2–1 Senior Night 主场之胜。',
      attribution: 'Lyna Hu · 10 月 29 日 Point Grey 中学体育馆 Senior Night',
    },
    galleryFrames: {
      'pg-srvb-senior-poster-group': {
        caption: 'Senior Night 合影：五位同学在主场木地板上笑对镜头，举起手工制作的黑蓝配色 “Eason #13 V-Ball Senior” 拼贴海报。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · Senior Night · Point Grey 2–1 University Hill',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-senior-scoreboard-jump': {
        caption: '高空网前对决：蓝色主场记分牌下，Point Grey 22 号舒展起跳挑战 University Hill 黑衣拦网，自由人 22 号在后方保护防守。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · Senior Night · 网前攻防',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-senior-huddle-wall': {
        caption: '暂停围拢：Point Grey 队员（17 号、22 号、10 号、4 号、6 号等）在蓝白折线墙前围成一圈聆听布置，身影映在光洁地板上。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · Senior Night · 暂停围拢',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-senior-floor-smile': {
        caption: '场边默契：一位 Point Grey 队员俯身轻按坐在光亮木地板上的队友双肩，两人相视开怀大笑。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · Senior Night · 场边瞬间',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-sr-vb-kitsilano': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 高年级排球',
    headline: '双人拦网与标志杆高点进攻：10 月 27 日 Point Grey 排球 1–2 激战 Kitsilano（摄影：Lyna Hu）',
    deck: '10 月 27 日 Point Grey 高年级排球主场 1–2 激战 3A 对手 Kitsilano 的三帧竖幅场边影像，由 Lyna Hu 拍摄——定格 11 号与 22 号同步双人拦网、17 号 Manning 贴网强攻与专注背影。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '双人铜墙铁壁：10 月 27 日主场 1–2 迎战 Kitsilano 的比赛中，Point Grey 11 号与 22 号默契同步跃起封堵对手扣球。',
    topics: ['PG 灰狗校队', '高年级排球'],
    body: [
      '2026 年 10 月 27 日周二晚 6 点，Point Grey（2A）坐镇主场体育馆迎战 3A 对手 Kitsilano，双方激战三局，最终 Point Grey 以 1–2 惜败。',
      '由 Lyna Hu 以竖幅镜头定格的三帧画面聚焦网前张力与专注瞬间：11 号与 22 号并肩腾空组成整齐的双人拦网封堵蓝衣攻手、17 号 Manning 贴近红白标志杆高点出手越过 Kitsilano 6 号拦网（自由人 22 号在下严阵以待），以及 17 号 Manning 在暖色木地板前的沉静背影肖像。',
    ],
    pullQuote: {
      text: '齐刷刷升过网口的双人拦网、贴近标志杆的高点出手，以及对阵 Kitsilano 时的沉着专注。',
      attribution: 'Lyna Hu · 10 月 27 日 Point Grey 中学体育馆',
    },
    galleryFrames: {
      'pg-srvb-kits-double-block': {
        caption: '同步双人拦网：Point Grey 11 号与 22 号在球网前默契并肩腾空，迎击 Kitsilano 蓝白战袍攻手的强力扣杀。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 27 日 · Point Grey 1–2 Kitsilano · 双人拦网',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-kits-manning-spike': {
        caption: '标志杆强攻：Point Grey 17 号 Manning 紧贴左侧红白标志杆跃起处理高球越过 Kitsilano 6 号，自由人 22 号在后保护。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 27 日 · Point Grey 1–2 Kitsilano · 边网进攻（17 号）',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-kits-manning-back': {
        caption: '沉静专注：Point Grey 17 号 Manning 身穿深蓝球衣与黑色护臂、面朝球场木地板的竖幅背影肖像。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 27 日 · 场边背影（17 号）',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-sr-vb-churchill': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 高年级排球',
    headline: '网口之上针锋相对：10 月 20 日 Point Grey 排球 0–2 迎战 Winston Churchill（摄影：Lyna Hu）',
    deck: '10 月 20 日 Point Grey 高年级排球主场 0–2 迎战 3A 劲旅 Winston Churchill 的三帧网前影像，由 Lyna Hu 拍摄——聚焦 22 号与 6 号一次次高跃网口的拼搏瞬间。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '并肩高跃网口：10 月 20 日主场迎战 Winston Churchill 的比赛中，Point Grey 22 号与 6 号齐齐伸臂争抢网口上方的 Molten 排球。',
    topics: ['PG 灰狗校队', '高年级排球'],
    body: [
      '2026 年 10 月 20 日周二晚 6 点，Point Grey（2A）在主场体育馆迎战 3A 对手 Winston Churchill，最终比分为 0–2。',
      '由 Lyna Hu 紧贴球网视角拍摄的这三帧画面，清晰定格了球队在网前的空中对抗：22 号与 6 号隔网并肩伸臂争抢掠过白带的 Molten 比赛用球、6 号在 Hounds 标语墙前直跃封堵 Churchill 11 号，以及 22 号全力起跳拦网时自由人 22 号在后排紧盯落点的防守站位。',
    ],
    pullQuote: {
      text: '在 Hounds 标语墙前紧贴白带腾空对抗——三帧利落网前镜头记录 10 月 20 日迎战 Winston Churchill 之夜。',
      attribution: 'Lyna Hu · 10 月 20 日 Point Grey 中学体育馆',
    },
    galleryFrames: {
      'pg-srvb-churchill-net-pair': {
        caption: '网口双人争抢：Point Grey 22 号与 6 号在球网后方同步跃起伸臂，紧盯网带上方的 Molten 排球。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · Point Grey 0–2 Winston Churchill · 网前争球',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-churchill-no6-block': {
        caption: '双手直跃拦网：Point Grey 6 号在 Hounds 墙标与励志标语前迎面起跳，正面封堵 Winston Churchill 11 号的网口进攻。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · Point Grey 0–2 Winston Churchill · 拦网（6 号）',
        photographer: 'Lyna Hu',
      },
      'pg-srvb-churchill-no22-block': {
        caption: '全力起跳封堵：Point Grey 22 号腾空双臂伸展封网，灰衣自由人 22 号在后排专注盯防。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · Point Grey 0–2 Winston Churchill · 网前拦网（22 号）',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-vantech-field-hockey': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 女子曲棍球',
    headline: 'Point Grey 女子曲棍球 1–0 力克 Vancouver Technical：10 月 19 日金色逆光主场四帧（摄影：Lyna Hu）',
    deck: '10 月 19 日 Point Grey 女子曲棍球队主场 1–0 战胜 Vancouver Technical 的四帧秋日暖光影像，由 Lyna Hu 拍摄——定格球门旁的赛场布置、挥杆击球瞬间、逆光微笑并肩与草坪疾驰侧影。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学草坪球场',
    photoCaption: '球门旁的金色午后：10 月 19 日主场 1–0 击败 Vancouver Technical 的比赛间隙，Point Grey 女子曲棍球队员围拢在教练身旁聆听布置。',
    topics: ['PG 灰狗校队', '女子曲棍球'],
    body: [
      '2026 年 10 月 19 日周一，Point Grey 女子曲棍球队（Girls Field Hockey）在主场草坪迎战 Vancouver Technical，以干脆利落的 1–0 拿下常规赛胜利。',
      '本组由 Lyna Hu 在明媚金色逆光下拍摄的四帧影像定格了当日草坪上的干净光影与队员风采：身着白色战袍的全队在球门框旁围听教练指导、手持蓝色 Gryphon 球杆舒展挥击的凌厉瞬间、斜阳发丝轮廓光下提着球杆与黄色标志碟并肩微笑的两位队友，以及掠过球门前的专注奔跑侧影。',
    ],
    pullQuote: {
      text: '十月午后穿透树影的金色逆光、利落的白衣战袍，以及主场 1–0 零封 Vancouver Technical 的沉着表现。',
      attribution: 'Lyna Hu · 10 月 19 日 Point Grey 中学球场',
    },
    galleryFrames: {
      'pg-fh-team-huddle': {
        caption: '场边布置：2 号、12 号、13 号、8 号、6 号等 Point Grey 女子曲棍球队员围聚在球门旁的阳光草坪上聆听教练战术指导。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 19 日 · Point Grey 1–0 Vancouver Technical · 赛场围拢',
        photographer: 'Lyna Hu',
      },
      'pg-fh-swing-action': {
        caption: '凌厉挥杆：Point Grey 队员双手紧握蓝色 Gryphon 曲棍球杆在逆光草坪上舒展挥击。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 19 日 · Point Grey 1–0 Vancouver Technical · 挥杆瞬间',
        photographer: 'Lyna Hu',
      },
      'pg-fh-golden-walk': {
        caption: '金色轮廓光：两位 Point Grey 队友手持球杆与黄色训练碟，在温暖斜阳中面带微笑并肩走过草坪。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 19 日 · 场边剪影',
        photographer: 'Lyna Hu',
      },
      'pg-fh-sideline-stride': {
        caption: '疾驰专注：Point Grey 队员持杆大步前插的侧面特写，柔焦背景里门将正守在球门前观察局势。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 19 日 · 赛场奔跑',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-field-hockey-bela': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 女子曲棍球',
    headline: '队长控球推进与门将头盔凝视：Point Grey 女子曲棍球四帧视觉特写（摄影：Bela Hartmann）',
    deck: '从阳光草坪上持 Mazon 球杆稳健带球、黄色 CAPTAIN 队长护腿带特写，到高调黑白门将面罩眼神与头盔双重曝光创意构图——Bela Hartmann 镜头下的 Point Grey 女子曲棍球四帧纪实。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Bela Hartmann / PGPA 视觉新闻社 · Point Grey 中学草坪球场',
    photoCaption: '主场草坪从容推进：Point Grey 女子曲棍球队长身着白衣与黄色队长袖标式护带，在秋日阳光下持 Mazon 球杆带球突破。',
    topics: ['PG 灰狗校队', '女子曲棍球'],
    body: [
      '由 Bela Hartmann 在 Point Grey 中学草坪边线拍摄，这组四帧女子曲棍球视觉专题将疾驰的赛场动态与富有张力的高调肖像语言并置呈现。',
      '首帧定格白衣队长紧盯脚下白球、持 Mazon 球杆迎着绿衣对手稳健推进；随后镜头压低至草皮齐平，特写黑白条纹球袜上的黄色 CAPTAIN 队长标识；第三帧以极简高调黑白剥离背景，只留门将透过金属面罩格栅投射出的沉静目光；收官则以通透的双重曝光将走上阳光球场的 22 号队员融入 Mazon 门将头盔轮廓之中。',
    ],
    pullQuote: {
      text: '草坪推进的速度、队长标识的微距细节、门将面罩后的冷峻凝视与双重曝光实验——四帧影像勾勒出女子曲棍球的四重质感。',
      attribution: 'Bela Hartmann · Point Grey 中学草坪球场',
    },
    galleryFrames: {
      'pg-fh-bela-turf-drive': {
        caption: '核心领衔：身着白色战袍并佩戴黄色队长标识带的 Point Grey 队长在阳光草坪上稳健控球，迎面突破绿衣防守队员。',
        exif: 'Point Grey 中学草坪球场 · 女子曲棍球 · 赛场控球',
        photographer: 'Bela Hartmann',
      },
      'pg-fh-bela-captain-band': {
        caption: '领袖印记：贴地微距镜头将系在黑白条纹球袜外的黄色 CAPTAIN 标识从柔焦绿茵背景中清晰凸显。',
        exif: 'Point Grey 中学草坪球场 · 女子曲棍球 · 细节特写',
        photographer: 'Bela Hartmann',
      },
      'pg-fh-bela-cage-gaze': {
        caption: '铁网凝视：高调黑白侧脸特写，定格 Point Grey 门将透过头盔金属护网紧锁赛场的专注眼神。',
        exif: 'Point Grey 中学草坪球场 · 女子曲棍球 · 黑白肖像',
        photographer: 'Bela Hartmann',
      },
      'pg-fh-bela-double-exposure': {
        caption: '双重曝光构图：迈步走向阳光草坪的 Point Grey 22 号身影，与半透明的 Mazon 门将头盔巧妙叠合。',
        exif: 'Point Grey 中学草坪球场 · 女子曲棍球 · 双重曝光',
        photographer: 'Bela Hartmann',
      },
    },
    footerByline: '摄影与报道：Bela Hartmann',
  },

  'campus-pg-pw-soccer': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 男子足球',
    headline: '常规时间铁血零封、点球惜败：Point Grey 男子足球 0–0（点球 2–4）憾负 Prince of Wales',
    deck: '10 月 22 日主场迎战西区对手 Prince of Wales，Point Grey 男子足球常规时间表现亮眼、一度差点率先破门，面对围攻严防死守且运气眷顾力保城门不失，最终点球 2–4 遗憾惜败——摄影：Lyna Hu。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学足球场',
    photoCaption: '十月晴空下肩并肩：Point Grey 男子足球队员在主场草坪紧拥围成一圈，随后在常规时间顽强零封 Prince of Wales。',
    topics: ['PG 灰狗校队', '校园足球'],
    body: [
      '2026 年 10 月 22 日周四，Point Grey 男子足球队坐镇主场迎战西区强敌 Prince of Wales，双方常规时间激战成 0–0，最终通过点球大战分出胜负（官方比分：Prince of Wales 0+4，Point Grey 0+2）。',
      '整场常规时间里，Point Grey 展现出极佳的竞技状态：进攻端屡屡制造威胁、一度非常接近攻破对方球门；防守端众志成城，加上比赛日的好运眷顾，即便面对对手的轮番围攻依然顽强守住零封、没有丢球。',
      '遗憾的是点球大战中以 2–4 惜败客队。由 Lyna Hu 在明媚秋日午后拍摄的这四帧场边影像，定格了全队的凝聚力与风采：开赛前蓝衣队友紧拥围拢的瞬间、10 号在金色阳光下轻踩皮球的沉着身影、蓝天白云下 11 号高举皮球准备界外球的仰拍镜头，以及 5 号在 Point Grey 古典校舍前微笑整理球衣的草坪剪影。',
    ],
    pullQuote: {
      text: '一度差点敲开对手球门，面对围攻严防死守、好运相伴力保常规时间一球未失——虽在点球大战 2–4 遗憾惜败，灰狗校队的拼搏令人动容。',
      attribution: 'Lyna Hu · 10 月 22 日 Point Grey 中学球场',
    },
    galleryFrames: {
      'pg-pw-huddle': {
        caption: '蓝衣同心：Point Grey 男子足球队员们在晴朗秋空与主场草坪上紧挽彼此、围拢鼓劲。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 22 日 · Point Grey 0–0（点球 2–4）Prince of Wales · 赛前围拢',
        photographer: 'Lyna Hu',
      },
      'pg-pw-no10-ball': {
        caption: '金色斜阳下的沉着：Point Grey 10 号在明媚草坪上右脚轻踩足球，身后是秋色斑驳的树影。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 22 日 · 场边肖像（10 号）',
        photographer: 'Lyna Hu',
      },
      'pg-pw-no11-throwin': {
        caption: '晴空界外球：低角度仰拍 Point Grey 11 号在湛蓝晴空下高举皮球准备掷界外球。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 22 日 · 边线界外球（11 号）',
        photographer: 'Lyna Hu',
      },
      'pg-pw-no5-jersey': {
        caption: '午后暖光：Point Grey 5 号在标志性校舍建筑前的绿茵场上微笑整理深蓝战袍。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 22 日 · 场边瞬间（5 号）',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-churchill-jr-volleyball': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · Junior 女排',
    headline: 'Point Grey Junior 女排对阵 Winston Churchill（0–2）：10 月 20 日主场四帧图集（摄影：Lyna Hu）',
    deck: '10 月 20 日 Point Grey Junior 女子排球主场迎战 Winston Churchill 的四帧场边图集，由 Lyna Hu 拍摄，定格网前回合、局间调整、击掌鼓劲与发球前的专注瞬间。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Lyna Hu / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: 'Hounds 主场壁画之下：10 月 20 日 Point Grey Junior 女子排球队在主场体育馆迎战 Winston Churchill。',
    topics: ['PG 灰狗校队', '女子排球'],
    body: [
      '2026 年 10 月 20 日周二，Point Grey Junior 女子排球队在主场体育馆迎战 Winston Churchill，最终比分为 0–2。',
      '本组由 Lyna Hu 拍摄的四帧影像以画面为主记录当晚球馆氛围：Hounds 墙标下的网前交锋、Point Grey 17 号回合间隙抱头调整的背影、网前队友彼此握手的默契瞬间，以及手托印有 PG 字样比赛用球准备发球的侧影特写。',
    ],
    pullQuote: {
      text: '温暖木地板光影、网前腾跃与回合间隙的默契互动，定格 Point Grey 主场球馆的青春切片。',
      attribution: 'Lyna Hu · 10 月 20 日 Point Grey 中学体育馆',
    },
    galleryFrames: {
      'pg-jrvb-net-rally': {
        caption: '主场网前：Point Grey 队员与替补席在体育馆标志性的 Hounds 墙标下投入网前攻防回合。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · Point Grey 0–2 Winston Churchill · 网前交锋',
        photographer: 'Lyna Hu',
      },
      'pg-jrvb-no17-reset': {
        caption: '回合间隙：Point Grey 17 号站在球网前双手抱头调整呼吸，凝望对面 Churchill 阵地。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · 场边瞬间（17 号）',
        photographer: 'Lyna Hu',
      },
      'pg-jrvb-net-handshake': {
        caption: '球网边的默契：两位队员在光亮木地板上伸手紧握、互相鼓劲。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · 网前互动',
        photographer: 'Lyna Hu',
      },
      'pg-jrvb-serve-prep': {
        caption: '发球前夕：14 号单手稳稳托起印有 PG 字样的排球，在球馆暖光中全神贯注准备发球。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 20 日 · 发球特写',
        photographer: 'Lyna Hu',
      },
    },
    footerByline: '摄影与报道：Lyna Hu',
  },

  'campus-pg-uhill-volleyball': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 女排图集',
    headline: 'Point Grey 排球 2–1 力克 University Hill：10 月 29 日主场五帧影像（摄影：Bela Hartmann）',
    deck: '10 月 29 日 Point Grey 主场 2–1 战胜 University Hill 的五帧场边与走廊影像，由 Bela Hartmann 拍摄，定格凌空动态、地板球鞋、看台手绘应援牌与赛后合影。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Bela Hartmann / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '赛后走廊合影：10 月 29 日主场 2–1 战胜 University Hill 后，Point Grey 队员们举着蓝色手绘应援牌开心留念。',
    topics: ['PG 灰狗校队', '女子排球'],
    body: [
      '2026 年 10 月 29 日周四，Point Grey（2A）在主场体育馆迎战 University Hill（2A），最终以 2–1 拿下胜利。',
      '本组由 Bela Hartmann 拍摄的五帧影像不赘述赛程细节，而是用镜头凝练当晚的场馆氛围与青春瞬间：22 号高高跃起击球的动感虚影、舒展双臂的背影特写、倒映在木地板上的粉蓝战靴、二楼看台高举手绘应援牌的同学们，以及赛后走廊里洋溢笑容的集体合影。',
    ],
    pullQuote: {
      text: '木地板上空的动感跃起、二楼栏杆前的手绘应援牌，以及 2–1 取胜后走廊里并肩微笑的合影。',
      attribution: 'Bela Hartmann · 10 月 29 日 Point Grey 中学体育馆',
    },
    galleryFrames: {
      'pg-vb-team-hallway': {
        caption: '赛后留念：Point Grey 队员们在体育馆走廊举着蓝色手绘应援牌留下温暖合影。',
        exif: 'Point Grey 中学 · 2026 年 10 月 29 日 · Point Grey 2–1 University Hill · 赛后合影',
        photographer: 'Bela Hartmann',
      },
      'pg-vb-jump-serve': {
        caption: '凌空动感：富有速度感的快门动态定格 22 号高高跃起、在球馆灯光下迎球击打的瞬间。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · 动作动态',
        photographer: 'Bela Hartmann',
      },
      'pg-vb-arms-reach': {
        caption: '舒展背影：22 号在白蓝条纹球馆墙前高举双臂的场边背影特写。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · 场边特写',
        photographer: 'Bela Hartmann',
      },
      'pg-vb-sneakers': {
        caption: '木地板倒影：贴地视角定格粉蓝撞色排球鞋与白色长袜在光亮球场地板上的清晰倒影。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · 场地细节',
        photographer: 'Bela Hartmann',
      },
      'pg-vb-balcony-fans': {
        caption: '看台助威：Point Grey 同学们倚在体育馆二楼护栏前，微笑高举手绘应援海报为场上加油。',
        exif: 'Point Grey 中学体育馆 · 2026 年 10 月 29 日 · 看台助威',
        photographer: 'Bela Hartmann',
      },
    },
    footerByline: '摄影与报道：Bela Hartmann',
  },

  'campus-pg-templeton-soccer': {
    categoryLabel: '校园生活',
    seriesLabel: '校园体育 · 灰狗校队足球',
    headline: '开局侧勾世界波难挽惜败：Point Grey 主场遭逆转 3–4 憾负 Templeton',
    deck: '10 月 1 日 Point Grey 主场校园足球对决，Lukia Edmiidz 开局轰出一记惊艳全场的侧勾破门世界波引爆全队欢呼，但灰狗校队在七球激战中遭 Templeton 逆转，最终 3–4 遗憾惜败。',
    authorRole: '校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学足球场',
    photoCaption: '主场蓝衣浪潮：Lukia Edmiidz 开局侧勾破门世界波后，Point Grey 灰狗校队全员（15 号、13 号及队友）欢笑着涌向彼此激情相庆。',
    topics: ['PG 灰狗校队', '校园足球'],
    body: [
      '2026 年 10 月 1 日周四，Point Grey 中学主场人工草坪迎来一场荡气回肠的校园足球热身激战，主场作战的 Point Grey 灰狗校队（西区）迎战来访的 Templeton（东区）。开场没多久，Lukia Edmiidz 便用一记凌空舒展的侧勾破门世界波引爆全场，帮助主队先声夺人。',
      '破门后的瞬间充满戏剧张力：身披 Point Grey 标志性蓝衣的 Lukia Edmiidz 展露灿烂笑容与队友激情相庆，而画面背景里身着黄衣的 Templeton 球员双手抱头、满脸震惊。紧接着，15 号、13 号与全队蓝衣小将一路狂奔欢笑着冲到一起庆祝，把主场气氛推向顶点。',
      '随后比赛演变为高强度的七球对攻大战。Point Grey 20 号一次次在边路带球强突甩开黄衣防守球员制造杀机，身穿亮橙色战袍的 31 号门将也在门前果断侧扑、全力封堵对手的凌厉攻门，双方攻防节奏丝毫不减。',
      '然而面对客队的顽强反扑，手握梦幻开局的 Point Grey 最终没能守住胜果，遗憾遭到 Templeton 逆转，以 3–4 惜败收场。尽管比分令人扼腕，但这四帧场边影像完整定格了灰狗校队的拼搏血性，以及 Lukia Edmiidz 那记注定被校园铭记的开局侧勾世界波。',
    ],
    pullQuote: {
      text: 'Lukia Edmiidz 开局那记侧勾破门世界波令整条 Point Grey 边线瞬间沸腾——即便最终 3–4 惨遭逆转惜败，灰狗校队的锋芒与热血依然熠熠生辉。',
      attribution: 'Aaron Peng · 10 月 1 日 Point Grey 中学球场',
    },
    galleryFrames: {
      'pg-templeton-celebrate': {
        caption: '世界波之后：Lukia Edmiidz 开局侧勾破门后与队友兴奋相庆，远处黄衣 Templeton 球员双手抱头满脸难以置信。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 1 日 · Point Grey 3–4 Templeton · 开局世界波庆祝',
        photographer: 'Aaron Peng',
      },
      'pg-templeton-squad': {
        caption: '蓝衣浪潮：Point Grey 灰狗校队（15 号、13 号及全队队友）在打破僵局后一路欢呼狂奔涌向彼此庆祝。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 1 日 · Point Grey 3–4 Templeton · 全队欢庆',
        photographer: 'Aaron Peng',
      },
      'pg-templeton-dribble': {
        caption: '边路强突：Point Grey 20 号在主场草皮上加速变向，带球甩开身后的 Templeton 黄衣防守球员。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 1 日 · Point Grey 3–4 Templeton · 边路推进',
        photographer: 'Aaron Peng',
      },
      'pg-templeton-keeper': {
        caption: '门前救险：身着亮橙色门将服的 Point Grey 31 号迅捷转身飞扑，紧盯半空飞来的威胁射门。',
        exif: 'Point Grey 中学球场 · 2026 年 10 月 1 日 · Point Grey 3–4 Templeton · 门将扑救',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-canadians-g2': {
    categoryLabel: '职业体育',
    seriesLabel: 'NWL 季后赛 · 第二场',
    headline: '纳特球场灯光下的再见高飞牺牲打：温哥华加拿大人队十局 5–4 险胜尤金夺下第二战',
    deck: '9 月 9 日在 Nat Bailey 球场的赛季主场收官夜，温哥华队在一垒与本垒接连上演毫米级攻防，并在十局延长赛再见对手，将系列赛大比分改写为 2–0。',
    authorRole: '棒球与场边摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Nat Bailey 球场',
    photoCaption: '投手丘上的掌控力：温哥华加拿大人队右投手在标志性的红色“ROGERS Field”全垒打墙与杰基·罗宾逊 42 号前全力挥臂投球。',
    topics: ['温哥华加拿大人队', '棒球'],
    body: [
      '2026 年 9 月 9 日的季后赛第二战，让 Nat Bailey 球场从第一颗好球一直紧绷到第十局的最后一个瞬间。身披黑色特别版球衣迎来赛季最后一个主场夜晚，温哥华加拿大人队面对尤金翡翠队寸步不让，向着 2–0 的系列赛赛点全力冲刺。',
      '背靠高耸的红色“ROGERS Field”墙与杰基·罗宾逊退役的 42 号背号，温哥华投手群不断攻击好球带，内野防线则寸土必争。九局常规赛内胜负始终在毫厘之间：尤金队 12 号一垒头部扑垒惊险躲过触杀，而加拿大人队 24 号滑向本垒板时钉鞋直撞捕手手套，满场观众瞬间屏住呼吸。',
      '即便季后赛张力拉满，这座被称为“The Nat”的百年风味球场依然保有温哥华社区独有的温度——局间休息时，身着红蓝条纹毛衣的小球迷欢笑着奔过内野草坪，整座看台则齐声起立陪伴球队进入延长局。',
      '第十局终于迎来总爆发：当 Gable Mitchell 击出再见高飞牺牲打锁定 5–4 惊险胜利，温哥华板凳席全体冲上红土疯狂庆祝；赛后全队沿边线列队，齐齐高举黑色球帽，向 2026 赛季最后一次满座的 Nat Bailey 看台致意。',
    ],
    pullQuote: {
      text: '本垒红土上的钉鞋与手套碰撞、第十局涌入场内的板凳席，以及面向看台高举的二十五顶黑色球帽——第二战拥有季后赛之夜最动人的一切画面。',
      attribution: 'Aaron Peng · 9 月 9 日 Nat Bailey 球场',
    },
    galleryFrames: {
      'vc-g2-pitcher': {
        caption: '掌控投手丘：温哥华加拿大人队右投手在九月夜灯与红色“ROGERS Field”墙和 42 号前完成全力投球动作。',
        exif: 'Nat Bailey 球场 · 2026 年 9 月 9 日 · NWL 季后赛第二场 · 投球瞬间',
      },
      'vc-g2-home-plate': {
        caption: '本垒毫厘之争：温哥华加拿大人队 24 号滑向本垒板直面尤金捕手手套（球清晰可见），主审俯身紧盯判罚。',
        exif: 'Nat Bailey 球场 · 2026 年 9 月 9 日 · NWL 季后赛第二场 · 本垒攻防',
      },
      'vc-g2-first-base': {
        caption: '一垒牵制危机：尤金队 12 号头部飞扑回垒，温哥华一垒手迅速收手套，裁判贴身锁定触杀时机。',
        exif: 'Nat Bailey 球场 · 2026 年 9 月 9 日 · NWL 季后赛第二场 · 一垒攻防',
      },
      'vc-g2-infield-fan': {
        caption: '局间球场温情：身穿红蓝条纹毛衣的小球迷在夜光记分牌下欢快奔跑穿过 Nat Bailey 内野草坪。',
        exif: 'Nat Bailey 球场 · 2026 年 9 月 9 日 · NWL 季后赛第二场 · 局间互动',
      },
      'vc-g2-walkoff-mob': {
        caption: '第十局再见狂欢：温哥华加拿大人队球员（4 号、13 号、5 号）冲向内野红土，在“ROGERS Field”墙前庆祝 5–4 绝杀胜利。',
        exif: 'Nat Bailey 球场 · 2026 年 9 月 9 日 · 温哥华加拿大人队 5–4 尤金（10 局）',
      },
      'vc-g2-cap-salute': {
        caption: '主场谢幕致敬：温哥华加拿大人队全体队员（6 号、24 号、13 号、15 号、14 号）高举黑色球帽向主队球迷鼓掌致意。',
        exif: 'Nat Bailey 球场 · 2026 年 9 月 9 日 · 赛后脱帽致意',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-fc-finale': {
    categoryLabel: '职业体育',
    seriesLabel: 'CPL 主场收官战',
    headline: '兰里夜灯之下：温哥华 FC 2–1 力克哈利法克斯，以季后赛冲刺胜利收官主场',
    deck: 'Thierno Bah 首开纪录，Matteo Campagna 第 76 分钟头球制胜，温哥华 FC 在兰里 Willoughby Community Park 奉上荡气回肠的常规赛主场收官之夜。',
    authorRole: '职业体育摄影师 · PG 摄影社',
    photoCredit: '摄影：Tiger Zhao / PGPA 视觉新闻社',
    photoCaption: '身着纯白球衣的温哥华 FC 与中场 Emrick Fotsing（17 号）在兰里主场收官战中向哈利法克斯流浪者队腹地推进。',
    topics: ['温哥华 FC', '加拿大超级联赛'],
    body: [
      '温哥华 FC 2026 赛季加超常规赛最后一个主场比赛，在开场哨吹响前便弥漫着季后赛级别的紧绷氛围。十月微凉的兰里夜空下，关乎季后赛席位排名的焦点战让 Willoughby Community Park 从边线到看台彻底沸腾。',
      '第 24 分钟“雄鹰”率先发难，Thierno Bah 禁区内敏锐抢点破门点燃主场看台。尽管哈利法克斯由 Lucas Olguin 在半场前扳平比分，温哥华依旧牢牢把握中场节奏——Emrick Fotsing（17 号）与锋线搭档频频利用转换空间发起犀利的纵向冲击。',
      '制胜时刻在第 76 分钟降临：Matteo Campagna 在禁区中路高高跃起力压防线头球破网，将比分改写为 2–1，白衣球员随即在硕大的红白“GOAL!”LED 大屏下紧紧相拥。',
      '从 1/1600 秒的利落边线定格，到刻意放慢快门追拍拉出白与天蓝流光的速度感画面，这组三帧影像忠实记录了温哥华 FC 主场收官夜的锋芒与激情。',
    ],
    pullQuote: {
      text: '当大屏幕在漆黑的兰里夜空亮起 GOAL，五件白色球衣冲到镜头前撞作一团，整整一个赛季的情绪都在那一帧被彻底压缩。',
      attribution: 'Tiger Zhao · PGPA 视觉新闻社',
    },
    footerByline: '摄影与报道：Tiger Zhao',
    galleryFrames: {
      'vfc-finale-action': {
        caption: '兰里中场提速：温哥华 FC 与 Emrick Fotsing（17 号）在主场收官战中突入哈利法克斯防线空档。',
        exif: 'Willoughby Community Park · 温哥华 FC 2–1 哈利法克斯 · 比赛实况',
        photographer: 'Tiger Zhao',
      },
      'vfc-finale-goal': {
        caption: '温哥华 FC 球员在点亮“GOAL!”字样的巨型屏幕下紧紧相拥，庆祝 2–1 再度领先。',
        exif: 'Willoughby Community Park · 温哥华 FC 2–1 哈利法克斯 · 进球庆祝',
        photographer: 'Tiger Zhao',
      },
      'vfc-finale-panning': {
        caption: '慢门边线追拍将兰里草坪化作纯粹的动感流线，温哥华 FC 球员甩开两名哈利法克斯防守队员加速突破。',
        exif: 'Willoughby Community Park · 温哥华 FC 2–1 哈利法克斯 · 动态追拍',
        photographer: 'Tiger Zhao',
      },
    },
  },

  'pro-whitecaps-playoff-march': {
    categoryLabel: '职业体育',
    seriesLabel: 'MLS 季后赛 · 赛前助威游行',
    headline: '从 Dublin Calling 到 BC Place：白浪队球迷在烟雾与歌声中集结，向季后赛首轮胜利进发',
    deck: '在头号种子温哥华白浪队（Vancouver Whitecaps FC）以 2–0 击败皇家盐湖城拿下 2026 MLS 季后赛首轮开门红之前，Vancouver Southsiders、Rain City Brigade 与 The Sisters 三大球迷组织齐聚市中心，带领蓝白大军浩荡步行至 BC Place。',
    authorRole: 'MLS 球迷文化与赛日摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Jerry Wang / PGPA 视觉新闻社',
    photoCaption: '蓝白旗帜、加拿大国旗与 Brian White 双杆横幅在滚滚烟雾中升起，白浪队球迷沿 Granville Street 向 BC Place 进发。',
    topics: ['温哥华白浪队', 'MLS 季后赛'],
    body: [
      '2026 赛季 MLS 季后赛首轮第一场温哥华白浪队对阵皇家盐湖城开球前数小时，温哥华市中心已彻底属于蓝色与白色。在 Granville Street 的 Dublin Calling 门前，来自 Vancouver Southsiders、Rain City Brigade 和 The Sisters 的球迷肩并肩集结，用鼓点、围巾与高亢的助威声点燃了微凉的十一月夜晚。',
      '当领队横幅在冬日雪花街灯下迈出第一步，赛前助威游行（March to the Match）沿街区不断汇流壮大，一路直指 BC Place。浓厚的彩色烟雾在挥舞的加拿大国旗、Rain City Brigade 队徽与手绘 Brian White 双杆旗帜间翻腾，数百双高举的手掌随每一段助威歌齐声拍击。',
      '游行队伍最动人的画面属于代代相传的球迷文化：经验丰富的领喊高举交叉鼓槌为人群起拍，身着白浪主场球衣的小球迷高举 2026 赛季会员围巾放声高歌。',
      '这股从街头涌起的磅礴气势一路延续进 BC Place 穹顶之下——30,193 名观众现场见证 Édier Ocampo（第 44 分钟）与 Bruno Caicedo（第 55 分钟）先后建功、门将高丘阳平（Yohei Takaoka）完成零封，温哥华白浪队 2–0 拿下首轮开门红，正式吹响季后赛向胜利进发的号角。',
    ],
    pullQuote: {
      text: '在 BC Place 吹响开场哨之前，Southsiders、Rain City Brigade 与 The Sisters 早已把从 Dublin Calling 到球场大门的 Granville Street，变成了一堵移动的声浪之墙。',
      attribution: 'Jerry Wang · MLS 季后赛首轮赛前游行',
    },
    footerByline: '摄影与报道：Jerry Wang',
    galleryFrames: {
      'wc-march-flags': {
        caption: '穿过 Granville Street 烟雾：加拿大国旗、白浪队蓝白横幅与 Brian White 双杆旗引领季后赛游行队伍奔向 BC Place。',
        exif: 'Granville Street 至 BC Place · MLS 季后赛首轮 · 赛前游行',
        photographer: 'Jerry Wang',
      },
      'wc-march-hands': {
        caption: '整齐划一的节拍：Vancouver Southsiders、Rain City Brigade 与 The Sisters 球迷在琥珀色烟雾与街灯下齐齐高举双手。',
        exif: '温哥华市中心 · Southsiders · Rain City Brigade · The Sisters',
        photographer: 'Jerry Wang',
      },
      'wc-march-youth': {
        caption: '新一代助威声：身穿主场球衣的小球迷高举 2026 赛季会员围巾，在通往 BC Place 的游行途中纵情高歌。',
        exif: 'Dublin Calling 至 BC Place · 白浪队球迷文化',
        photographer: 'Jerry Wang',
      },
      'wc-march-drummer': {
        caption: '引领鼓点节奏：交叉高举的鼓槌剪影映衬在浓烟、冬日雪花灯光、Rain City Brigade 旗帜与 Southsiders 围巾之间。',
        exif: 'Granville Street · MLS 季后赛首轮 · 鼓队与旗帜',
        photographer: 'Jerry Wang',
      },
    },
  },

  'pro-whitecaps-march-amber-hao': {
    categoryLabel: '职业体育',
    seriesLabel: 'MLS 季后赛 · 街头近距纪实',
    headline: '扩音器、双筒蓝白烟雾与 Granville 暮色：Amber Hao 镜头下的白浪队季后赛游行',
    deck: '置身 Vancouver Southsiders 与 Rain City Brigade 游行队列最前排，从 Dublin Calling 一路行至 Homer Street，Amber Hao 以五帧近距离街头纪实定格震耳助威声、蓝白浓烟与 Granville 街头的宁静蓝调时刻。',
    authorRole: '街头与球迷文化纪实摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Amber Hao / PGPA 视觉新闻社',
    photoCaption: '在 Homer Street 张开双臂：领喊高举蓝白扩音器，在冬日雪花街灯下指挥 Southsiders 与 Rain City Brigade 球迷大军。',
    topics: ['温哥华白浪队', 'MLS 季后赛'],
    body: [
      '置身温哥华白浪队赛前助威游行（March to the Match）的最前排队列中，摄影师 Amber Hao 放弃远距离长焦，选择贴近人群的街头沉浸视角。从 Smithe 与 Granville 交口处绿光闪烁的 Dublin Calling 门前出发，她的镜头直面横幅前呐喊助威的每一张面孔——张口高唱的神情、紧系颈间的围巾与指向前方的手势，将出发瞬间的张力凝固在画面中。',
      '当浩荡队伍沿着市中心亮起冬日雪花街灯的街区转入 Homer Street，整场游行化作一场气势磅礴的街头交响。站在领喊身后的低角度视角里，一只蓝白扩音器高高举过 Southsiders 巨幅横幅，远处 Rain City Brigade 的“No Pity in Rain City”乌鸦双杆旗与加拿大国旗在夜雾中翻涌向前。',
      '片刻之后，高举过顶的双筒烟雾罐在 Rain City Brigade 黑色横幅前喷涌出漫天蓝白浓烟；而在前排横幅沿线，身穿 TELUS 白浪球衣、颈挂“Our Club & City, Since 1974”围巾的球迷紧握 Southsiders 旗布，右侧翻腾的橙红烟雾将夜色映照得炽热滚烫。',
      '这组五帧专题以 Granville 与 Smithe 街口 The Pearl 霓虹招牌下的一帧静谧蓝调街景收尾：暮色车流旁，一位裹着黑色羽绒服的街头身影抱着小狗静坐翻书——在赛日喧嚣几步之外，温柔而真实地锚定了温哥华市中心的城市呼吸。',
    ],
    pullQuote: {
      text: '贴近最前排横幅时，游行不再是遥远的人群——而是一片汇聚的声浪、翻涌的蓝白烟雾，以及四周真实呼吸着的市中心街头。',
      attribution: 'Amber Hao · 白浪队赛前助威游行',
    },
    footerByline: '摄影与报道：Amber Hao',
    galleryFrames: {
      'wc-amber-capo-homer': {
        caption: '指挥 Homer Street：领喊背对镜头高举蓝白扩音器、张开双臂，迎向 Southsiders 横幅、“No Pity in Rain City”双杆旗与沸腾的暮色人群。',
        exif: 'Homer Street · 温哥华市中心 · 白浪队季后赛游行',
        photographer: 'Amber Hao',
      },
      'wc-amber-dublin-chant': {
        caption: 'Dublin Calling 门前的呐喊：前排白浪队球迷在绿色霓虹招牌下指向 Smithe Street 放声高唱，正式拉响游行号角。',
        exif: 'Dublin Calling · Smithe 与 Granville 街口 · 赛前集结',
        photographer: 'Amber Hao',
      },
      'wc-amber-southsiders-front': {
        caption: '紧握前排横幅：身穿 TELUS 球衣、佩戴“Our Club & City, Since 1974”围巾的球迷紧抓 Vancouver Southsiders 横幅，右侧橙色烟雾翻腾而起。',
        exif: '温哥华市中心 · Vancouver Southsiders 前排横幅',
        photographer: 'Amber Hao',
      },
      'wc-amber-twin-smoke': {
        caption: '蓝白烟浪：身着天蓝色白浪外套的球迷在 Rain City Brigade“Our City / Our Club / Our ’Caps”横幅前高举双筒烟雾罐，蓝白浓烟直冲夜空。',
        exif: '温哥华市中心 · Rain City Brigade · 双筒蓝白烟雾',
        photographer: 'Amber Hao',
      },
      'wc-amber-granville-dusk': {
        caption: 'Granville 与 Smithe 的静谧蓝调时刻：在 The Pearl 霓虹招牌与暮色车流之间，一位裹着羽绒服的身影怀抱小狗静坐读书，与几步之外的赛日热浪形成温柔对照。',
        exif: 'Granville 与 Smithe 街口 · 温哥华市中心 · 蓝调街头纪实',
        photographer: 'Amber Hao',
      },
    },
  },

  'pro-vancouver-canadians-aug14': {
    categoryLabel: '职业体育',
    seriesLabel: 'NWL · 8 月 14 日常规赛',
    headline: '纳特球场激战至最后一刻：5,750 名观众见证温哥华加拿大人队 4–5 惜败三城尘魔队',
    deck: '在大胜 14–4 后的次日周五（8 月 14 日），Jean Joseph 第六局轰出两分炮助温哥华短暂领先，但三城尘魔队随后反扑以 5–4 险胜——摄影：Aaron Peng。',
    authorRole: '棒球与场边摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Nat Bailey 球场',
    photoCaption: '周五的纳特球场：8 月 14 日对阵三城尘魔队的 4–5 焦灼之战中，温哥华加拿大人队击球员在 5,750 名观众注视下站上本垒。',
    topics: ['温哥华加拿大人队', '棒球'],
    body: [
      '在单场狂轰 14 分大胜后的 24 小时，温哥华加拿大人队于 2026 年 8 月 14 日周五重返 Nat Bailey 球场，在 5,750 名热情球迷的助威声中与三城尘魔队（Tri-City Dust Devils）展开了一场悬念拉满的一分之差拉锯战。',
      '与前一晚的末局狂潮不同，本场比赛的每一次投打与跑垒都扣人心弦。第六局温哥华队凭借 Jean Joseph 轰出的两分全垒打（全场贡献三分打点）以 2–1 取得领先，并在安打数上与对手战成 7–7；但三城尘魔队随后展开反击，并在牛棚守成下以 5–4 险胜温哥华。',
      '由 Aaron Peng 从纳特球场高处看台以 16:9 宽画幅定格的这五帧影像，完整串联起赛场各个角落：满座看台前的本垒对决、佩戴亮青色手套的 25 号投手与一垒手 3 号紧盯启动离垒的三城 19 号跑者、外野手在条纹绿茵上挥臂长传回防、明晰光束斜切红土投手丘的静谧一瞬，以及三位身着白色“The Nat”球衣的外野手在深绿外野墙前凌空撞胸的默契瞬间。',
    ],
    pullQuote: {
      text: '周五纳特球场的一分之争——5,750 名观众屏息凝望本垒，条纹外野草皮铺展眼前，每一寸垒包都拼至最后一个出局数。',
      attribution: 'Aaron Peng · 8 月 14 日 Nat Bailey 球场',
    },
    galleryFrames: {
      'vc-aug14-home-plate': {
        caption: '周五满座看台前：温哥华加拿大人队击球员在本垒蓄势待发，20 号队友在打击准备区注视战局。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 14 日 · 温哥华加拿大人队 4–5 三城 · 本垒',
        photographer: 'Aaron Peng',
      },
      'vc-aug14-infield-action': {
        caption: '一垒拉锯：戴着青色手套的 25 号投手与守垒的 3 号一垒手高度戒备，三城 19 号跑者踏红鞋起跑离垒。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 14 日 · 内野与跑垒',
        photographer: 'Aaron Peng',
      },
      'vc-aug14-outfield-throw': {
        caption: '外野长传：身着白色“The Nat”球衣的加拿大人队外野手跨过条纹草皮，扬臂将球回传内野。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 14 日 · 外野回传',
        photographer: 'Aaron Peng',
      },
      'vc-aug14-mound-dusk': {
        caption: '投手丘专注瞬间：一束光线斜切绿茵直指红土丘，温哥华先发投手收拢手套确认暗号。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 14 日 · 投手丘',
        photographer: 'Aaron Peng',
      },
      'vc-aug14-outfield-jump': {
        caption: '外野同心：三位身着白色主场球衣的加拿大人队外野手（含 20 号）在 Clark Woods LLP 绿墙前同步起跳撞胸致意。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 14 日 · 外野互动',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-canadians-tricity': {
    categoryLabel: '职业体育',
    seriesLabel: 'NWL · 8 月 13 日夜赛',
    headline: '纳特灯光下的十四分狂潮：温哥华加拿大人队末局爆发 14–4 大胜三城尘魔队',
    deck: '8 月 13 日在 Nat Bailey 球场第七局仍以 3–4 落后的局面下，Maddox Latta 轰出反超三分炮，Max Viera 第八局再添满贯全垒打，率温哥华队豪取六连胜。',
    authorRole: '棒球与场边摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Nat Bailey 球场',
    photoCaption: '热点三垒贴身触杀：三城三垒手跨过边线白粉飞扑触杀滑垒的温哥华加拿大人队跑者，三垒指导教练 14 号在界外线旁密切关注。',
    topics: ['温哥华加拿大人队', '棒球'],
    body: [
      '2026 年 8 月 13 日周四夜，温哥华加拿大人队与三城尘魔队（Tri-City Dust Devils）在 Nat Bailey 球场的前六局打得如同一场紧绷的夏季投手战。Jake Casey 首局安打先声夺人，三城第三局迅速扳平，随后温哥华凭借积极跑垒屡屡在三垒制造防守压力，并借 Ryan Sprock 的打点三垒安打将比分扩大到 3–1。',
      '从本垒正上方的高空记者席俯瞰，内野红土与深绿草皮在画面中化作纯粹的几何线条：白衣跑者飞身滑向三垒垒包、球从三城守备身边弹过，竖幅镜头更将投手丘收尾动作与本垒挥棒击球完美锁定在同一条中轴线上。',
      '战局在第七局骤然翻转。三城队上半局连得三分以 4–3 反超，但温哥华在下半局两出局后强势回应——Maddox Latta 一棒将球轰上 Hey Y’All Porch 看台，一记关键三分全垒打瞬间将比分逆转为 6–4，紧接着 Bryce Chance 击出两分二垒安打，将优势拉大至 8–4。',
      '第八局加拿大人队彻底终结悬念，单局狂灌六分并由 Max Viera 轰出震撼全场的满贯全垒打，最终在沸腾的满座主队球迷面前 14–4 大胜收官，将连胜纪录刷新至赛季新高的六连胜。',
    ],
    pullQuote: {
      text: '从本垒正上方俯视，棒球被提炼为最纯粹的几何秩序——红土、白线、离开投手板的来球，以及木棒咬中球心的那一刹那。',
      attribution: 'Aaron Peng · 8 月 13 日 Nat Bailey 球场',
    },
    galleryFrames: {
      'vc-tricity-swing': {
        caption: '瞬息击球：温哥华加拿大人队 26 号在三城捕手 25 号与本垒主审眼前精准挥棒击中来球。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 13 日 · 本垒',
      },
      'vc-tricity-third-safe': {
        caption: '果敢跑垒：温哥华加拿大人队 38 号安全滑上三垒，来球从三城三垒手 8 号身旁弹开，三垒指导教练 14 号紧盯球路。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 13 日 · 三垒滑垒',
      },
      'vc-tricity-third-tag': {
        caption: '热点三垒贴身触杀：三城三垒手跨过边线白粉飞扑触杀滑垒跑者，14 号教练在界外线旁密切关注。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 13 日 · 温哥华加拿大人队 14–4 三城 · 三垒触杀',
      },
      'vc-tricity-axis': {
        caption: '一帧囊括 60 英尺 6 英寸：三城投手在圆形红土丘完成投球瞬间，温哥华加拿大人队 8 号于本垒迎球挥棒。',
        exif: 'Nat Bailey 球场 · 2026 年 8 月 13 日 · 投打中轴竖幅（9:16）',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-fc-supra': {
    categoryLabel: '职业体育',
    seriesLabel: 'CPL · 9 月 6 日逆转战',
    headline: '从 0–2 到 3–2：温哥华 FC 兰里上演热血逆转击败魁北克 Supra',
    deck: '9 月 6 日开场 14 分钟便连丢两球后，温哥华 FC 依靠造乌龙、Lys Mousset 第 43 分钟扳平与 Thierno Bah 第 72 分钟绝杀，以 3–2 赢下荡气回肠的胜利。',
    authorRole: 'CPL 边线摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 兰里 Willoughby Community Park',
    photoCaption: '制胜功臣全速冲刺：打入第 72 分钟绝杀球的 Thierno Bah（7 号）甩开倒地铲抢的魁北克 Supra 后卫（5 号）带球推进。',
    topics: ['温哥华 FC', '加超联赛'],
    body: [
      '在 Willoughby Community Park，很少有比赛的情绪过山车像 2026 年 9 月 6 日温哥华 FC 对阵新军 FC Supra du Québec 那样剧烈。开场仅十四分钟，身着红白球衣的客队便由 M. Chrétien（10’）与 I. Condé（14’）连下两城，在夏末烈日下将主队逼入 0–2 绝境。',
      '但温哥华 FC 没有慌乱，而是果断提速猛攻两翼。前锋 Mohamed Amissi（10 号）一次次硬生生撕开 Supra 的边线逼抢，在客队教练席前突破包夹，甚至腾空横跃将高空球稳稳卸在脚下。',
      '潮水般的压迫终于在中场前十分钟撕开缺口：第 35 分钟对手 K. Ferdinand 自摆乌龙扳回一城；八分钟后 Lys Mousset（9 号）在第 43 分钟冷静破门追至 2–2，并奔向兰里主队教练席前与 Amissi 默契单膝跪地庆祝。',
      '易边再战，温哥华的速度彻底接管比赛。在一对一推进中势不可挡的 Thierno Bah（7 号）第 72 分钟强势破门，为兰里球迷献上一场难忘的 3–2 绝地翻盘。',
    ],
    pullQuote: {
      text: '开场十四分钟落后两球，整场逆转浓缩在四帧之中——边线压迫、腾空卸球、替补席前的默契庆祝，以及第 72 分钟的绝杀狂奔。',
      attribution: 'Aaron Peng · 9 月 6 日 Willoughby Community Park',
    },
    galleryFrames: {
      'vfc-supra-bah-drive': {
        caption: '制胜球星推进：第 72 分钟绝杀功臣 Thierno Bah（7 号）突过倒地放铲的魁北克 Supra 5 号后卫。',
        exif: 'Willoughby Community Park · 2026 年 9 月 6 日 · 第 72 分钟制胜 · Thierno Bah（7 号）',
      },
      'vfc-supra-celebration': {
        caption: '半场前扳平比分：Lys Mousset（9 号）与 Mohamed Amissi（10 号）在兰里替补席前同步单膝跪地庆祝第 43 分钟进球。',
        exif: 'Willoughby Community Park · 2026 年 9 月 6 日 · 温哥华 FC 3–2 魁北克 Supra',
      },
      'vfc-supra-dribble': {
        caption: '撕裂边线逼抢：Mohamed Amissi（10 号）在客队技术区前突破魁北克 Supra 23 号 Fernandez 的防守。',
        exif: 'Willoughby Community Park · 2026 年 9 月 6 日 · 边线突破',
      },
      'vfc-supra-volley': {
        caption: '全舒展空中停球：Mohamed Amissi（10 号）双脚完全离地，在边线挡板前用右脚背稳稳卸下高空来球。',
        exif: 'Willoughby Community Park · 2026 年 9 月 6 日 · 凌空控球',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-fc-pacific': {
    categoryLabel: '职业体育',
    seriesLabel: 'CPL · 8 月 14 日德比战',
    headline: '第 87 分钟兰里怒吼：Terran Campbell 绝平旧主，温哥华 FC 1–1 战平太平洋 FC',
    deck: '在 Ronan Kratt 上半场为太平洋 FC 先拔头筹后，前“三叉戟”射手 Terran Campbell 第 87 分钟凌空绝平，助温哥华 FC 将加超不败纪录延续至六场。',
    authorRole: 'CPL 边线摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 兰里 Willoughby Community Park',
    photoCaption: '第 87 分钟的彻底释放：面对旧主扳平比分后，Terran Campbell 面向沸腾的兰里看台挥拳怒吼。',
    topics: ['温哥华 FC', '加超联赛'],
    body: [
      '每一场萨利什海德比（Salish Sea Derby）在兰里都自带火药味，2026 年 8 月 14 日温哥华 FC 与太平洋 FC 的对话更是奉上了九十分钟的硬核铲抢、高空争顶与深夜绝平大戏。',
      '第 36 分钟太平洋 FC 率先破门，Ronan Kratt 接 Aidan Daniels 传球内切右脚兜射远角得手。凭借严密的紫黑防线与门将 Eleias Himaras 的多次神扑，客队将 1–0 的领先一直守到比赛尾声；与此同时，温哥华 FC 后防与队长门将 Callum Irving（1 号）同样稳健化解了对手的每一次反击。',
      '边线上的德比烈度从未降温：太平洋队后卫在主队横幅前屡屡飞身滑铲，而温哥华 FC 在小禁区上空寸土不让，频频用凌厉的左脚传中撕扯对手边路。',
      '苦等八十七分钟的爆发终于到来：接 Aboubacar Traore 助攻，面对旧主的前太平洋前锋 Terran Campbell 用一记精彩射门将比分扳为 1–1，紧握双拳冲过错愕的客队替补席，兰里看台瞬间山呼海啸，温哥华 FC 也由此将联赛不败场次扩大到六场。',
    ],
    pullQuote: {
      text: '在德比里苦熬八十七分钟，整座球场只需一次心跳便瞬间翻转——看台后排齐齐举臂欢呼，而身着紫衣的对手只能怔怔望向记分牌。',
      attribution: 'Aaron Peng · 8 月 14 日萨利什海德比',
    },
    galleryFrames: {
      'vfc-pacific-celebration': {
        caption: '第 87 分钟绝平瞬间：Terran Campbell 在沸腾的兰里看台前握拳怒吼，太平洋 FC 12 号呆立一旁。',
        exif: 'Willoughby Community Park · 2026 年 8 月 14 日 · 温哥华 FC 1–1 太平洋 FC',
      },
      'vfc-pacific-header': {
        caption: '掌控禁区制空权：温哥华 FC 2 号在队长 Callum Irving（1 号）身前高高跃起头球解围，太平洋 FC 66 号 Roshawn Juhmi 紧盯落点。',
        exif: 'Willoughby Community Park · 2026 年 8 月 14 日 · 禁区头球争顶',
      },
      'vfc-pacific-tackle': {
        caption: '边线德比火药味：太平洋 FC 后卫在兰里主队横幅前全力放铲破坏温哥华 FC 进攻。',
        exif: 'Willoughby Community Park · 2026 年 8 月 14 日 · 边线飞铲',
      },
      'vfc-pacific-volley': {
        caption: '边路推进：温哥华 FC 球员在边裁注视下送出一脚干脆的左脚解围长传。',
        exif: 'Willoughby Community Park · 2026 年 8 月 14 日 · 边线传递',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-fc-ottawa': {
    categoryLabel: '职业体育',
    seriesLabel: 'CPL · 8 月 1 日赛日',
    headline: '半场三球闪电战：温哥华 FC 八月烈日下 3–1 完胜渥太华竞技',
    deck: 'Mohamed Amissi 闪击破门、Lys Mousset 第 14 分钟点球建功，加上 Damiano Pecile 补时再下一城，助温哥华 FC 在兰里主场痛快拿下 3–1 胜利。',
    authorRole: 'CPL 边线摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 兰里 Willoughby Community Park',
    photoCaption: '撕破藏蓝包夹：温哥华 FC 6 号在空旷草坪从容起脚，身后三名渥太华竞技防守球员（10 号、14 号、18 号）紧追合围。',
    topics: ['温哥华 FC', '加超联赛'],
    body: [
      '2026 年 8 月 1 日灿烂的午后阳光下，温哥华 FC 面对渥太华竞技毫不手软。开场仅仅七分钟，Mohamed Amissi 便率先打破僵局，令主队球迷在边线沸腾。',
      '七分钟后诞生了全场最具代表性的镜头：第 14 分钟站上十二码点的 Lys Mousset 一脚势大力沉的射门洞穿渥太华门将 Chris Kalongo（31 号）的十指关——镜头正对球门后方的白色球网定格下皮球离脚瞬间，比分改写为 2–0。',
      '上半场补时第 45+2 分钟，Damiano Pecile 再入一球将比分扩大为 3–0，看台上升腾起滚滚黑白助威烟雾。尽管下半场 Tim Arnaud 为客队扳回一球，但温哥华稳稳守住 3–1 的精彩胜局。',
      '结合球门后方穿网抓拍的点球瞬间、中场面对藏蓝防线的紧逼对抗以及阳光下的看台烟雾，这组三帧影像忠实记录了兰里夏日的强势宣言。',
    ],
    pullQuote: {
      text: '隔着球门网从门将身后直拍，让第 14 分钟的点球瞬间化作纯粹的几何画面——白网、粉红门将手套与直窜死角的劲射。',
      attribution: 'Aaron Peng · 8 月 1 日 CPL 赛日',
    },
    galleryFrames: {
      'vfc-ottawa-midfield': {
        caption: '冲破藏蓝防线：温哥华 FC 6 号在禁区前沿起脚，三名渥太华竞技防守球员（10 号、14 号、18 号）迅速合围。',
        exif: 'Willoughby Community Park · 2026 年 8 月 1 日 · 中场拼抢',
      },
      'vfc-ottawa-penalty': {
        caption: '球门网后直击第 14 分钟：Lys Mousset 主罚点球洞穿渥太华竞技门将 Chris Kalongo（31 号）把守的球门，比分来到 2–0。',
        exif: 'Willoughby Community Park · 2026 年 8 月 1 日 · 温哥华 FC 3–1 渥太华竞技',
      },
      'vfc-ottawa-smoke': {
        caption: '灰白色球迷助威烟雾在阳光普照的兰里看台升腾，庆祝温哥华 FC 上半场三球狂潮。',
        exif: 'Willoughby Community Park · 2026 年 8 月 1 日 · 主队球迷看台',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-canadians-g1': {
    categoryLabel: '职业体育',
    seriesLabel: 'NWL 总决赛 · 第一场',
    headline: '纳特球场 8–7 鏖战：温哥华加拿大人队力克尤金夺下西北联盟总决赛首胜',
    deck: '在 Nat Bailey 球场 75 周年纪念之秋，温哥华队凭借 Austin Smith 的满贯炮与 Ryan Sprock 第八局高飞牺牲打逆转 0–3 落后，以 8–7 险胜尤金。',
    authorRole: '棒球与场边摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Nat Bailey 球场',
    photoCaption: '夜灯下的狂喜：温哥华加拿大人队 26 号在 38 号与 6 号身旁振臂高呼，庆祝球队 8–7 拿下西北联盟总决赛首战开门红。',
    topics: ['温哥华加拿大人队', '棒球'],
    body: [
      'Nat Bailey 球场的季后赛棒球总有着无可替代的韵律：满座红白看台的木质拍手声、深绿外野墙上手工悬挂的比分牌，以及缝有球场 75 周年徽章的奶油色“The Nat”球衣。2026 西北联盟冠军系列赛首战对阵尤金翡翠队，在三小时内把所有经典元素演绎到极致。',
      '尤金队开局反客为主，第二、三局接连得分在手动记分牌上挂出 3–0 领先。第三局下半 Maddox Latta 击出高飞牺牲打为温哥华追回一分（1–3）；第五局下半两出局时，Austin Smith 轰出一记 392 英尺满贯全垒打，瞬间将局势反超为 5–3。',
      '双方互不相让。第六局上半尤金以 7–5 夺回领先，加拿大人队下半局立刻还以颜色——David Calabrese 率先敲出三垒安打，随后 Jaxson West 与 JoJo Parker 背靠背二垒安打追成 7–7，全场彻底沸腾。',
      '第八局下半 Ryan Sprock 击出制胜高飞牺牲打送回 West，第九局 Bradley Wilson 连飙两次三振干脆关门，锁定 8–7 首战胜利。',
    ],
    pullQuote: {
      text: '当手动记分牌翻到比赛尾声、纳特球场灯光切开九月微雾，第一战的每一颗投球都带着十月大赛的重量。',
      attribution: 'Aaron Peng · Nat Bailey 球场',
    },
    galleryFrames: {
      'vc-g1-batter': {
        caption: '满座看台前的专注：温哥华加拿大人队 38 号身穿 75 周年奶油色“The Nat”球衣站上总决赛首战打击区。',
        exif: 'Nat Bailey 球场 · NWL 总决赛第一场 · 本垒打击区',
      },
      'vc-g1-scoreboard': {
        caption: '追赶早期 0–3 落后：温哥华加拿大人队 3 号在标志性的深绿色手动记分牌下注视场内局势。',
        exif: 'Nat Bailey 球场 · NWL 总决赛第一场 · 记分牌视窗',
      },
      'vc-g1-celebration': {
        caption: '夜灯下的狂喜：加拿大人队 26 号在 38 号与 6 号身旁振臂高呼，庆祝球队 8–7 拿下总决赛开门红。',
        exif: 'Nat Bailey 球场 · NWL 总决赛第一场 · 温哥华加拿大人队 8–7 尤金 · 赛后欢庆',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'pro-vancouver-canadians-g3': {
    categoryLabel: '职业体育',
    seriesLabel: 'NWL 总冠军 · 第三场',
    headline: '第九局两出局轰出追平两分炮！温哥华加拿大人队十二局 9–8 客场逆转横扫尤金，夺得 2026 西北联盟总冠军',
    deck: '9 月 11 日客战尤金 PK Park 球场，温哥华队在第九局上半落后 5–7 且仅剩最后一个出局数的绝境下，由 David Calabrese 轰出 103.3 英里初速、412 英尺中外野追平两分全垒打，最终凭借 Ryan Sprock 第十二局超前安打 9–8 逆转夺得自 2011 年隶属蓝鸟队以来的第六座西北联盟总冠军。',
    authorRole: '棒球与赛场报道 · PGPA 视觉新闻社',
    photoCredit: '比赛视频来源：MiLB.TV · 报道与视频剪辑：Aaron Peng / PGPA 视觉新闻社',
    photoCaption: '绝境一击：第九局上半两出局落后两分，温哥华加拿大人队 24 号 David Calabrese 抓住尤金投手 Liam Simon（45 号）0–1 球数挥棒，轰出 103.3 英里初速、412 英尺中坚全垒打追平比分。',
    topics: ['温哥华加拿大人队', '棒球'],
    body: [
      '在 Nat Bailey 球场凭借 Gable Mitchell 第十局再见高飞牺牲打惊险拿下第二战、大比分 2–0 拿到赛点之后，温哥华加拿大人队于 2026 年 9 月 11 日飞赴美国俄勒冈州尤金市 PK Park 球场，力争一举横扫夺得自 2011 年与多伦多蓝鸟队建立隶属关系以来的第六座西北联盟（Northwest League）总冠军（亦为 High-A 时代第二冠）。然而前七局战罢，背水一战的尤金翡翠队一路建立起 7–3 的四分优势，眼看就要把系列赛拖入第四场。',
      '逆风之下的温哥华没有放弃：球队先在第八局追回一分、第九局再添一分将分差迫近至 5–7，随后在第九局上半两出局、二垒有人的最后关头把希望交到了加拿大籍外野手 David Calabrese（24 号）手中。面对尤金右投 Liam Simon（45 号）投出的 0–1 球数，Calabrese 果断挥棒，一记出棒初速高达 103.3 英里/小时、飞行距离 412 英尺的深远飞球越过中外野手 Jose Ortiz 与黄色全垒打墙，硬生生将比分扳成 7–7 平！',
      '上方两段 MiLB.TV 现场转播视频完整记录了这场载入队史的逆转时刻：在第一段视频（0:25）中，小白球刚飞越全垒打墙，Calabrese 绕过一垒便高举右手指天庆祝，温哥华板凳席全体冲到栏杆前振臂欢呼，随后他在本垒与队友紧紧相拥，将比分扳成 7–7 平。',
      '进入延长赛后悬念拉满：双方在第十局各得一分战成 8–8，第十一局互交白卷。在第二段视频（0:19）中，第十二局上半 Ryan Sprock 果断攻击尤金投手 Nabholz 的首球，敲出穿越中线的关键一垒安打；中外野手 Jose Ortiz 奋力回传本垒，但二垒跑者 JoJo Parker（13 号）以一记干脆利落的头部扑垒率先触垒得分，帮助温哥华 9–8 反超！下半局 Jack Eshleman 稳稳守住最后三个出局数，温哥华加拿大人队在客场完成荡气回肠的 3–0 横扫，成功捧起 2026 赛季西北联盟总冠军奖杯！',
    ],
    pullQuote: {
      text: '九局两出局 412 英尺追平两分炮，十二局首球穿越中线制胜安打——两记荡气回肠的挥棒，为温哥华加拿大人队带回自 2011 年隶属蓝鸟以来的第六座西北联盟总冠军。',
      attribution: 'PGPA 棒球新闻组 · 9 月 11 日尤金 PK Park 球场',
    },
    videoChapters: {
      '0:00': '九局上两出局：Calabrese 0–1 果断出棒',
      '0:06': '412 英尺两分炮飞越中外野追平 7–7',
      '0:20': '本垒相拥沸腾，吹响十二局逆转夺冠号角',
    },
    videoClipChapters: {
      'calabrese-9th-hr': {
        '0:00': '九局上两出局：Calabrese 0–1 果断出棒',
        '0:06': '412 英尺两分炮飞越中外野追平 7–7',
        '0:20': '本垒相拥沸腾，将比赛拖入延长赛',
      },
      'sprock-12th-rbi': {
        '0:00': '十二局上（8–8）：Sprock 果断攻击首球穿越中线',
        '0:08': 'JoJo Parker 头部扑垒安全回本垒，9–8 反超',
        '0:14': '温哥华休息区沸腾庆祝制胜超前分',
      },
    },
    footerByline: '报道与视频剪辑：Aaron Peng',
  },

  'city-lead': {
    categoryLabel: '城市风貌',
    seriesLabel: '冬日雪山 · 海岸山脉',
    headline: '冰封碧湖映雪峰：厚重风暴云下静卧高地的冰川雪山',
    deck: '沉郁铅灰的山地云层之下，一道深暗的常青针叶林带隔开白雪皑皑的冰川峰峦与蔓延全湖的淡青色冰面。',
    authorRole: '风光与雪山摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社',
    photoCaption: '风暴云掠过白雪覆盖的冰川雪峰与深暗高山松林，倒映在静谧冰封的淡青色冰川湖面上。',
    topics: ['海岸山脉', '高山冬韵'],
    body: [
      '从温哥华细雨绵绵的海岸向内陆驱车不远，海拔的攀升便将湿润的太平洋阴云重塑为凛冽的雪山极简画卷。夏日里泛着翠蓝水波的高山冰川湖，在隆冬披上了风塑雪岸、半透明青冰与墨黑针叶林的静谧轮廓。',
      '以 16:9 宽幅构图定格在低垂的风暴天幕之下，整幅画面自然划分为三层克制的色带：炭灰云层衬托下冷峻耀眼的冰川岩峰、横贯地平线如刀刻般的暗绿松林，以及前景里延伸向覆雪枯木的淡青色冰封湖面。',
      '褪去明信片式的晴朗蓝天，低沉阴云反而让冰川湖面细腻的矿物质青色得以充分呼吸，将不列颠哥伦比亚的高山旷野化作一幅冰雪、森林与花岗岩的静默诗篇。',
    ],
    pullQuote: {
      text: '当风暴云低垂在冰封的高山湖面之上，雪山不再像一张明信片，而像刀凿斧劈出的岩石与寒冰。',
      attribution: 'Aaron Peng · 城市风貌与风光组',
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'city-beijing-workers-stadium': {
    categoryLabel: '城市风貌',
    seriesLabel: '北京 · 工人体育场（工体）',
    headline: '伟大的工人阶级：破云烈日之下，仰望北京工人体育场广场丰碑剪影',
    deck: '矗立于北京工人体育场外，仰拍逆光中破云而出的烈日与高举旗帜的雄伟雕塑——以光影与丰碑，致敬建设城市与时代的伟大工人阶级。',
    authorRole: '城市地标与建筑摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 北京工人体育场',
    photoCaption: '北京工人体育场外经典迎风举旗雕塑：万丈阳光刺破翻涌的青金云海，致敬伟大的工人阶级。',
    topics: ['北京工人体育场', '伟大的工人阶级'],
    body: [
      '在北京城众多的城市记忆里，很少有一座建筑能像北京工人体育场（工体）一样，将历史荣光、劳动精神与亿万人的呐喊融为一体。1959 年，无数建设者以惊人毅力将它铸就为新中国首都十大建筑之一；如今焕新归来的新工体，依然与“伟大的工人阶级”这份厚重而滚烫的精神底色紧紧相连。',
      '摄影师以极低视角紧贴基座仰望，将高举飘扬旗帜的青铜雕塑定格在翻涌的云层与万丈逆光之中。当耀眼的日光恰好自旗帜顶端破云而出，整片天空化作深邃青蓝与温暖金边交织的宏阔画卷。',
      '摒弃繁杂背景，唯余磐石般的基座、昂扬向上的剪影与磅礴云海——这幅宽银幕城市切片，既是对北京工人体育场的深情凝望，更是献给伟大的工人阶级的视觉礼赞。',
    ],
    pullQuote: {
      text: '烈日破云，旗帜高扬——矗立在北京工人体育场外的雄伟剪影，永远致敬伟大的工人阶级。',
      attribution: 'Aaron Peng · 北京工人体育场',
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'city-changsha-orange-isle': {
    categoryLabel: '城市风貌',
    seriesLabel: '长沙 · 橘子洲头',
    headline: '湘江暮色映橘洲：金色薄雾下遥望橘子洲头青年雕塑与江面孤舟',
    deck: '落日熔金铺满湘江江面，薄雾轻笼岳麓层峦；在长沙橘子洲头，巍然矗立的青年毛泽东艺术雕塑与江心一叶轻舟同框入画。',
    authorRole: '城市地标与风光摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 长沙橘子洲头',
    photoCaption: '金色暮雾轻笼湘江与岳麓山峦，长沙橘子洲头青年毛泽东艺术雕塑巍然挺立，前景江面一叶小舟静静驶过。',
    topics: ['橘子洲头', '长沙'],
    body: [
      '如一道长长的绿洲静卧于湘江江心，橘子洲头始终是长沙最具辨识度的城市天际线与历史坐标。洲头南端，高耸的青年毛泽东艺术雕塑面朝江水远眺，见证着这座山水洲城日复一日的晨昏流转。',
      '在这幅以长焦空间压缩定格的黄金时刻画面里，温暖的琥珀色霞光透过江面薄雾，将背后绵延的岳麓山脊晕染成层叠的金色水墨，让花岗岩雕塑刚毅的轮廓与洲畔郁郁葱葱的林木愈发沉静厚重。',
      '洲岸长堤之下，开阔的湘江江面泛起细碎金波，唯有一叶深色小舟悄然划过水面——宏阔的城市丰碑与江上悠然的烟火气息在此刻达成微妙平衡，凝结成一幅极具诗意的长沙江景切片。',
    ],
    pullQuote: {
      text: '湘江金晖、岳麓轻雾与江心孤舟，在橘子洲头的暮色里汇成一幅沉静而壮阔的山水洲城画卷。',
      attribution: 'Aaron Peng · 长沙橘子洲头',
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'city-alpine-mist-ridge': {
    categoryLabel: '城市风貌',
    seriesLabel: '雪山云雾 · 高山纪实',
    headline: '没入白雾之中：漫天飘雪下隐入山云的陡峭雪岭与冷杉林',
    deck: '细密雪花斜掠过陡峭的高山岩脊，低沉灰雾正将锯齿状的花岗岩峰顶吞没在深黑冬林之上。',
    authorRole: '风光与雪山摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社',
    photoCaption: '飘落的细雪掠过深色常青林与积雪峭壁，远方山脊在厚重高海拔云雾中若隐若现。',
    topics: ['海岸山脉', '高山冬韵'],
    body: [
      '高踞山谷之上，雪山气候极少在一分钟内保持静止。当冰冷的云团漫过山脊上沿，陡峭的花岗岩壁在纯白雪坡与炭黑阴影间剧烈切换，数以千计的深色针叶林沿着凌厉的对角线攀援而上。',
      '保留原始 3:2 比例与克制的自然影调，铅灰色山雾柔化了高处峰峦的边界，空气中隐约掠过的细雪轨迹则为下方幽暗林海添上静谧的质感。',
      '画面里的全部反差皆出自自然之手——墨黑松林、湿冷山岩、新降粉雪，以及不断压低的海岸山脉云墙。',
    ],
    pullQuote: {
      text: '站在雪山山脊上，云雾会替你完成构图取舍——只留下白雪、暗岩与斜切天际的冬林。',
      attribution: 'Aaron Peng · 雪山纪实',
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'city-lions-gate-aerial': {
    categoryLabel: '城市风貌',
    seriesLabel: '航拍纪实 · 第一峡湾',
    headline: '绿桥之下的洁白航迹：晴日高空俯瞰狮门大桥与布拉德内湾',
    deck: '冬日晴朗阳光照耀第一峡湾，一艘快艇在史丹利公园海堤与北岸山麓之间，沿着狮门大桥下方划出笔直修长的白色尾迹。',
    authorRole: '航拍与城市景观摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社',
    photoCaption: '第一峡湾高空视角：快艇在狮门大桥绿色悬索桥塔下方拉出锐利的斜向白色水痕，直指布拉德内湾。',
    topics: ['温哥华暮色', '狮门大桥'],
    body: [
      '从第一峡湾上空俯瞰，温哥华最具辨识度的狮门大桥化作一条纤细而优雅的绿色丝线，将史丹利公园苍翠的岬角与西温、北温层叠起伏的山麓紧密相连。通透的冬日阳光勾勒出钢结构悬索桥塔、川流不息的车龙，以及右上角天际处点缀积雪的山峰。',
      '在下方青碧的海面上，一艘疾驰的快艇穿过桥底，拖出一条醒目笔直的白色斜向尾迹，为宁静开阔的海岸全景注入利落的动感节奏。',
      '画面左下角，史丹利公园海堤沿潮汐岸线优雅弯曲，稳稳锚定了这座城市最具代表性的工程、海洋与山峦交汇之地。',
    ],
    pullQuote: {
      text: '一座绿色的悬索大桥、一条蜿蜒的石砌海堤，以及斜切第一峡湾的一道洁白航迹。',
      attribution: 'Aaron Peng · 航拍温哥华',
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'city-justin-shanghai-bund': {
    categoryLabel: '城市风貌',
    seriesLabel: '蓝调时刻 · 上海外滩',
    headline: '掌中星芒映浦江：蓝调时刻从上海外滩远眺陆家嘴天际线',
    deck: '蓝调暮色降临黄浦江畔，上海外滩亲水平台上一名静坐的身影向江面举起一束璀璨星芒，与彼岸亮起灯火的东方明珠及陆家嘴楼群遥相呼应。',
    authorRole: '城市景观摄影师 · PGPA 视觉新闻社',
    photoCredit: '摄影：Justin Zhang / PGPA 视觉新闻社',
    photoCaption: '上海外滩蓝调时刻长曝光：隔黄浦江望向东方明珠、环球金融中心与上海中心大厦。',
    topics: ['上海外滩', '蓝调时刻'],
    body: [
      '当深邃的钴蓝暮色笼罩黄浦江面，上海外滩便从白日喧闹的观景步道化作一座流光溢彩的城市舞台。前景温润的木质阶梯与石材平台倒映着暖黄路灯，对岸陆家嘴的摩天大楼则逐一亮起轮廓。',
      'Justin Zhang 收小光圈拍摄，将江畔路灯与画面中央高举的掌中光源化作锐利耀眼的多角星芒，以一位面向东方静坐的背影稳稳锚定整幅广角构图。',
      '护栏之外，东方明珠、金茂大厦、上海环球金融中心与上海中心大厦错落耸立于深蓝暮空之下，远处天际仍残留着一抹柔和的晚霞余晖。',
    ],
    pullQuote: {
      text: '蓝调时刻的外滩，江面留存着黄昏最后的暖光，而对岸的陆家嘴正一座接一座亮起灯火。',
      attribution: 'Justin Zhang · PGPA 视觉新闻社',
    },
    footerByline: '摄影与报道：Justin Zhang',
  },

  'city-justin-woodland-cascade': {
    categoryLabel: '城市风貌',
    seriesLabel: '慢门纪实 · 林间叠瀑',
    headline: '黛石丝瀑：葱郁林荫下的阶梯叠瀑慢门纪实',
    deck: '在茂密翠绿的林冠下放慢快门，跃过深色青苔岩石的湍急水流化作柔白丝带，静静汇入幽暗清澈的水潭。',
    authorRole: '城市景观摄影师 · PGPA 视觉新闻社',
    photoCredit: '摄影：Justin Zhang / PGPA 视觉新闻社',
    photoCaption: '竖构图慢门长曝光：层层叠水滑过湿润深岩，四周环绕着葱郁蕨叶与林荫光影。',
    topics: ['慢门长曝光', '林间光影'],
    body: [
      '从开阔的城市天际线退入幽静浓荫的林间水景，需要截然不同的拍摄节奏。不再用 1/2000 秒凝固瞬间，而是通过慢速快门，让顺着层叠岩阶奔涌而下的水流化作轻盈通透的丝绸质感。',
      'Justin Zhang 使用 Sony A7C II 以竖构图取景，四周低垂的绿叶与前景蕨类植物将湿润的深色巨石严密环抱，仅让几缕斑驳的林间午后阳光轻落在石面微凸的棱角之上。',
      '叠瀑底端，泛着冷调蓝白的水花在幽深潭面上柔和散开——粗粝湿润的岩石肌理与静谧流动的水光形成鲜明对照，在都市之外定格片刻清幽。',
    ],
    pullQuote: {
      text: '在浓密林荫下把快门多留一秒，奔涌的水流便会化作掠过黛石的一笔静谧水墨。',
      attribution: 'Justin Zhang · PGPA 视觉新闻社',
    },
    footerByline: '摄影与报道：Justin Zhang',
  },

  'city-justin-vancouver-aerial': {
    categoryLabel: '城市风貌',
    seriesLabel: '航拍纪实 · 温哥华',
    headline: '水岸与雪峰之间的半岛：高空俯瞰温哥华市中心与福溪',
    deck: '夹于福溪游艇码头与白雪覆顶的北岸群山之间，温哥华市中心的玻璃天际线舒展出利落的海岸几何。',
    authorRole: '航拍与城市景观摄影师 · PGPA 视觉新闻社',
    photoCredit: '摄影：Justin Zhang / PGPA 视觉新闻社',
    photoCaption: '温哥华市中心天际线横跨福溪与布拉德内湾，远处是覆盖初雪的北岸山脉。',
    topics: ['温哥华暮色'],
    body: [
      '从福溪上空俯视，你会立刻明白温哥华的城市轮廓为何在北美独树一帜：密集的玻璃住宅塔楼直接从弧形海堤拔地而起，南岸停泊着数以百计的白帆，西北角则衔接广袤的史丹利公园苍翠林海。',
      '在 Justin Zhang 的这幅广角航拍中，布拉德桥、格兰维尔桥与甘比桥三座大桥牢牢锚定水岸，BC Place 的半透明穹顶与温哥华港的红色龙门吊点缀在东侧岸线。',
      '高楼之后、布拉德内湾彼岸，陡峭的北岸山脊覆着新降的皑皑白雪，将一座繁忙的太平洋港口城市化作水、玻璃与山石交织的立体画卷。',
    ],
    pullQuote: {
      text: '在福溪高空俯瞰，只需一眼便能读懂温哥华的全部韵律——游艇码头、跨海大桥、玻璃楼宇与远方雪山。',
      attribution: 'Justin Zhang · PGPA 视觉新闻社',
    },
    footerByline: '摄影与报道：Justin Zhang',
  },

  'city-justin-seattle-rainier': {
    categoryLabel: '城市风貌',
    seriesLabel: '太平洋西北 · 西雅图',
    headline: '埃利奥特湾晴空之上：清澈午后阳光里的太空针塔与雷尼尔雪山',
    deck: '在太平洋西北难得一见的通透午后，西雅图天际线从太空针塔尖一路穿过市中心玻璃高楼，精准对焦远方冰川覆顶的雷尼尔雪山。',
    authorRole: '航拍与城市景观摄影师 · PGPA 视觉新闻社',
    photoCredit: '摄影：Justin Zhang / PGPA 视觉新闻社',
    photoCaption: '长焦空间压缩视角：晴朗蓝天下，西雅图太空针塔、市中心楼群与雷尼尔雪山同框呼应。',
    topics: ['温哥华暮色'],
    body: [
      '沿温哥华以南的卡斯卡迪亚走廊南下，极佳的大气能见度让西雅图经典观景台化作一次绝佳的长焦压缩练习。高空轻云掠过澄澈蓝天，午后阳光犀利切过贝尔敦与市中心的玻璃立面。',
      'Justin Zhang 的构图在画面左右三分线上稳稳托起两座地标：左侧前景是太空针塔的钢铁支脚与太平洋科学中心的白色哥特式拱门，右侧天际线则是覆满冰川、巍然耸立的雷尼尔火山锥体。',
      '几乎没有海雾阻隔，从前景的常青林木与砖砌住宅，到水岸球场拱架与远方雪山，每一层建筑与自然轮廓都清晰锐利。',
    ],
    pullQuote: {
      text: '当太平洋西北的天空终于彻底放晴，雷尼尔雪山不再显得远在九十公里之外，而是直接步入了城市天际线。',
      attribution: 'Justin Zhang · PGPA 视觉新闻社',
    },
    footerByline: '摄影与报道：Justin Zhang',
  },

  'city-justin-burrard-inlet': {
    categoryLabel: '城市风貌',
    seriesLabel: '海港航拍 · 布拉德内湾',
    headline: '布拉德内湾的三道尾迹：北岸港口前穿梭作业的航船',
    deck: '俯瞰温哥华繁忙的深水海港，客运渡轮、游艇与红色船体巡逻艇在深青色海面上划出三条洁白耀眼的平行弧线。',
    authorRole: '航拍与城市景观摄影师 · PGPA 视觉新闻社',
    photoCredit: '摄影：Justin Zhang / PGPA 视觉新闻社',
    photoCaption: '三艘船只在北温哥华水岸粮仓码头与海岸雪山脚下划出利落的白色尾迹。',
    topics: ['温哥华暮色'],
    body: [
      '多数水岸照片习惯把布拉德内湾拍成倒映天际线的静谧明镜，但从航道高空俯瞰，它更像一幅永不停歇的航海几何画布。午后斜阳里，三艘船只以交错角度驶过深蓝海水，在微风细浪上绘出醒目的洁白尾迹。',
      'Justin Zhang 的镜头将流动的航迹几何与北温哥华工业水岸并置——巨大的青绿色屋顶粮仓码头、停靠泊位的散货巨轮，以及从居民区背后拔地而起的积雪山坡。',
      '画面最右侧柔和的金色薄雾里，远方本拿比的高楼在低斜阳光下隐约闪耀，将动感的水面轨迹稳稳嵌入大温哥华宏阔的地理坐标之中。',
    ],
    pullQuote: {
      text: '在宁静午后的布拉德内湾上空，每一艘渡轮与港作船都在海面画下转瞬即逝的线条。',
      attribution: 'Justin Zhang · PGPA 视觉新闻社',
    },
    footerByline: '摄影与报道：Justin Zhang',
  },

  'vssaa-magee-angel-un-swimming': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · BCSS 游泳省赛资格赛',
    headline: 'Lord Byng 泳将 Angel Un 三项达标晋级 2026 年 BCSS 游泳省锦标赛',
    deck: 'Lord Byng 中学游泳选手 Angel Un 在 11 月资格赛中斩获三项个人项目亚军，成功晋级 2026 年卑诗省中学体育协会（BCSS）游泳省锦标赛。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Daisy Chan / PGPA 视觉新闻社',
    photoCaption: 'Lord Byng 中学游泳选手 Angel Un 在 11 月 BCSS 游泳省赛资格赛泳道中破浪前行。',
    topics: ['VSSAA', 'BCSS 游泳', '游泳'],
    body: [
      'Lord Byng 中学游泳选手 Angel Un 在 11 月资格赛中于三项个人项目中均收获第二名，成功获得 2026 年卑诗省中学体育协会（BCSS）游泳省锦标赛参赛资格。',
      'Un 在 50 米自由泳游出 27.85 秒、100 米自由泳游出 59.38 秒，并在 100 米蝶泳（公开组）游出 1:05.78，顺利晋级省锦标赛。',
    ],
    galleryFrames: {
      'magee-swim-angel-un-freestyle': {
        caption: '自由泳冲刺水花四溅：Un 在 50 米自由泳游出 27.85 秒、100 米自由泳游出 59.38 秒，晋级 2026 年 BCSS 游泳省锦标赛。',
        exif: 'Canon EOS R6m2 · EF 70–200mm f/2.8L IS USM · 120mm · f/2.8 · 1/8000s · ISO 25600 · 2026 年 11 月 6 日',
        photographer: 'Daisy Chan',
      },
      'magee-swim-angel-un-breath': {
        caption: '头戴银色 BYNG SWIM TEAM 泳帽与蓝色泳镜的 Angel Un 在 11 月 BCSS 资格赛蝶泳比赛中破水换气。',
        exif: 'Canon EOS R6m2 · EF 70–200mm f/2.8L IS USM · 190mm · f/2.8 · 1/3200s · ISO 12800 · 2026 年 11 月 6 日',
        photographer: 'Daisy Chan',
      },
      'magee-swim-angel-un-butterfly': {
        caption: '蝶泳双臂前移瞬间：Angel Un 在 100 米蝶泳（公开组）中游出 1:05.78 顺利达标晋级。',
        exif: 'Canon EOS R6m2 · EF 70–200mm f/2.8L IS USM · 190mm · f/2.8 · 1/3200s · ISO 12800 · 2026 年 11 月 6 日',
        photographer: 'Daisy Chan',
      },
    },
    footerByline: '摄影与报道：Daisy Chan',
  },

  'vssaa-magee-churchill-girls-hockey-media-day': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 女子冰球媒体日',
    headline: 'Magee–Churchill 女子冰球队 2026–27 赛季媒体日与完整名单',
    deck: 'Magee 中学与 Sir Winston Churchill 中学联队女子冰球队（@mageechurchillgirlshockey）2026–27 赛季冰面媒体日合影及完整名单。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Daisy Chan / PGPA 视觉新闻社',
    photoCaption: 'Magee–Churchill 女子冰球队三名球员在 2026–27 赛季媒体日身着橙色球衣在冰面留影。',
    topics: ['VSSAA', '冰球', 'Magee–Churchill 女子冰球队'],
    body: [
      '由 Magee 中学与 Sir Winston Churchill 中学联合组建的女子冰球队（@mageechurchillgirlshockey）身着橙色 Orange Jersey Project 球衣走上冰面，完成 2026–27 赛季媒体日拍摄。',
      '2026–27 赛季大名单共包含 22 名球员、5 名教练及 2 名球队经理。',
    ],
    roster: {
      kicker: '2026–27 赛季阵容名单',
      title: 'Magee–Churchill 女子冰球队',
      subtitle: 'Churchill 中学 & Magee 中学联队 · @mageechurchillgirlshockey',
      playersHeading: '球员名单（22 人）',
      players: [
        { number: '1', name: 'Jade da Silva' },
        { number: '2', name: 'Annie Tu' },
        { number: '3', name: 'Izzana Halim' },
        { number: '4', name: 'Renata Vega Huerta' },
        { number: '7', name: 'Seira Hiyama' },
        { number: '8', name: 'Hayley Lin' },
        { number: '9', name: 'Analia Lombeida' },
        { number: '11', name: 'Kaley Mukai' },
        { number: '12', name: 'Emmie Song' },
        { number: '13', name: 'Aria Huo' },
        { number: '15', name: 'Tuula Johnson' },
        { number: '16', name: 'Charlotte Campbell' },
        { number: '17', name: 'Betty Lin' },
        { number: '18', name: 'Charlotte Garraway' },
        { number: '20', name: 'Lucia Feng' },
        { number: '21', name: 'Annika Kung' },
        { number: '23', name: 'Sylvanna Chen' },
        { number: '24', name: 'Jessica Kwong' },
        { number: '25', name: 'Judy Ryu' },
        { number: '31', name: 'Sophia Han' },
        { number: '45', name: 'Kirsten Lacerna' },
        { name: 'Anna Wang' },
      ],
      staffGroups: [
        {
          label: '教练团队',
          members: [
            'Matthew Yuen',
            'Juliette De Loof',
            'Asia Wong',
            'Shane Bilodeau',
            'Tyler Quan',
          ],
        },
        {
          label: '球队经理',
          members: ['Breanna Eribal', 'Kara Chin'],
        },
      ],
    },
    galleryFrames: {
      'magee-hockey-media-day-trio': {
        caption: '三名 Magee–Churchill 女子冰球队球员在 2026–27 赛季媒体日身着 Orange Jersey Project 橙色球衣，手持挂有红白黑绒球冷帽的冰球杆在冰面合影。',
        exif: 'Canon EOS 50D · EF 50mm f/1.4 USM · 50mm · f/1.4 · 1/1000s · ISO 1000 · 2026 年 12 月 4 日',
        photographer: 'Daisy Chan',
      },
      'magee-hockey-media-day-quartet': {
        caption: '四名 Magee–Churchill 女子冰球队球员在 2026–27 赛季媒体日身着橙色球衣脚踏冰刀在球门前留影。',
        exif: 'Canon EOS 50D · EF 50mm f/1.4 USM · 50mm · f/1.6 · 1/1000s · ISO 800 · 2026 年 12 月 4 日',
        photographer: 'Daisy Chan',
      },
      'magee-hockey-media-day-group': {
        caption: '八名 Magee–Churchill 女子冰球队成员在球门前身着橙色球衣与黑色队服外套完成冰面集体合影。',
        exif: 'Canon EOS 50D · EF 50mm f/1.4 USM · 50mm · f/1.4 · 1/1000s · ISO 640 · 2026 年 12 月 4 日',
        photographer: 'Daisy Chan',
      },
    },
    footerByline: '摄影与报道：Daisy Chan',
  },

  'vssaa-magee-sr-girls-volleyball-media-day': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 高年级女子排球媒体日',
    headline: 'Magee 中学高年级女子排球队 2026–27 赛季媒体日与完整名单',
    deck: 'Magee 中学高年级女子排球队（@magee_sr.girlsvball）在红色灯光体育馆完成的三帧 2026–27 赛季媒体日人像拍摄，定格 1 号 K. Chan、9 号 C. Chang、10 号 M. Zhang、5 号 P. Liou 与 17 号球员风采，附新赛季完整名单。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Daisy Chan / PGPA 视觉新闻社',
    photoCaption: 'Magee 中学高年级女子排球队 1 号 K. Chan 与 9 号 C. Chang 在 2026–27 赛季媒体日红光球网下留影。',
    topics: ['VSSAA', '排球', 'Magee 中学'],
    body: [
      'Magee 中学高年级女子排球队（@magee_sr.girlsvball）身着黑红配色 Magee 球衣，在红色灯光映照下的体育馆球网前完成 2026–27 赛季媒体日拍摄。',
      '新赛季 Magee 狮子队高年级女排由 Andrew Remedios 执教，大名单共包含 13 名球员。',
    ],
    roster: {
      kicker: '2026–27 赛季阵容名单',
      title: 'Magee 中学高年级女子排球队',
      subtitle: 'Magee Lions · @magee_sr.girlsvball',
      playersHeading: '球员名单（13 人）',
      players: [
        { number: '1', name: 'K. Chan' },
        { number: '2', name: 'P. Peixoto' },
        { number: '3', name: 'Z. Zhao' },
        { number: '5', name: 'P. Liou' },
        { number: '6', name: 'D. Chan' },
        { number: '7', name: 'L. Rezaei' },
        { number: '9', name: 'C. Chang' },
        { number: '10', name: 'M. Zhang' },
        { number: '11', name: 'S. Foster' },
        { number: '13', name: 'P. Hernández' },
        { number: '16', name: 'C. Zhang' },
        { number: '18', name: 'V. Leung' },
        { number: '22', name: 'A. Villanueva' },
      ],
      staffGroups: [
        {
          label: '主教练',
          members: ['Andrew Remedios'],
        },
      ],
    },
    galleryFrames: {
      'magee-sr-vb-media-day-duo': {
        caption: 'Magee 狮子队高年级女排 1 号 K. Chan 与 9 号 C. Chang 在红色灯光的体育馆球网下摆出默契造型完成媒体日拍摄。',
        exif: 'Canon EOS 50D · EF 50mm f/1.4 USM · 50mm · f/5.6 · 1/160s · ISO 400 · 2026 年 11 月 27 日',
        photographer: 'Daisy Chan',
      },
      'magee-sr-vb-media-day-17-10': {
        caption: '背靠背亮相球网下：Magee 17 号与 10 号 M. Zhang 在红色地灯映照的体育馆中抱臂完成 2026–27 赛季媒体日合影。',
        exif: 'Magee 中学体育馆 · 2026–27 赛季高年级女排媒体日',
        photographer: 'Daisy Chan',
      },
      'magee-sr-vb-media-day-17-5': {
        caption: '红光球场人像：Magee 17 号与 5 号 P. Liou 身着黑红狮子队战袍在排球网前比出轻松手势留影。',
        exif: 'Magee 中学体育馆 · 2026–27 赛季高年级女排媒体日',
        photographer: 'Daisy Chan',
      },
    },
    footerByline: '摄影与报道：Daisy Chan',
  },

  'vssaa-magee-2026-sr-boys-basketball-david-thompson': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 高年级男子篮球',
    headline: '1 月 23 日毕业年级主场日：Magee 高年级男篮在满场助威中力克 David Thompson',
    deck: '2026 年 1 月 23 日周五 Magee 中学大体育馆三帧场边纪实：在全校 Pep Rally 动员会与毕业年级主场日的热烈氛围中，Magee 狮子队高年级男篮激战险胜 David Thompson。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Daisy Chan / PGPA 视觉新闻社 · Magee 中学大体育馆',
    photoCaption: '2026 年 1 月 23 日毕业年级主场日，Magee 9 号在与 David Thompson 的激战中专注观察场上局势。',
    topics: ['VSSAA', '篮球', 'Magee 中学'],
    body: [
      '2026 年 1 月 23 日周五下午，Magee 中学大体育馆在 2026 年 Pep Rally 动员会与毕业年级主场日（Senior Game）的沸腾助威声中迎来高年级男子篮球焦点战，Magee 狮子队最终力克来访的 David Thompson 中学，赢下这场精彩对决。',
      '满座的学生观众席与墙上高悬的历届冠军旗帜为球队注入强劲能量，狮子队全场保持高强度拼抢节奏，在胶着对抗中顶住压力守住主场胜利。',
      '三帧场边实拍记录了本场 Senior Game 的炽热瞬间：9 号球员直面对手防守的冷静神情、11 号在欢呼看台与冠军旗帜前高高跃起的腾空瞬间，以及 4 号柔和出手后与 6 号一同注视篮球轨迹的定格画面。',
    ],
    galleryFrames: {
      'magee-2026-sr-bball-dt-9': {
        caption: '主场严阵以待：Magee 9 号在座无虚席的大体育馆看台前迎战 David Thompson 14 号。',
        exif: 'Magee 中学大体育馆 · 2026 年 1 月 23 日 · 高年级男子篮球对阵 David Thompson',
        photographer: 'Daisy Chan',
      },
      'magee-2026-sr-bball-dt-11': {
        caption: '满场沸腾中的纵身一跃：Magee 11 号在冠军锦旗与欢呼的学生看台前高高腾空。',
        exif: 'Magee 中学大体育馆 · 2026 年 1 月 23 日 · 高年级男子篮球对阵 David Thompson',
        photographer: 'Daisy Chan',
      },
      'magee-2026-sr-bball-dt-4': {
        caption: '柔和出手定格：Magee 4 号投篮后保持标准压腕手型，队友 6 号在一旁紧盯球路。',
        exif: 'Magee 中学大体育馆 · 2026 年 1 月 23 日 · 高年级男子篮球对阵 David Thompson',
        photographer: 'Daisy Chan',
      },
    },
    footerByline: '摄影与报道：Daisy Chan',
  },

  'vssaa-pg-byng-girls-soccer-semifinal': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA 季后赛 · 女足半决赛',
    headline: '5 月 14 日 VSSAA 女足半决赛：Point Grey（2A）在 University Hill 迎战 Lord Byng（3A）',
    deck: '5 月 14 日 University Hill 球场四帧现场纪实：2A 级别 Point Grey 女子足球队在 VSSAA 季后赛半决赛第一场直面 3A 劲旅 Lord Byng，在艰难的客场考验中坚持拼搏至终场。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · University Hill 球场',
    photoCaption: '5 月 14 日 VSSAA 女足半决赛，Point Grey 门将在 University Hill 球场门前发动组织进攻。',
    topics: ['VSSAA', '足球', 'Point Grey 中学'],
    body: [
      '2026 年 5 月 14 日（周四），Point Grey 中学女子足球队（2A）在 University Hill 球场迎来 VSSAA 季后赛半决赛第一场，对阵 3A 级别对手 Lord Byng 中学。',
      '面对实力强劲的 3A 对手，这注定是一场极其艰难的季后赛较量，但 Point Grey 队员们始终全力以赴——从门将身披紫色背心在禁区前稳健出球，到 9 号与 12 号在红衣防守队员紧逼下积极护球与边路推进，场边教练也全程在边线紧盯局势并指挥调度。',
    ],
    galleryFrames: {
      'pg-girls-soccer-byng-keeper': {
        caption: '身着紫色门将背心与蓝色手套的 Point Grey 门将在球门前手抛发球，于半决赛中组织后场出球。',
        exif: 'University Hill 球场 · 2026 年 5 月 14 日',
        photographer: 'Aaron Peng',
      },
      'pg-girls-soccer-byng-duel': {
        caption: 'Point Grey 9 号在 Lord Byng 15 号贴身紧逼下护球控球，边裁在底线附近紧盯球路。',
        exif: 'University Hill 球场 · 2026 年 5 月 14 日',
        photographer: 'Aaron Peng',
      },
      'pg-girls-soccer-byng-wing': {
        caption: 'Point Grey 12 号沿边线带球高速推进，Lord Byng 7 号在身后回追盯防。',
        exif: 'University Hill 球场 · 2026 年 5 月 14 日',
        photographer: 'Aaron Peng',
      },
      'pg-girls-soccer-byng-coach': {
        caption: '场边注视：Point Grey 教练在 5 月 14 日半决赛期间站在 University Hill 球场边线观察场上局势。',
        exif: 'University Hill 球场 · 2026 年 5 月 14 日',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-magee-girls-soccer': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 女子足球',
    headline: '4 月 30 日 VSSAA 女子足球：Point Grey（2A）主场 5–0 完胜 Magee（3A）',
    deck: '4 月 30 日晴朗午后 Point Grey 主场草坪两帧现场纪实：2A 级别 Point Grey 女子足球队在 VSSAA 常规赛主场 5–0 零封完胜 3A 对手 Magee。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学足球场',
    photoCaption: '4 月 30 日 VSSAA 女子足球主场 5–0 完胜 Magee 的比赛中，Point Grey 队员在阳光下加速甩开 Magee 12 号。',
    topics: ['VSSAA', '足球', 'Point Grey 中学'],
    body: [
      '2026 年 4 月 30 日（周四），Point Grey 中学女子足球队（2A）在主场草坪举行的 VSSAA 女子足球常规赛中火力全开，以 5–0 完胜 3A 级别同城对手 Magee 中学。',
      '整场比赛 Point Grey 在灿烂阳光下牢牢掌控节奏：进攻端频频凭借速度与盘带撕开黑衣防线，后防线与身着浅蓝背心的门将则稳健守住禁区，为主场拿下一场酣畅淋漓的零封大胜。',
    ],
    galleryFrames: {
      'pg-girls-soccer-magee-dribble': {
        caption: '边路提速突破：Point Grey 白衣球员在主场草皮带球甩开 Magee 12 号，前景处 21 号队友随时准备接应。',
        exif: 'Point Grey 中学足球场 · 2026 年 4 月 30 日 · Point Grey 5–0 Magee',
        photographer: 'Aaron Peng',
      },
      'pg-girls-soccer-magee-keeper': {
        caption: '稳守主场零封：身着浅蓝门将背心的 Point Grey 门将抱球出击组织进攻，Magee 17 号与 10 号退防回位。',
        exif: 'Point Grey 中学足球场 · 2026 年 4 月 30 日 · Point Grey 5–0 Magee',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-king-george-boys-soccer': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 高年级男足 · 4–1',
    headline: '10 月 28 日 VSSAA 高年级男足：Point Grey（2A）主场 4–1 击败 King George（2A）',
    deck: '2025 年 10 月 28 日秋日主场三帧纪实：Point Grey（2A）高年级男足在 VSSAA 常规赛主场 4–1 力克 King George（2A），定格边路对抗、赛场欢笑与全队大合影。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学足球场',
    photoCaption: '2025 年 10 月 28 日 Point Grey（2A）4–1 战胜 King George（2A）主场边路拼抢瞬间。',
    topics: ['VSSAA', '足球', 'Point Grey 中学'],
    body: [
      '2025 年 10 月 28 日周二，Point Grey 中学（2A）高年级男子足球队在主场人工草坪迎来 VSSAA 常规赛较量，最终以 4–1 干净利落地击败来访的 King George 中学（2A）。',
      '秋意渐浓的球场上，三帧实拍记录了灰狗队在边路与黑青色客队球衣对手寸土必争的身体对抗、教学楼前充满欢笑的场边互动，以及赛后全队与教练组手捧比赛用球的集体合影。',
    ],
    galleryFrames: {
      'pg-2025-kg-duel': {
        caption: '秋叶下的边路贴身拼抢：身着皇家蓝球衣的 Point Grey 球员与 King George 17 号全力争抢球权。',
        exif: 'Point Grey 中学足球场 · 2025 年 10 月 28 日 · Point Grey 4–1 King George',
        photographer: 'Aaron Peng',
      },
      'pg-2025-kg-carry': {
        caption: '绿茵场上的轻松时刻：教学楼前，Point Grey 队友笑着将同伴横抱离场，身旁的 King George 5 号也面带笑意。',
        exif: 'Point Grey 中学足球场 · 2025 年 10 月 28 日 · Point Grey 4–1 King George',
        photographer: 'Aaron Peng',
      },
      'pg-2025-kg-team': {
        caption: '主场大合影：4–1 战胜 King George 后，2025 赛季 Point Grey 高年级男足全体队员与教练在主场草坪合影留念。',
        exif: 'Point Grey 中学足球场 · 2025 年 10 月 28 日 · Point Grey 4–1 King George',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-sr-boys-soccer-tryouts': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 2025 高年级男足校队试训',
    headline: '2025 赛季 Point Grey 高年级男子足球校队试训现场',
    deck: '2025 年 9 月 9 日 Point Grey 中学主场人工草坪三帧试训纪实：定格新赛季高年级男足分组对抗的高强度节奏、贴身拼抢与赛前专注瞬间。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学足球场',
    photoCaption: '2025 年 9 月 Point Grey 中学高年级男子足球校队试训分组对抗瞬间。',
    topics: ['VSSAA', '足球', 'Point Grey 中学'],
    body: [
      '2025 年 9 月 9 日午后，Point Grey 中学高年级男子足球队在主场草坪展开 2025 赛季校队试训，新老球员在烈日下的分组对抗中全力争夺新赛季大名单席位。',
      '三帧现场影像记录了试训中的激烈节拍：中场三人全力冲刺拼抢二分之一球、教学楼前的贴身一对一护球对抗，以及边线控球观察全局的冷静瞬间。',
    ],
    galleryFrames: {
      'pg-2025-tryout-scrimmage': {
        caption: '2025 年 9 月 9 日高年级男足试训对抗中，三名参训球员在阳光下的 Point Grey 球场全力冲刺争抢地板球。',
        exif: 'Sony α6700 · FE 24–105mm f/4 G OSS · 61mm · f/4 · 1/2000s · 2025 年 9 月 9 日',
        photographer: 'Aaron Peng',
      },
      'pg-2025-tryout-duel': {
        caption: '教学楼前的紧逼对抗：身着黑红球衣的球员在半空控球推进，身着白色训练背心的防守队员贴身回追。',
        exif: 'Sony α6700 · FE 24–105mm f/4 G OSS · 105mm · f/4 · 1/2000s · 2025 年 9 月 9 日',
        photographer: 'Aaron Peng',
      },
      'pg-2025-tryout-ball': {
        caption: '边线观察局势：一身黑衣的参训队员踩球停顿，在 Point Grey 体育馆建筑前抬头寻找传球路线。',
        exif: 'Sony α6700 · FE 24–105mm f/4 G OSS · 105mm · f/4 · 1/2000s · 2025 年 9 月 9 日',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-jr-boys-basketball-cariboo-hill': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 低年级男子篮球',
    headline: 'Aaron Wan 29 分、Aiden Wang 27 分合砍 56 分，Point Grey 低年级男篮客场大胜 Cariboo Hill 迎赛季开门红',
    deck: '2025 年 11 月 25 日季前揭幕热身赛，Point Grey 中学低年级男子篮球队客场大胜 Cariboo Hill 中学收获新赛季首胜，Aaron Wan 与 Aiden Wang 联手砍下 56 分主导全场。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Cariboo Hill 中学体育馆',
    photoCaption: '2025 年 11 月 25 日赛季揭幕战，Point Grey 8 号在 Cariboo Hill 主场壁画前运球推进。',
    topics: ['VSSAA', '篮球', 'Point Grey 中学'],
    body: [
      '2025 年 11 月 25 日晚 6 时 30 分，Point Grey 中学低年级男子篮球队在本拿比 Cariboo Hill 中学体育馆迎来 2025–26 赛季揭幕热身赛，并以一场酣畅淋漓的客场大胜斩获新赛季首胜。',
      '本场比赛中，Aaron Wan 独得 29 分、Aiden Wang 贡献 27 分，两人合力轰下 56 分，带领灰狗队自开场跳球起便牢牢掌控比赛节奏，持续扩大领先优势并顺利拿下开门红。',
      '三帧客场场边实拍记录了本场揭幕战的精彩瞬间：加拿大国旗下的开场跳球争顶、迎着 Cariboo Hill 防守球员的高点跳投，以及在对方队徽壁画前从容运球组织的进攻画面。',
    ],
    galleryFrames: {
      'pg-2025-jr-bball-cariboo-dribble': {
        caption: '客场掌控节奏：Point Grey 8 号在 Cariboo Hill Chargers 队徽壁画前持球推进，队友 15 号在侧翼拉开空间策应。',
        exif: 'Cariboo Hill 中学体育馆 · 2025 年 11 月 25 日 · 低年级男子篮球',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-cariboo-jumpshot': {
        caption: '外线干拔出手：Point Grey 15 号迎着 Cariboo Hill 33 号与 31 号的防守高高跃起完成中远投。',
        exif: 'Cariboo Hill 中学体育馆 · 2025 年 11 月 25 日 · 低年级男子篮球',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-cariboo-tipoff': {
        caption: '开场争顶：加拿大国旗下，Point Grey 15 号与 Cariboo Hill 40 号高空拼抢跳球，13 号与 12 号在下方严阵以待。',
        exif: 'Cariboo Hill 中学体育馆 · 2025 年 11 月 25 日 · 低年级男子篮球',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-jr-boys-basketball-tryouts': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 2025 低年级男篮校队试训',
    headline: '2025 年 Point Grey 低年级男子篮球队校队试训',
    deck: '2025 年 Point Grey 中学体育馆六帧场边试训纪实：记录低年级男子篮球队分组对抗中的干拔跳投、持球突破、篮下封盖与全场转换节奏。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '2025 年 Point Grey 中学低年级男子篮球队校队试训现场。',
    topics: ['VSSAA', '篮球', 'Point Grey 中学'],
    body: [
      '2025 年 Point Grey 中学低年级男子篮球队在主场体育馆“Release the Hounds”标志墙下展开校队试训，球馆内充满高强度的分组对抗氛围。',
      '参训球员身着橙、绿对抗背心全力角逐阵容席位——六帧场边影像定格了记分牌下的迎防跳投、持球加速突破、篮筐上方的高空对抗，以及攻防转换中的专注身影。',
    ],
    galleryFrames: {
      'pg-2025-jr-bball-hounds': {
        caption: 'Point Grey 中学体育馆“Release the Hounds”灰狗壁画前，低年级男篮试训正式拉开帷幕。',
        exif: 'Point Grey 中学体育馆 · 2025 低年级男篮校队试训',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-jumpshot': {
        caption: '迎防起跳：橙衣参训球员在体育馆记分牌前顶着绿衣防守完成干拔跳投。',
        exif: 'Point Grey 中学体育馆 · 2025 低年级男篮校队试训',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-drive': {
        caption: '持球强突：橙色背心球员加速变向甩开绿衣防守队员向内线推进。',
        exif: 'Point Grey 中学体育馆 · 2025 低年级男篮校队试训',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-layup': {
        caption: '篮下高空对抗：绿衣进攻球员起跳抛投，橙衣防守球员高高跃起全力封盖。',
        exif: 'Point Grey 中学体育馆 · 2025 低年级男篮校队试训',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-rim': {
        caption: '篮下争抢：橙衣球员在灰狗记分牌下高高跃起冲击篮筐。',
        exif: 'Point Grey 中学体育馆 · 2025 低年级男篮校队试训',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-bball-transition': {
        caption: '迅速退防转换：球网后篮球落袋，绿衣后卫在 HOUNDS 底线护垫前全力加速回防。',
        exif: 'Point Grey 中学体育馆 · 2025 低年级男篮校队试训',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-magee-2026-sr-boys-volleyball-kitsilano': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 高年级男子排球',
    headline: '10 月 6 日 VSSAA 高年级男排：Magee（2A）主场激战三局 1–2 惜败 Kitsilano（3A）',
    deck: '2026 年 10 月 6 日周二 Magee 中学体育馆三帧场边纪实：2A 级别 Magee 高年级男子排球队主场迎战 3A 劲旅 Kitsilano，三局鏖战最终 1–2 惜败。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Daisy Chan / PGPA 视觉新闻社 · 温哥华 Magee 中学体育馆',
    photoCaption: '2026 年 10 月 6 日主场对阵 Kitsilano，Magee 5 号高高跃起完成大力跳发。',
    topics: ['VSSAA', '排球', 'Magee 中学'],
    body: [
      '2026 年 10 月 6 日周二，2A 级别 Magee 中学高年级男子排球队坐镇主场体育馆迎战 3A 对手 Kitsilano，双方在 VSSAA 常规赛中展开三局激烈交锋，最终 Magee 以 1–2 惜败对手。',
      '在墙上高悬的温哥华与卑诗省冠军锦旗注视下，狮子队在多拍对抗中展现顽强韧性——5 号凌空舒展的跳发球不断施压，10 号、1 号、12 号与身穿黑色自由人球衣的 4 号在每一分间隙紧紧搭肩鼓劲。',
      '三帧现场实拍记录了本场三局激战的精彩瞬间：5 号腾空发球的舒展姿态、红边木地板上全队围拢商讨战术的默契画面，以及 2 号、5 号、10 号与 11 号严阵以待的球场列阵。',
    ],
    galleryFrames: {
      'magee-2026-sr-boys-vb-kits-serve': {
        caption: '舒展凌空跳发：Magee 5 号在主场木地板上高高跃起，全力击打空中的 Molten 排球迎战 3A 对手 Kitsilano。',
        exif: 'Magee 中学体育馆 · 2026 年 10 月 6 日 · Kitsilano（3A）2–1 Magee（2A）',
        photographer: 'Daisy Chan',
      },
      'magee-2026-sr-boys-vb-kits-huddle': {
        caption: '回合间隙围拢鼓劲：Magee 10 号、1 号、12 号与黑色自由人 4 号在红边球场上搭肩聚拢交流战术。',
        exif: 'Magee 中学体育馆 · 2026 年 10 月 6 日 · Kitsilano（3A）2–1 Magee（2A）',
        photographer: 'Daisy Chan',
      },
      'magee-2026-sr-boys-vb-kits-lineup': {
        caption: '冠军锦旗下严阵以待：Magee 2 号、5 号、10 号与 11 号在温哥华及省赛冠军锦旗下专注注视球场动态。',
        exif: 'Magee 中学体育馆 · 2026 年 10 月 6 日 · Kitsilano（3A）2–1 Magee（2A）',
        photographer: 'Daisy Chan',
      },
    },
    footerByline: '摄影与报道：Daisy Chan',
  },

  'city-stanley-park-may-2025': {
    categoryLabel: '城市景观',
    seriesLabel: '斯坦利公园 · 2025 年 5 月',
    headline: '2025 年 5 月斯坦利公园黄昏：荷美邮轮驶过布拉德内湾与北岸群山',
    deck: '2025 年 5 月傍晚拍摄于温哥华斯坦利公园岸畔的两帧影像：定格荷美邮轮 Nieuw Amsterdam 号先是在北岸青山与双狮峰映衬下掠过红色货轮吊臂，数分钟后又在布拉德内湾金色夕阳中化作剪影驶向远海。',
    authorRole: '城市景观摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 温哥华斯坦利公园',
    photoCaption: '2025 年 5 月傍晚，夕阳余晖将荷美邮轮 Nieuw Amsterdam 号映成布拉德内湾上的金色剪影。',
    topics: ['斯坦利公园', '布拉德内湾', '温哥华黄昏'],
    body: [
      '2025 年 5 月一个晴朗的傍晚，沿着温哥华斯坦利公园海滨岸线远眺，布拉德内湾在短短五分钟内从清澈的港湾蓝切换为炽烈的琥珀金，送别缓缓驶离内港的远洋邮轮。',
      '长焦镜头先定格了荷美邮轮 Nieuw Amsterdam 号驶过红色吊臂散货船的壮阔画面——远方西温哥华半山民居层层叠叠，北岸苍翠山脊之上，标志性的双狮峰（The Lions）清晰伫立于暮色晴空。',
      '几分钟后，当邮轮行至第一海峡出口的逆光海域，低垂的落日将海面薄雾染成流动的金色，邮轮层层甲板、救生艇与双烟囱在水波微澜之上勾勒出凌厉而宁静的剪影。',
    ],
    pullQuote: {
      text: '五月傍晚的斯坦利公园海堤，只需五分钟，布拉德内湾便从北岸青山的清透层次转为熔金般的日落剪影。',
      attribution: 'Aaron Peng · 斯坦利公园 · 2025 年 5 月',
    },
    galleryFrames: {
      'stanley-park-may-2025-sunset': {
        caption: '驶入熔金暮色：2025 年 5 月傍晚，荷美邮轮 Nieuw Amsterdam 号在斯坦利公园外海逆光穿行于金黄海面与霞光之间。',
        exif: 'Sony α6700 · 温哥华斯坦利公园海滨 · 2025 年 5 月',
        photographer: 'Aaron Peng',
      },
      'stanley-park-may-2025-mountains': {
        caption: '山海港湾尺度：Nieuw Amsterdam 号缓缓掠过红色吊臂货轮，背景是西温哥华半山聚落与北岸双狮峰。',
        exif: 'Sony α6700 · 温哥华斯坦利公园海滨 · 2025 年 5 月',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-track-and-field-meet': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 2025 田径赛',
    headline: '2025 赛季 VSSAA 田径赛（Point Grey 中学主场）',
    deck: '2025 赛季春季在 Point Grey 中学蓝色跑道举行的 VSSAA 校际田径赛三帧场边纪实：定格灰狗队选手迎着 Kitsilano 对手凌空跨栏，以及在盛开樱花映衬下的中长跑冲刺瞬间。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学田径场',
    photoCaption: '2025 赛季 VSSAA 田径赛，Point Grey 跨栏选手在蓝色跑道上领先 Kitsilano 对手利落过栏。',
    topics: ['VSSAA', '田径', 'Point Grey 中学'],
    body: [
      '2025 赛季春季，VSSAA 温哥华中学田径分站赛在晴朗阳光下的 Point Grey 中学蓝色跑道展开角逐，多所中学的田径选手在跨栏与中长跑项目中同场竞技。',
      '主场作战的 Point Grey 选手身着宝蓝色比赛背心全力拼搏：跨栏赛场上，灰狗队队员在 Polanik 栏架上腾空领先 Kitsilano 对手；中长跑赛段中，980 号选手沿着围栏旁加油的人群与绽放的粉色樱花稳健迈步向前。',
    ],
    galleryFrames: {
      'pg-2025-vssaa-track-hurdles-lead': {
        caption: '领先过栏：Point Grey 跨栏选手脚穿荧光绿钉鞋凌空跃过 Polanik 栏架，身后两名 Kitsilano 选手紧追不舍。',
        exif: 'Point Grey 中学田径场 · 2025 赛季 VSSAA 田径赛',
        photographer: 'Aaron Peng',
      },
      'pg-2025-vssaa-track-hurdles-clear': {
        caption: '腾空瞬间：Point Grey 选手在晴朗的蓝色直道上舒展姿态跃过栏架。',
        exif: 'Point Grey 中学田径场 · 2025 赛季 VSSAA 田径赛',
        photographer: 'Aaron Peng',
      },
      'pg-2025-vssaa-track-distance-980': {
        caption: '樱花映衬下的步频：Point Grey 980 号选手佩戴墨镜沿蓝色跑道稳步疾驰，背景是围栏旁的观赛同学与盛开的春樱。',
        exif: 'Point Grey 中学田径场 · 2025 赛季 VSSAA 田径赛',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'campus-pg-2025-hounds-game': {
    categoryLabel: '校园生活',
    seriesLabel: '校园活动 · 2025 Hounds Game',
    headline: '2025 年 Point Grey 中学 Hounds Game 校园挑战赛三帧纪实',
    deck: '2025 年 Point Grey 中学 Hounds Game 校园主题挑战赛三帧近景纪实：定格身贴编号的参赛同学在组队淘汰赛中紧紧相拥、用细针小心翼翼抠取三角形椪糖，以及出局瞬间撕下号码贴的戏剧画面。',
    authorRole: '校园活动摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学',
    photoCaption: '2025 年 Point Grey 中学 Hounds Game 现场，身贴 049 号等编号的同学在组队回合中欢笑相拥。',
    topics: ['Point Grey 中学', '校园生活', 'Hounds Game'],
    body: [
      '2025 年，Point Grey 中学将体育馆化身充满紧张感与欢笑声的校园挑战赛场——身贴专属“Hounds Game”编号的参赛同学齐聚一堂，在椪糖挑战、组队淘汰与层层闯关中展开角逐。',
      '三帧近距离纪实影像定格了全场截然不同的情绪瞬间：铝盒盖上屏息凝神用细针雕刻三角形椪糖的细腻专注、049 号等三名同学在组队回合中紧紧抱作一团的开怀大笑，以及回合结束后号码牌被撕下宣告出局的定格瞬间。',
    ],
    galleryFrames: {
      'pg-2025-hounds-game-mingle': {
        caption: '组队回合瞬间：身背“Hounds Game”049 号的同学与伙伴在体育馆内紧紧相拥、喜笑颜开。',
        exif: 'Point Grey 体育馆 · 2025 Hounds Game',
        photographer: 'Aaron Peng',
      },
      'pg-2025-hounds-game-dalgona': {
        caption: '屏息抠糖挑战：参赛者手托银色铁盒盖，用细针沿着焦糖椪糖的三角形压痕小心翼翼地刻画。',
        exif: 'Point Grey 中学 · 2025 Hounds Game · 椪糖挑战',
        photographer: 'Aaron Peng',
      },
      'pg-2025-hounds-game-elim': {
        caption: '出局定格：回合落幕，工作人员伸手从灰色卫衣胸前撕下参赛者的编号贴纸。',
        exif: 'Point Grey 中学 · 2025 Hounds Game',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-jr-boys-volleyball-magee': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 低年级男子排球 · 3–1',
    headline: '10 月 22 日 VSSAA 低年级男排：Point Grey 主场 3–1 击败 Magee',
    deck: '2025 年 10 月 22 日周三 Point Grey 中学体育馆三帧场边纪实：灰狗队低年级男子排球队在 VSSAA 常规赛主场激战四局，以 3–1 力克同城对手 Magee。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '2025 年 10 月 22 日主场 3–1 击败 Magee 的比赛中，Point Grey 9 号在网前迎着对手 2 号与 5 号双人拦网巧妙出手。',
    topics: ['VSSAA', '排球', 'Point Grey 中学'],
    body: [
      '2025 年 10 月 22 日周三下午，Point Grey 中学低年级男子排球队坐镇主场体育馆迎来与同城邻校 Magee 的 VSSAA 常规赛较量，双方激战四局后，灰狗队以 3–1 顺利拿下主场胜利。',
      '在二层木质看台观众的注视下，Point Grey 队员在攻防两端展现沉稳执行力——9 号面对 Magee 2 号与 5 号的双人高墙拦网果断处理网口球，4 号则在主场记分牌下充分舒展手臂，持续通过发球与高点进攻向对手后排施压。',
      '局间休息时，身着藏青色球衣的 8 号、6 号、9 号、11 号、2 号等灰狗队员在体育馆走廊围拢商讨战术、互相鼓劲，最终将稳定状态延续至终场，收获这场 3–1 的主场佳绩。',
    ],
    galleryFrames: {
      'pg-2025-jr-boys-vb-magee-net': {
        caption: '网口交锋：Point Grey 9 号在二层看台观众注视下迎着 Magee 2 号与 5 号双人拦网击球过网。',
        exif: 'Point Grey 中学体育馆 · 2025 年 10 月 22 日 · Point Grey 3–1 Magee',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-boys-vb-magee-huddle': {
        caption: '走廊围拢布置：Point Grey 8 号、6 号、9 号、11 号与 2 号等队员在体育馆门外搭肩聚拢交流战术。',
        exif: 'Point Grey 中学体育馆 · 2025 年 10 月 22 日 · Point Grey 3–1 Magee',
        photographer: 'Aaron Peng',
      },
      'pg-2025-jr-boys-vb-magee-serve': {
        caption: '记分牌下充分舒展：Point Grey 4 号高点发球击打 Molten 排球，球网对面 Magee 11 号严阵以待。',
        exif: 'Point Grey 中学体育馆 · 2025 年 10 月 22 日 · Point Grey 3–1 Magee',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-badminton-churchill': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 羽毛球 · 4–3',
    headline: '4 月 25 日 VSSAA 羽毛球：Point Grey 主场 4–3 险胜 Winston Churchill',
    deck: '2025 年 4 月 25 日周五 Point Grey 中学体育馆三帧场边纪实：灰狗队羽毛球校队在 VSSAA 春季联赛主场激战中 4–3 险胜来访的 Winston Churchill。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '2025 年 4 月 25 日主场 4–3 险胜 Winston Churchill 的比赛中，Point Grey 双打球员在体育馆标语墙前高高跃起扣杀。',
    topics: ['VSSAA', '羽毛球', 'Point Grey 中学'],
    body: [
      '2025 年 4 月 25 日周五，Point Grey 中学羽毛球校队在主场体育馆迎来与 Sir Winston Churchill 中学的 VSSAA 春季联赛交锋，双方寸分必争，最终灰狗队以 4–3 的微弱优势险胜对手守住主场。',
      '三帧场边实拍定格了这场焦点对决的拼搏瞬间：双打球员在“Intensity、Commitment、Enthusiasm”墙面前凌空腾跃大力扣杀、搭档于网前严密策应；女队员在 HOUNDS 精神标语墙前抬头引拍准备高点回球；以及身穿白色队服的队友们手持球拍在场边全神贯注关注多拍回合的画面。',
    ],
    galleryFrames: {
      'pg-2025-badminton-churchill-smash': {
        caption: '凌空重扣：Point Grey 双打球员在“Intensity、Commitment、Enthusiasm”墙标前高高跃起扣杀黄色羽毛球，搭档在网前严阵以待。',
        exif: 'Point Grey 中学体育馆 · 2025 年 4 月 25 日 · Point Grey 4–3 Winston Churchill',
        photographer: 'Aaron Peng',
      },
      'pg-2025-badminton-churchill-hounds': {
        caption: '仰首引拍：Point Grey 队员在体育馆 HOUNDS 精神标语墙前举拍蓄力准备高点回球。',
        exif: 'Point Grey 中学体育馆 · 2025 年 4 月 25 日 · Point Grey 4–3 Winston Churchill',
        photographer: 'Aaron Peng',
      },
      'pg-2025-badminton-churchill-bench': {
        caption: '场边专注观战：身着白色队服的 Point Grey 羽毛球队员手持球拍立于场边，紧盯与 Churchill 的激烈回合。',
        exif: 'Point Grey 中学体育馆 · 2025 年 4 月 25 日 · Point Grey 4–3 Winston Churchill',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2025-killarney-championship-final': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA 总决赛 · 1–2',
    headline: '11 月 6 日 VSSAA 男足总决赛：Point Grey（2A）任意球破门，雨战 1–2 惜败 Killarney（3A）',
    deck: '2025 年 11 月 6 日周四温哥华 Jericho 球场三帧雨战纪实：2A 级别 Point Grey 高年级男足在 VSSAA 总决赛中直面 3A 劲旅 Killarney，凭借一记任意球破门紧咬比分，最终 1–2 遗憾惜败。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Aaron Peng / PGPA 视觉新闻社 · 温哥华 Jericho 球场',
    photoCaption: '2025 年 11 月 6 日 VSSAA 总决赛赛后，Point Grey 高年级男子足球队全体成员在暮色灯光下的 Jericho 球场并肩合影。',
    topics: ['VSSAA', '足球', 'Point Grey 中学'],
    body: [
      '2025 年 11 月 6 日周四，温哥华 Jericho 球场在十一月骤雨与斜阳交织的戏剧天气中迎来 VSSAA 高年级男子足球总决赛——2A 级别 Point Grey 中学越级挑战 3A 劲旅 Killarney Cougars，灰狗队在雨战中通过一记任意球攻破对手球门，最终以 1–2 遗憾惜败。',
      '面对高一级别的 3A 对手与倾盆太阳雨，Point Grey 全场寸土不让，在边线贴身拼抢中展现顽强斗志，并凭借定位球机会扳回一城。VSSAA 联赛归档页面记录为 0–2，而场边实地记录为 1–2（含 Point Grey 任意球破门），两项记录并列保留待进一步核对官方比赛记录表。',
      '三帧现场影像完整定格了这场总决赛的起伏瞬间：逆光太阳雨中与 Killarney 23 号在边线的激烈身体纠缠、雨幕下 Killarney 队员高举冠军奖杯沿边线致意，以及夜幕初降时 Point Grey 全队在 Jericho 球场明亮灯光下昂首并肩的动人合影。',
    ],
    galleryFrames: {
      'pg-2025-killarney-final-team': {
        caption: '灯光与暮色下的昂首合影：2025 赛季 Point Grey 高年级男子足球队在 1–2 惜败 Killarney 的 VSSAA 总决赛后于 Jericho 球场并肩留影。',
        exif: '温哥华 Jericho 球场 · 2025 年 11 月 6 日 · VSSAA 总决赛 · Point Grey 1–2 Killarney',
        photographer: 'Aaron Peng',
      },
      'pg-2025-killarney-final-duel': {
        caption: '骤雨斜阳中的边线肉搏：Point Grey 白蓝队服球员与 Killarney Cougars 23 号在漫天雨丝中寸土必争。',
        exif: '温哥华 Jericho 球场 · 2025 年 11 月 6 日 · VSSAA 总决赛 · Point Grey 1–2 Killarney',
        photographer: 'Aaron Peng',
      },
      'pg-2025-killarney-final-celebration': {
        caption: '雨中捧杯时刻：终场哨响后，3A 对手 Killarney Cougars 手捧 VSSAA 冠军奖杯沿 Jericho 边线走过，场边教练与观众撑伞注视。',
        exif: '温哥华 Jericho 球场 · 2025 年 11 月 6 日 · VSSAA 总决赛 · Point Grey 1–2 Killarney',
        photographer: 'Aaron Peng',
      },
    },
    footerByline: '摄影与报道：Aaron Peng',
  },

  'vssaa-pg-2026-track-league-meet-3': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 田径 · 联赛第 3 站',
    headline: '4 月 24 日 VSSAA 田径联赛第 3 站（Point Grey 中学主场）',
    deck: '摄影师 Tiger Zhao 于 2026 年 4 月 24 日在 Point Grey 中学蓝色跑道拍摄的三帧 VSSAA 田径联赛第 3 站影像——从接力冲刺加速、慢门速度残影，到暮色下手持接力棒的赛后相拥。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Tiger Zhao / PGPA 视觉新闻社 · Point Grey 中学田径场',
    photoCaption: '2026 年 4 月 24 日 VSSAA 田径联赛第 3 站赛后，两位身穿灰狗蓝色背心的 Point Grey 队员在暮色跑道上手持接力棒微笑相拥。',
    topics: ['VSSAA', '田径', 'Point Grey 中学'],
    body: [
      '2026 年 4 月 24 日，VSSAA 田径春季联赛第 3 站在温哥华 Point Grey 中学标志性的蓝色塑胶跑道展开，包括东道主 Point Grey、Lord Byng 与 David Thompson 在内的多所温哥华中学田径队齐聚凯里斯代尔赛场。',
      '摄影师 Tiger Zhao 使用 Sony A6700 搭配 Sigma 16–300mm 镜头在跑道边线跟拍，将凝结瞬间的动作特写与富有张力的慢门追拍融为一组三帧纪实：既有穿着亮黄色钉鞋的 Point Grey 女队员持棒俯身加速冲刺，也有红蓝两位跑者在铁丝网与斜阳阴影间化作疾驰残影的慢门画面，最终定格在暮色里两位灰狗队员手持接力棒相拥而笑的温暖瞬间。',
    ],
    galleryFrames: {
      'pg-2026-track-meet3-embrace': {
        caption: '赛后相拥：暮色柔和光线洒在蓝色跑道上，两位身穿 Point Grey 灰狗蓝色背心的队员仍握着银色接力棒，露出灿烂笑容紧紧拥抱。',
        exif: 'Sony A6700 · Sigma 16–300mm · Point Grey 中学田径场 · 2026 年 4 月 24 日',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-meet3-relay': {
        caption: '接力加速：身穿亮黄色钉鞋的 Point Grey 女队员紧握接力棒在蓝色直道全力提速，内场草坪上 Lord Byng 与 David Thompson 队员及裁判注视赛况。',
        exif: 'Sony A6700 · Sigma 16–300mm · Point Grey 中学田径场 · 2026 年 4 月 24 日',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-meet3-motion': {
        caption: '慢门速度实验：刻意放慢快门将身穿红色背心的对手与身穿蓝色背心、黄鞋的 Point Grey 跑者在铁丝网边拉出充满动能的疾驰残影。',
        exif: 'Sony A6700 · Sigma 16–300mm · Point Grey 中学田径场 · 2026 年 4 月 24 日',
        photographer: 'Tiger Zhao',
      },
    },
    footerByline: '摄影与报道：Tiger Zhao',
  },

  'vssaa-pg-2026-sr-boys-basketball-john-oliver': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 高年级男子篮球 · 49–77',
    headline: '1 月 26 日毕业年级主场夜：Point Grey 高年级男篮主场 49–77 迎战 John Oliver',
    deck: '2026 年 1 月 26 日周一 Point Grey 中学体育馆四帧竖幅场边影像，由 Tiger Zhao 拍摄：灰狗高年级男篮在 Senior Night 毕业年级主场夜迎战 John Oliver，虽以 49–77 告负，仍在全场拼抢中展现攻防韧性。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Tiger Zhao / PGPA 视觉新闻社 · Point Grey 中学体育馆',
    photoCaption: '2026 年 1 月 26 日 Senior Night 主场比赛中，Point Grey 24 号在 HOUNDS 墙垫前高高跃起，越过 John Oliver 24 号与 12 号防线完成空中分球。',
    topics: ['VSSAA', '篮球', 'Point Grey 中学'],
    body: [
      '2026 年 1 月 26 日周一，Point Grey 中学高年级男子篮球队在主场体育馆迎来 Senior Night 毕业年级主场夜，于 VSSAA 常规赛对阵来访的 John Oliver，最终以 49–77 结束这场主场之战。',
      '作为摄影师 Tiger Zhao 首次执镜篮球场边纪实，四帧竖幅实拍精准定格了灰狗队在主场全力以赴的进攻瞬间：24 号在 HOUNDS 蓝墙前腾空而起、越过对手 24 号与 12 号完成空中分球；82 号在客队替补席前扛住 John Oliver 9 号贴防强硬突破；21 号压低重心变向甩开防守；以及 0 号在技术台前护球观察全场节奏。',
    ],
    galleryFrames: {
      'pg-2026-sr-boys-bball-jo-24': {
        caption: '篮下腾空分球：Point Grey 24 号在 HOUNDS 墙垫前高高跃起，在 John Oliver 24 号与 12 号包夹中将球传向队友。',
        exif: 'Point Grey 中学体育馆 · 2026 年 1 月 26 日 · Senior Night · Point Grey 49–77 John Oliver',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-sr-boys-bball-jo-82': {
        caption: '强硬突破对抗：Point Grey 82 号护球加速绕过 John Oliver 9 号贴身防守，身后客队替补席紧盯战局。',
        exif: 'Point Grey 中学体育馆 · 2026 年 1 月 26 日 · Senior Night · Point Grey 49–77 John Oliver',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-sr-boys-bball-jo-21': {
        caption: '翼侧低重心变向：Point Grey 21 号在蓝色几何墙线前蹬地变向运球，迅速甩开 John Oliver 防守球员。',
        exif: 'Point Grey 中学体育馆 · 2026 年 1 月 26 日 · Senior Night · Point Grey 49–77 John Oliver',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-sr-boys-bball-jo-0': {
        caption: '外线梳理进攻：Point Grey 0 号在技术台前保持运球并观察场上跑位，与 John Oliver 15 号正面周旋。',
        exif: 'Point Grey 中学体育馆 · 2026 年 1 月 26 日 · Senior Night · Point Grey 49–77 John Oliver',
        photographer: 'Tiger Zhao',
      },
    },
    footerByline: '摄影与报道：Tiger Zhao',
  },

  'vssaa-pg-2026-track-city-championships': {
    categoryLabel: 'VSSAA 校际体育',
    seriesLabel: 'VSSAA · 田径 · 温哥华市锦标赛',
    headline: '刷新四项赛会纪录、团体总分亚军：Point Grey 闪耀 2026 VSSAA 田径市锦标赛',
    deck: '摄影师 Tiger Zhao 于本拿比斯旺加德体育场拍摄的六帧 2026 VSSAA 田径市锦标赛现场纪实：Point Grey 中学一举打破四项赛会纪录（含一项 VSSAA 历史第一成绩），夺得团体总分亚军、八年级女子组与低年级男子组总冠军以及高年级男女双季军。',
    authorRole: 'VSSAA 校园体育摄影 · PGPA 视觉新闻社',
    photoCredit: '摄影：Tiger Zhao / PGPA 视觉新闻社 · 本拿比斯旺加德体育场',
    photoCaption: '2026 年 VSSAA 田径市锦标赛落幕后，Point Grey 田径校队与教练团队在斯旺加德体育场阳光草坪上手捧奖杯合影留念。',
    topics: ['VSSAA', '田径', 'Point Grey 中学'],
    body: [
      '在本拿比斯旺加德体育场（Swangard Stadium）举行的 2026 年 VSSAA 温哥华中学田径市锦标赛上，Point Grey 中学田径队表现惊艳，全队共打破四项赛会纪录（并创下一项 VSSAA 历史第一成绩），最终斩获赛事团体总分亚军（第 2 名）。',
      '各年龄组全面开花成为灰狗队强势登台的关键：Point Grey 一举包揽八年级女子组（Grade 8 Girls）与低年级男子组（Junior Boys）两项组别总冠军，同时高年级女子组与高年级男子组双双收获组别季军（第 3 名），以昂扬状态剑指分区赛（Zones）。',
      '摄影师 Tiger Zhao 使用 Sony A6700 搭配 Sigma 16–300mm 镜头全程跟拍六帧赛场亮点：长焦穿透重重红白 Polanik 跨栏架定格起跑器前的蓄势瞬间、396 号与 Tupper 482 号在绿灰相间跑道并驾齐驱的短跑对决、371 号在本拿比横幅前充分引臂投掷粉色标枪、357 号与 171 号等队员赛后击掌相拥的喜悦，以及八年级女子组（369 号、399 号、412 号等）高举组别冠军奖杯与全队阳光草坪大合影。',
    ],
    galleryFrames: {
      'pg-2026-track-city-champs-team': {
        caption: '满载而归：Point Grey 田径全队与教练在本拿比斯旺加德体育场草坪手捧 2026 VSSAA 市锦标赛奖杯，在晴朗蓝天下合影庆祝团体总分亚军。',
        exif: 'Sony A6700 · Sigma 16–300mm · 本拿比斯旺加德体育场 · 2026 年 5 月 VSSAA 田径市锦标赛',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-city-champs-trophy': {
        caption: '八年级女子组总冠军：Point Grey 369 号、399 号、412 号及队友在本拿比市帐篷下与教练一同高举 VSSAA 田径八年级女子组团体总分冠军奖杯。',
        exif: 'Sony A6700 · Sigma 16–300mm · 本拿比斯旺加德体育场 · 2026 年 5 月 VSSAA 田径市锦标赛',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-city-champs-sprint': {
        caption: '直道并肩冲刺：Point Grey 396 号在斯旺加德体育场绿灰跑道上步幅强劲，领先身旁 Sir Charles Tupper 482 号全力加速。',
        exif: 'Sony A6700 · Sigma 16–300mm · 本拿比斯旺加德体育场 · 2026 年 5 月 VSSAA 田径市锦标赛',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-city-champs-javelin': {
        caption: '助跑引臂展姿：Point Grey 371 号在本拿比村博物馆标语背景前高举粉色标枪，充分舒展身体准备发力投掷。',
        exif: 'Sony A6700 · Sigma 16–300mm · 本拿比斯旺加德体育场 · 2026 年 5 月 VSSAA 田径市锦标赛',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-city-champs-hurdles': {
        caption: '栏架纵深透视：长焦镜头穿过一排排红白 Polanik 跨栏架，锁定起跑线前低伏蓄力的 Point Grey 跨栏选手。',
        exif: 'Sony A6700 · Sigma 16–300mm · 本拿比斯旺加德体育场 · 2026 年 5 月 VSSAA 田径市锦标赛',
        photographer: 'Tiger Zhao',
      },
      'pg-2026-track-city-champs-celebration': {
        caption: '赛后击掌相拥：Point Grey 357 号、171 号与队友在阳光明媚的斯旺加德跑道上击掌拥抱，分享市锦标赛的喜悦时刻。',
        exif: 'Sony A6700 · Sigma 16–300mm · 本拿比斯旺加德体育场 · 2026 年 5 月 VSSAA 田径市锦标赛',
        photographer: 'Tiger Zhao',
      },
    },
    footerByline: '摄影与报道：Tiger Zhao',
  },
};
