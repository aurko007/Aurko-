import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types/travel';
import { UI_COPY, t } from '../data/translations';

interface LanguageRibbonProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  contextText: string;
}

export const LanguageRibbon: React.FC<LanguageRibbonProps> = ({
  lang,
  onToggleLang,
  contextText,
}) => {
  return (
    <div className="bg-[#F5ECD7] text-[#111111]/85 border-b border-[#111111]/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-2.5 flex items-center justify-between gap-4 text-xs">
        <span className="truncate font-medium">{contextText}</span>

        <div
          role="group"
          aria-label={t(UI_COPY.common.langSwitchLabel, lang)}
          className="inline-flex items-center gap-2 shrink-0"
        >
          <Globe className="w-3.5 h-3.5 text-[#08658E]" aria-hidden="true" />
          <div className="inline-flex items-center border border-[#111111]/18 p-0.5 bg-[#FFF8E9]">
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2 ${
                lang === 'en' ? 'bg-[#111111] text-[#FFF8E9]' : 'text-[#111111]/75 hover:text-[#111111]'
              }`}
            >
              {t(UI_COPY.common.enLabel, lang)}
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2 ${
                lang === 'bn' ? 'bg-[#111111] text-[#FFF8E9]' : 'text-[#111111]/75 hover:text-[#111111]'
              }`}
            >
              {t(UI_COPY.common.bnLabel, lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
