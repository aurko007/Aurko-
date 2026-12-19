import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JournalArticle, Language } from '../types/travel';
import { JOURNAL_ARTICLES } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { SafeMedia } from '../components/SafeMedia';
import { AurkoColorRule } from '../components/AurkoMotifs';
import { EditorialReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface JournalPageProps {
  lang: Language;
  onSelectArticle: (article: JournalArticle) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  lang,
  onSelectArticle,
}) => {
  const lead = JOURNAL_ARTICLES[0];
  const rest = JOURNAL_ARTICLES.slice(1);

  return (
    <div className="bg-[#FFF8E9] text-[#111111] min-h-screen">
      {/* Masthead */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-[#F5ECD7] border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <EditorialReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-14" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#08658E]">
                {t(UI_COPY.journalPage.kicker, lang)}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#111111] leading-[1.1]">
              {t(UI_COPY.journalPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
              {t(UI_COPY.journalPage.subtitle, lang)}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Lead essay */}
      <section className="py-14 lg:py-20 border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onSelectArticle(lead)}
                aria-label={t(lead.title, lang)}
                className="block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
              >
                <SafeMedia
                  src={lead.image}
                  alt={t(lead.title, lang)}
                  plateVariant={lead.plateVariant}
                  aspectClass="aspect-[16/10]"
                />
              </button>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#C20A11]">
                <span>{t(UI_COPY.journalPage.leadBadge, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#111111]/70 font-medium">{t(lead.location, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#111111]/70 font-medium">{t(lead.readTime, lang)}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] leading-[1.15]">
                <button
                  type="button"
                  onClick={() => onSelectArticle(lead)}
                  className="text-left group-hover:text-[#C20A11] transition-colors cursor-pointer"
                >
                  {t(lead.title, lang)}
                </button>
              </h2>

              <p className="text-base text-[#111111]/80 leading-relaxed">
                {t(lead.excerpt, lang)}
              </p>

              <p className="text-xs text-[#111111]/62 pt-1">
                {t(UI_COPY.journalPage.byPrefix, lang)}
                {t(lead.author, lang)} · {t(lead.publishedDate, lang)}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectArticle(lead)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>{t(UI_COPY.journalPage.readEssay, lang)}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Remaining essays */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
            {t(UI_COPY.journalPage.archiveTitle, lang)}
          </h2>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {rest.map((article) => (
              <StaggerItem key={article.id}>
                <article className="group h-full flex flex-col border-b border-[#111111]/14 pb-7">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    aria-label={t(article.title, lang)}
                    className="block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
                  >
                    <SafeMedia
                      src={article.image}
                      alt={t(article.title, lang)}
                      plateVariant={article.plateVariant}
                      aspectClass="aspect-[4/3]"
                    />
                  </button>

                  <div className="pt-5 flex-1 flex flex-col space-y-3">
                    <div className="text-xs font-medium text-[#111111]/66">
                      <span className="text-[#08658E] font-semibold">
                        {t(article.kicker, lang)}
                      </span>{' '}
                      · {t(article.readTime, lang)}
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#111111] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="text-left group-hover:text-[#C20A11] transition-colors cursor-pointer"
                      >
                        {t(article.title, lang)}
                      </button>
                    </h3>

                    <p className="text-sm text-[#111111]/78 leading-relaxed">
                      {t(article.excerpt, lang)}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between text-xs text-[#111111]/62">
                      <span>{t(article.publishedDate, lang)}</span>
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#C20A11] transition-colors cursor-pointer"
                      >
                        <span>{t(UI_COPY.journalPage.readShort, lang)}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
};
