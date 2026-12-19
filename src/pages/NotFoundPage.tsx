import React from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { Language, PageRoute } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { AurkoColorRule } from '../components/AurkoMotifs';

interface NotFoundPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ lang, onNavigate }) => {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="min-h-[68vh] bg-[#FFF8E9] text-[#111111] flex items-center py-24">
      <div className="max-w-2xl mx-auto px-5 sm:px-10 text-center space-y-6">
        <div className="flex flex-col items-center gap-3">
          <AurkoColorRule className="h-1 w-20" />
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
            {t(UI_COPY.notFoundPage.kicker, lang)}
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111111] leading-[1.12]">
          {t(UI_COPY.notFoundPage.title, lang)}
        </h1>

        <p className="text-base text-[#111111]/78 leading-relaxed max-w-lg mx-auto">
          {t(UI_COPY.notFoundPage.body, lang)}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go('home')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.notFoundPage.homeCta, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => go('destinations')}
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#111111]/25 text-[#111111] text-sm font-semibold hover:border-[#111111] transition-colors cursor-pointer"
          >
            <span>{t(UI_COPY.notFoundPage.destCta, lang)}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
