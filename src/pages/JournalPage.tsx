import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JournalArticle, Language } from '../types/travel';
import { JOURNAL_ARTICLES } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { EditorialReveal, MaskReveal } from '../components/MotionPrimitives';
import { SafeMedia } from '../components/SafeMedia';

interface JournalPageProps {
  lang: Language;
  onSelectArticle: (article: JournalArticle) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({ lang, onSelectArticle }) => {
  const [leadArticle, ...archiveArticles] = JOURNAL_ARTICLES;

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-24 space-y-20">
      <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#0B192C]/12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
            {lang === 'en' ? 'AURKO Editorial Monograph' : 'অর্ক সাময়িকী'}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#0B192C] leading-[1.04]">
            {t(UI_COPY.journalPage.title, lang)}
          </h1>
        </div>
        <p className="lg:col-span-5 text-base sm:text-lg text-[#0B192C]/75 leading-relaxed">
          {t(UI_COPY.journalPage.subtitle, lang)}
        </p>
      </EditorialReveal>

      {/* Tier 1: Lead Editorial Feature with Overlapping Sand Panel */}
      <article
        onClick={() => onSelectArticle(leadArticle)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectArticle(leadArticle);
          }
        }}
        tabIndex={0}
        role="button"
        className="group grid grid-cols-1 lg:grid-cols-12 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C49A45]"
      >
        <MaskReveal className="lg:col-span-8">
          <SafeMedia
            src={leadArticle.image}
            alt={t(leadArticle.title, lang)}
            plateVariant={leadArticle.plateVariant}
            aspectClass="aspect-[16/10]"
          />
        </MaskReveal>

        <div className="lg:col-span-5 lg:-ml-16 relative z-10 bg-[#F4EFE5] p-8 sm:p-11 mt-6 lg:mt-0 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B7528] font-medium">
            <span>{t(UI_COPY.journalPage.leadBadge, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(leadArticle.kicker, lang)}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] group-hover:text-[#9B7528] transition-colors leading-tight">
            {t(leadArticle.title, lang)}
          </h2>

          <p className="text-sm sm:text-base text-[#0B192C]/75 leading-relaxed">
            {t(leadArticle.excerpt, lang)}
          </p>

          <p className="text-xs text-[#0B192C]/60 pt-2 border-t border-[#0B192C]/10">
            {t(leadArticle.author, lang)} <span aria-hidden="true">·</span>{' '}
            {t(leadArticle.publishedDate, lang)} <span aria-hidden="true">·</span>{' '}
            {t(leadArticle.readTime, lang)}
          </p>

          <div className="pt-1">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#0B192C] group-hover:text-[#9B7528] transition-colors">
              <span>{t(UI_COPY.journalPage.readEssay, lang)}</span>
              <ArrowRight className="w-4 h-4 text-[#C49A45] transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </article>

      {/* Tier 2: Varied Aspect-Ratio Archive Spread */}
      <section className="space-y-12 pt-6">
        <div className="border-b border-[#0B192C]/12 pb-4">
          <h2 className="font-serif text-3xl font-medium text-[#0B192C]">
            {t(UI_COPY.journalPage.archiveTitle, lang)}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {archiveArticles.map((article, idx) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectArticle(article);
                }
              }}
              tabIndex={0}
              role="button"
              className={`group cursor-pointer space-y-4 focus-visible:outline-2 focus-visible:outline-[#C49A45] ${
                idx === 2 ? 'md:col-span-4' : 'md:col-span-4'
              } ${idx === 1 ? 'md:mt-10' : ''}`}
            >
              <SafeMedia
                src={article.image}
                alt={t(article.title, lang)}
                plateVariant={article.plateVariant}
                aspectClass={idx === 2 ? 'aspect-[3/4]' : 'aspect-[4/3]'}
              />
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B7528]">
                  <span>{t(article.kicker, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(article.readTime, lang)}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] group-hover:text-[#9B7528] transition-colors leading-snug">
                  {t(article.title, lang)}
                </h3>
                <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                  {t(article.excerpt, lang)}
                </p>
                <div className="pt-2 border-t border-[#0B192C]/10 flex items-center justify-between text-xs text-[#0B192C]/60">
                  <span>{t(article.author, lang)}</span>
                  <span className="inline-flex items-center gap-1 text-[#0B192C] font-medium group-hover:text-[#9B7528]">
                    <span>{lang === 'en' ? 'Read Essay' : 'পড়ুন'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
