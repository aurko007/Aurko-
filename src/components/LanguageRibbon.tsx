import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types/travel';

interface LanguageRibbonProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  contextText: string;
  tone?: 'dark' | 'light';
}

export const LanguageRibbon: React.FC<LanguageRibbonProps> = ({
  lang,
  onToggleLang,
  contextText,
  tone = 'light',
}) => {
  const isDark = tone === 'dark';

  return (
    <div
      className={`border-b ${
        isDark
          ? 'bg-[#0B192C] text-[#FBF8F3]/80 border-[#FBF8F3]/12'
          : 'bg-[#F4EFE5] text-[#0B192C]/75 border-[#0B192C]/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-2.5 flex items-center justify-between gap-4 text-xs">
        <span className="truncate tracking-wide">{contextText}</span>

        <div
          role="group"
          aria-label="Language selection"
          className="inline-flex items-center gap-2 shrink-0"
        >
          <Globe className="w-3.5 h-3.5 text-[#C49A45]" aria-hidden="true" />
          <div className="inline-flex items-center border border-current/15 p-0.5">
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                lang === 'en'
                  ? isDark
                    ? 'bg-[#C49A45] text-[#0B192C]'
                    : 'bg-[#0B192C] text-[#FBF8F3]'
                  : 'hover:opacity-100 opacity-75'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                lang === 'bn'
                  ? isDark
                    ? 'bg-[#C49A45] text-[#0B192C]'
                    : 'bg-[#0B192C] text-[#FBF8F3]'
                  : 'hover:opacity-100 opacity-75'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
