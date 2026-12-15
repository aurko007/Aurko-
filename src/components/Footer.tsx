import React from 'react';
import { Language, PageRoute } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { AurkoMark } from './AurkoMark';

interface FooterProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLang, onNavigate }) => {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B192C] text-[#FBF8F3] border-t border-[#C49A45]/25">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FBF8F3]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => go('home')}
              className="inline-flex items-center gap-3 cursor-pointer"
            >
              <AurkoMark className="w-7 h-7" variant="light" />
              <span className="font-serif text-3xl tracking-[0.14em] font-semibold">AURKO</span>
            </button>
            <p className="text-sm leading-relaxed text-[#FBF8F3]/75 max-w-sm">
              {t(UI_COPY.footer.tagline, lang)}
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs text-[#FBF8F3]/60">
                {t(UI_COPY.footer.languageLabel, lang)}:
              </span>
              <div className="inline-flex border border-[#FBF8F3]/20 p-0.5">
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    lang === 'en' ? 'bg-[#C49A45] text-[#0B192C]' : 'text-[#FBF8F3]/75 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('bn')}
                  className={`px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    lang === 'bn' ? 'bg-[#C49A45] text-[#0B192C]' : 'text-[#FBF8F3]/75 hover:text-white'
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-serif text-lg text-[#C49A45]">
              {t(UI_COPY.footer.navigation, lang)}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FBF8F3]/80">
              <li>
                <button
                  type="button"
                  onClick={() => go('destinations')}
                  className="hover:text-[#C49A45] transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.destinations, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('journal')}
                  className="hover:text-[#C49A45] transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.journal, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('stays-flights')}
                  className="hover:text-[#C49A45] transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.staysFlights, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('hosted-trips')}
                  className="hover:text-[#C49A45] transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.hostedTrips, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="hover:text-[#C49A45] transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.about, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="hover:text-[#C49A45] transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.enquireCta, lang)}
                </button>
              </li>
            </ul>
          </div>

          {/* Regional Desks */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-serif text-lg text-[#C49A45]">
              {t(UI_COPY.footer.regions, lang)}
            </h2>
            <div className="space-y-3 text-sm text-[#FBF8F3]/80">
              <div>
                <p className="font-medium text-[#FBF8F3]">
                  {lang === 'en' ? 'Kolkata Atelier' : 'কলকাতা স্টুডিও'}
                </p>
                <p className="text-xs text-[#FBF8F3]/60">
                  {lang === 'en'
                    ? 'Hindustan Park · By Appointment'
                    : 'হিন্দুস্তান পার্ক · পূর্বানুমতি সাপেক্ষে'}
                </p>
              </div>
              <div>
                <p className="font-medium text-[#FBF8F3]">
                  {lang === 'en' ? 'Dhaka Desk' : 'ঢাকা ডেস্ক'}
                </p>
                <p className="text-xs text-[#FBF8F3]/60">
                  {lang === 'en'
                    ? 'Banani · River & Sanctuary Planning'
                    : 'বনানী · নদী ও অভয়ারণ্য ভ্রমণ পরিকল্পনা'}
                </p>
              </div>
              <div>
                <p className="font-medium text-[#FBF8F3]">
                  {lang === 'en' ? 'International Corridors' : 'আন্তর্জাতিক যোগাযোগ'}
                </p>
                <p className="text-xs text-[#FBF8F3]/60">concierge@aurkotravel.example</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FBF8F3]/55">
          <p>{t(UI_COPY.footer.copyright, lang)}</p>
          <p>{t(UI_COPY.footer.disclaimer, lang)}</p>
        </div>
      </div>
    </footer>
  );
};
