import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { getAuthorHref, getLocalizedPath, type AuthorProfile } from '../utils/router';

interface AboutPageProps {
  authors: AuthorProfile[];
  articleCount: number;
  posterCount: number;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  authors,
  articleCount,
  posterCount,
  onNavigate,
}) => {
  const { locale } = useLocale();
  const isZh = locale === 'zh';
  const selectedCoverageHref = getLocalizedPath('/selected-coverage', locale);
  const contactHref = getLocalizedPath('/contact', locale);

  return (
    <article className="py-10 sm:py-14 max-w-[920px]">
      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? '出版机构 · 编辑准则' : 'Point Grey Photography Association · Editorial Desk'}
        </p>
        <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? '关于 PGPA 视觉新闻社' : 'About PGPA Visual Newsroom'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)] max-w-2xl">
          {isZh
            ? 'PGPA 视觉新闻社是由青年摄影师与撰稿人运营的视觉新闻出版平台，记录大温哥华地区的体育赛事、校园生活与社区影像。'
            : 'PGPA Visual Newsroom is a youth-led publication covering sports, schools and community life across Metro Vancouver.'}
        </p>
      </header>

      <div className="space-y-12 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
        {/* PGPA Identity & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[var(--rule-subtle)] pb-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? 'Point Grey Photography Association (PGPA)' : 'Point Grey Photography Association'}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p>
              {isZh
                ? 'Point Grey Photography Association（PGPA）是一个源自温哥华 Point Grey 社区的青年摄影组织，汇集学生摄影师、撰稿人与平面设计师，长期关注校园体育与活动，并将镜头延伸至大温哥华各地的职业赛场、高校联赛与城市风光。'
                : 'Point Grey Photography Association (PGPA) is a youth-led photography collective rooted in Vancouver’s Point Grey community. Its student photographers, reporters and designers document school athletics and campus events alongside wider Metro Vancouver sports, supporter culture and urban life.'}
            </p>
            <p>
              {isZh
                ? 'PGPA 视觉新闻社作为协会的独立数字发布平台运作，承担稿件编审、摄影署名、事实核对与更正责任。本站刊登的照片、赛报与 STORMFRAME 海报均注明具名创作者，各篇报道与代表作目录均如实标明现场拍摄地点、赛外街拍界定或转播整理来源。'
                : 'PGPA Visual Newsroom serves as the association’s independent digital newsroom, responsible for editing, photography credits, fact-checking and corrections. Every photograph, match report and STORMFRAME poster edition credits its contributors directly, with on-site venue scope, outside-stadium street photography or broadcast recap sources clearly distinguished on each dispatch.'}
            </p>
          </div>
        </section>

        {/* Masthead & Contributors */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[var(--rule-subtle)] pb-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '创作者与署名名录' : 'Published Contributors'}
            </h2>
            <p className="mt-2 text-[13px] text-[var(--text-muted)]" data-testid="about-counts-summary">
              {isZh
                ? `本站当前共收录 ${articleCount} 篇报道与 ${posterCount} 幅 STORMFRAME 海报，以下为全部真实署名创作者，点击姓名可浏览个人完整作品档案。`
                : `Every photographer, reporter and designer credited across our ${articleCount} published dispatches and ${posterCount} STORMFRAME poster editions.`}
            </p>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y divide-[var(--rule-subtle)] border-t border-b border-[var(--rule-subtle)]">
              {authors.map((author) => {
                const href = getAuthorHref(author.name, locale);
                const countsText = isZh
                  ? [
                      author.articleCount > 0 ? `${author.articleCount} 篇报道` : null,
                      author.posterCount > 0 ? `${author.posterCount} 幅海报` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')
                  : [
                      author.articleCount > 0
                        ? `${author.articleCount} ${author.articleCount === 1 ? 'dispatch' : 'dispatches'}`
                        : null,
                      author.posterCount > 0
                        ? `${author.posterCount} ${author.posterCount === 1 ? 'poster' : 'posters'}`
                        : null,
                    ]
                      .filter(Boolean)
                      .join(' · ');

                return (
                  <li key={author.slug}>
                    <a
                      href={href}
                      onClick={(e) => onNavigate(href, e)}
                      className="group flex items-center justify-between py-3.5 hover:bg-[var(--bg-surface)] px-2 -mx-2 transition-colors"
                    >
                      <div>
                        <span className="font-serif text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                          {author.name}
                        </span>
                        <span className="block font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
                          {countsText}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-all" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Coverage Scope & Transparency */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[var(--rule-subtle)] pb-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '报道范围与拍摄界定' : 'Coverage Scope'}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p>
              {isZh
                ? '体育板块记录大温哥华职业赛事（BC Lions、Vancouver FC、Vancouver Canadians、Vancouver Rise FC）、赛前场外球迷文化（Vancouver Whitecaps FC 街头游行）以及 UBC Thunderbirds Canada West 高校比赛；部分客场战报会在报道范围中明确注明基于官方转播与赛报整理。校园板块聚焦温哥华中学体育（VSSAA）与校园生活；城市景观收录城市、航拍与自然风光作品。'
                : 'Sports coverage documents Metro Vancouver professional fixtures (BC Lions, Vancouver FC, Vancouver Canadians, Vancouver Rise FC), pre-match street supporter culture outside stadium gates (Vancouver Whitecaps FC marches), and UBC Thunderbirds Canada West games; away-game recaps compiled from official broadcasts are explicitly labeled in the coverage scope. Campus covers VSSAA high school athletics and school life, while Cityscapes presents urban, aerial and landscape photography.'}
            </p>
            <p>
              {isZh
                ? '场内赛日摄影、场外街头球迷游行纪实、转播战报整理与双重曝光视觉创作在每篇稿件与代表作精选页中均明确区分标注，便于读者和球队媒体部门准确核实每组影像的拍摄范围。'
                : 'On-site matchday photography is separated clearly from pre-match street supporter culture, broadcast-sourced game recaps and creative double-exposure work, both inside individual dispatches and on our Selected Coverage page.'}
            </p>
            <div className="pt-2">
              <a
                href={selectedCoverageHref}
                onClick={(e) => onNavigate(selectedCoverageHref, e)}
                className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[var(--accent-text)] hover:underline underline-offset-4"
              >
                <span>{isZh ? '浏览精选体育与现场报道（Selected Coverage）' : 'Browse Selected Coverage'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Standards, Corrections, Photo Use & Privacy */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '编辑准则、更正与隐私' : 'Standards, Corrections & Privacy'}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-5">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] font-semibold mb-1.5">
                {isZh ? '事实核查与更正政策' : 'Corrections Policy'}
              </h3>
              <p>
                {isZh
                  ? '比分、进球者、比赛日期与阵容信息均以联盟及球队官方记录为核对依据。若已发布稿件存在事实偏差，编辑部将同步更新中英文版本，并在文内保留注明日期的更正说明与官方赛报链接。待进一步核对赛程或记录的条目也会如实标明核实状态。'
                  : 'Scores, goalscorers, match dates and roster notes are verified against official league and club records. When a published dispatch contains a factual error, both English and Chinese versions are updated with a dated correction note and reference link.'}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] font-semibold mb-1.5">
                {isZh ? '图片署名与授权使用' : 'Photo Use & Licensing'}
              </h3>
              <p>
                {isZh
                  ? '本站原创照片的著作权归署名摄影师所有，并经创作者授权由 PGPA 视觉新闻社署名发布；STORMFRAME 海报版面同时保留摄影师与设计师署名。球队、球员、学校社团或媒体如需转载或申请授权，请通过联系页面说明用途。'
                  : 'Original photographs remain the copyright of their credited photographers and are published with permission by PGPA Visual Newsroom; STORMFRAME poster editions credit both photography and layout design. Clubs, student-athletes, schools and media outlets seeking permission or archival copies can contact the desk.'}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] font-semibold mb-1.5">
                {isZh ? '校园照片反馈、下架范围与隐私' : 'Campus Photography, Takedown Scope & Privacy'}
              </h3>
              <p>
                {isZh
                  ? '本站不投放广告或第三方分析追踪脚本；收藏列表、语言偏好与深浅主题设置仅保存在您当前设备的浏览器本地存储（localStorage）中，页面排版字体由 Google Fonts 加载。学生、家长或教职工如申请修改或下架校园照片，仅需提供报道链接、帧号及简要原因，无需提供学生证号等敏感信息。经核实确认下架的影像，我们将从主图、响应式缩略图、分享预览图、直接文件链接及托管缓存中同步清理。'
                  : 'We do not run advertising or third-party analytics trackers; saved articles, language preference and theme mode stay locally in your browser (localStorage), and web typography loads from Google Fonts. Students, families or staff requesting edits or removal of a campus photograph only need to share the article URL, frame number and a brief reason—never student IDs or sensitive personal data. Approved removals cover the primary image, responsive thumbnails, social preview image, direct file URL and CDN cache.'}
              </p>
            </div>
            <div className="pt-2">
              <a
                href={contactHref}
                onClick={(e) => onNavigate(contactHref, e)}
                className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[var(--accent-text)] hover:underline underline-offset-4"
              >
                <span>{isZh ? '前往联系与更正页面' : 'Go to Contact & Corrections'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
