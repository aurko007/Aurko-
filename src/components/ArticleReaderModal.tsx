import React, { useEffect } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { JournalArticle, Language } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { SafeMedia } from './SafeMedia';

interface ArticleReaderModalProps {
  article: JournalArticle | null;
  lang: Language;
  onClose: () => void;
  onEnquireTopic: (topic: string) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  lang,
  onClose,
  onEnquireTopic,
}) => {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const paragraphs = article.body[lang];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FBF8F3] text-[#111C2D]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
    >
      {/* Top sticky reading bar */}
      <div className="sticky top-0 z-20 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#0B192C]/10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] hover:text-[#9B7528] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(UI_COPY.journalPage.closeReader, lang)}</span>
          </button>

          <span className="font-serif text-lg tracking-[0.14em] font-semibold text-[#0B192C]">
            AURKO
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#0B192C]/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 md:py-16">
        <header className="max-w-3xl mx-auto text-center space-y-5 pb-10 border-b border-[#0B192C]/12">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#0B192C]/60">
            <span>{t(article.kicker, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.publishedDate, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.readTime, lang)}</span>
          </div>

          <h1
            id="article-reader-title"
            className="font-serif text-3xl sm:text-5xl font-semibold text-[#0B192C] leading-[1.12]"
          >
            {t(article.title, lang)}
          </h1>

          <p className="text-base sm:text-lg text-[#0B192C]/75 leading-relaxed">
            {t(article.excerpt, lang)}
          </p>

          <p className="text-xs text-[#0B192C]/60 pt-2">
            {lang === 'en' ? 'Written by' : 'কলমে'} {t(article.author, lang)}{' '}
            <span aria-hidden="true">·</span> {t(article.location, lang)}
          </p>
        </header>

        <figure className="max-w-4xl mx-auto my-10">
          <SafeMedia
            src={article.image}
            alt={t(article.title, lang)}
            plateVariant={article.plateVariant}
            aspectClass="aspect-[16/9]"
          />
          <figcaption className="mt-3 text-xs font-serif italic text-[#0B192C]/60">
            {t(article.location, lang)} — {t(article.kicker, lang)}
          </figcaption>
        </figure>

        {/* Asymmetric Reading Canvas: 70% prose / 30% margin note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto pt-4">
          <div className="lg:col-span-8 space-y-6 max-w-prose">
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`text-base sm:text-[17px] leading-[1.82] text-[#111C2D]/90 ${
                  idx === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#0B192C]'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}

            <blockquote className="my-10 py-6 border-y border-[#C49A45]/40 font-serif italic text-xl sm:text-2xl text-[#0B192C] leading-snug">
              “{t(article.pullQuote, lang)}”
            </blockquote>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-[#F4EFE5] border border-[#0B192C]/10 space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-[#9B7528]">
                {lang === 'en' ? 'Field Margin Note' : 'মাঠপর্যায়ের টীকা'}
              </p>
              <p className="text-sm leading-relaxed text-[#0B192C]/80">
                {t(article.marginNote, lang)}
              </p>
            </div>

            <div className="p-6 border border-[#0B192C]/12 space-y-4">
              <p className="font-serif text-xl text-[#0B192C]">
                {lang === 'en'
                  ? 'Inspired by this landscape?'
                  : 'এই ভ্রমণপথ আপনাকে আকর্ষণ করেছে?'}
              </p>
              <p className="text-sm text-[#0B192C]/70 leading-relaxed">
                {lang === 'en'
                  ? 'Ask our curators how to weave this region into an unhurried private route.'
                  : 'কীভাবে এই অঞ্চলকে আপনার নিজস্ব ভ্রমণসূচিতে যুক্ত করা যায়, তা জানতে আমাদের কিউরেটরদের লিখুন।'}
              </p>
              <button
                type="button"
                onClick={() => onEnquireTopic(t(article.title, lang))}
                className="w-full py-2.5 px-4 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
              >
                {t(UI_COPY.nav.enquireCta, lang)}
              </button>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
};
