import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { JournalArticle, Language } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { EDITORIAL_EASE, MaskReveal } from './MotionPrimitives';
import { SafeMedia } from './SafeMedia';
import { AurkoColorRule } from './AurkoMotifs';

interface ArticleReaderModalProps {
  article: JournalArticle | null;
  lang: Language;
  onClose: () => void;
  onEnquireTopic: (title: string) => void;
}

interface ArticleReaderContentProps {
  article: JournalArticle;
  lang: Language;
  onClose: () => void;
  onEnquireTopic: (title: string) => void;
}

const ArticleReaderContent: React.FC<ArticleReaderContentProps> = ({
  article,
  lang,
  onClose,
  onEnquireTopic,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ container: scrollContainerRef });

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      ref={scrollContainerRef}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: prefersReduced ? 0 : 0.3, ease: EDITORIAL_EASE }}
      className="fixed inset-0 z-50 bg-[#FFF8E9] text-[#111111] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
    >
      <div className="sticky top-0 z-20 bg-[#FFF8E9]/96 backdrop-blur-md border-b border-[#111111]/12">
        <AurkoColorRule className="h-1 w-full" />
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111111] hover:text-[#C20A11] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{t(UI_COPY.journalPage.closeReader, lang)}</span>
          </button>

          <span className="font-serif text-base sm:text-lg tracking-[0.14em] font-semibold text-[#111111]">
            AURKO
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.journalPage.closeReaderAria, lang)}
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F5ECD7] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#F20D16]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="h-[2.5px] w-full bg-[#111111]/8 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{
              scaleX: prefersReduced ? 1 : scrollYProgress,
              transformOrigin: '0% 50%',
            }}
            className="h-full w-full bg-gradient-to-r from-[#F20D16] via-[#FFB52E] via-[#2DB84D] to-[#1199D5]"
          />
        </div>
      </div>

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 md:py-16">
        <header className="max-w-3xl mx-auto text-center space-y-5 pb-10 border-b border-[#111111]/12">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#111111]/72 font-medium">
            <span className="text-[#C20A11] font-semibold">{t(article.kicker, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.publishedDate, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.readTime, lang)}</span>
          </div>

          <h1
            id="article-reader-title"
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#111111] leading-[1.1]"
          >
            {t(article.title, lang)}
          </h1>

          <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
            {t(article.excerpt, lang)}
          </p>

          <p className="text-xs font-semibold text-[#08658E] pt-1">
            {t(UI_COPY.journalPage.byPrefix, lang)}
            {t(article.author, lang)} · {t(article.location, lang)}
          </p>
        </header>

        <MaskReveal className="my-10 md:my-12">
          <SafeMedia
            src={article.image}
            alt={t(article.title, lang)}
            plateVariant={article.plateVariant}
            aspectClass="aspect-[16/9]"
          />
        </MaskReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-6 max-w-prose">
            <blockquote className="py-6 border-y border-[#111111]/15 font-serif italic text-2xl sm:text-3xl text-[#111111] leading-snug">
              “{t(article.pullQuote, lang)}”
            </blockquote>

            <div className="space-y-6 text-base sm:text-[17px] leading-[1.85] text-[#111111]/88">
              {article.body[lang].map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 && lang === 'en'
                      ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#F20D16]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 bg-[#F5ECD7] border border-[#111111]/12 space-y-3">
              <AurkoColorRule className="h-1 w-14" />
              <p className="text-xs font-semibold text-[#08658E]">
                {t(UI_COPY.journalPage.marginNoteLabel, lang)}
              </p>
              <p className="text-sm text-[#111111]/84 leading-relaxed">
                {t(article.marginNote, lang)}
              </p>
            </div>

            <div className="p-6 bg-[#111111] text-[#FFF8E9] space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#FFB52E]">
                {t(UI_COPY.journalPage.asideHeading, lang)}
              </h2>
              <p className="text-xs sm:text-sm text-[#FFF8E9]/82 leading-relaxed">
                {t(UI_COPY.journalPage.asideBody, lang)}
              </p>
              <button
                type="button"
                onClick={() => onEnquireTopic(t(article.title, lang))}
                className="group/btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FFB52E] text-[#111111] text-xs font-semibold hover:bg-[#FFC658] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF8E9] focus-visible:outline-offset-2"
              >
                <span>{t(UI_COPY.nav.enquireCta, lang)}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </aside>
        </div>
      </article>
    </motion.div>
  );
};

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  lang,
  onClose,
  onEnquireTopic,
}) => (
  <AnimatePresence>
    {article && (
      <ArticleReaderContent
        key={article.id}
        article={article}
        lang={lang}
        onClose={onClose}
        onEnquireTopic={onEnquireTopic}
      />
    )}
  </AnimatePresence>
);
