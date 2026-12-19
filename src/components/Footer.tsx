import React from 'react';
import { Mail } from 'lucide-react';
import { Language, PageRoute } from '../types/travel';
import { CONTACT_EMAIL, CONTACT_MAILTO, UI_COPY, t } from '../data/translations';
import { ROUTE_PATHS } from '../utils/routes';
import { AurkoLogo } from './AurkoLogo';
import { AurkoColorRule } from './AurkoMotifs';

interface FooterProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenCredits: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLang,
  onNavigate,
  onOpenCredits,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-[#FFF8E9] overflow-hidden">
      <AurkoColorRule className="h-1.5 w-full" />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFF8E9]/14">
          <div className="md:col-span-5 space-y-5">
            <a
              href={ROUTE_PATHS.home}
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label={t(UI_COPY.common.aurkoHomeAria, lang)}
              className="inline-flex items-center px-3 py-2 bg-[#FFF8E9] focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4 cursor-pointer"
            >
              <AurkoLogo size="footer" />
            </a>
            <p className="text-sm leading-relaxed text-[#FFF8E9]/82 max-w-sm">
              {t(UI_COPY.footer.tagline, lang)}
            </p>
            <div className="pt-1 flex items-center gap-3">
              <span className="text-xs text-[#FFF8E9]/70">
                {t(UI_COPY.footer.languageLabel, lang)}:
              </span>
              <div className="inline-flex border border-[#FFF8E9]/25 p-0.5 bg-[#FFF8E9]/5">
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-3 py-1 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-2 ${
                    lang === 'en' ? 'bg-[#FFB52E] text-[#111111]' : 'text-[#FFF8E9]/82 hover:text-white'
                  }`}
                >
                  {t(UI_COPY.common.enLabel, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('bn')}
                  className={`px-3 py-1 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-2 ${
                    lang === 'bn' ? 'bg-[#FFB52E] text-[#111111]' : 'text-[#FFF8E9]/82 hover:text-white'
                  }`}
                >
                  {t(UI_COPY.common.bnLabel, lang)}
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h2 className="font-serif text-lg text-[#FFB52E] font-medium">
              {t(UI_COPY.footer.navigation, lang)}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFF8E9]/85">
              <li>
                <a
                  href={ROUTE_PATHS.destinations}
                  onClick={(e) => handleLinkClick(e, 'destinations')}
                  className="hover:text-[#FFB52E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.nav.destinations, lang)}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.journal}
                  onClick={(e) => handleLinkClick(e, 'journal')}
                  className="hover:text-[#FFB52E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.nav.journal, lang)}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS['stays-flights']}
                  onClick={(e) => handleLinkClick(e, 'stays-flights')}
                  className="hover:text-[#FFB52E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.nav.staysFlights, lang)}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS['hosted-trips']}
                  onClick={(e) => handleLinkClick(e, 'hosted-trips')}
                  className="hover:text-[#FFB52E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.nav.hostedTrips, lang)}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.about}
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="hover:text-[#FFB52E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.nav.about, lang)}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.contact}
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="hover:text-[#FFB52E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.nav.enquireCta, lang)}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="font-serif text-lg text-[#75CEFA] font-medium">
              {t(UI_COPY.footer.contactHeading, lang)}
            </h2>
            <div className="space-y-4 text-sm text-[#FFF8E9]/85">
              <p className="text-xs text-[#FFF8E9]/72 leading-relaxed">
                {t(UI_COPY.footer.contactNote, lang)}
              </p>
              <a
                href={CONTACT_MAILTO}
                className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#FFF8E9] hover:text-[#FFB52E] transition-colors break-all focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
              >
                <Mail className="w-4 h-4 text-[#FFB52E] shrink-0" aria-hidden="true" />
                <span className="border-b border-[#FFF8E9]/30 group-hover:border-[#FFB52E] pb-0.5">
                  {CONTACT_EMAIL}
                </span>
              </a>
              <p className="text-[11px] text-[#FFF8E9]/60 leading-relaxed">
                {t(UI_COPY.footer.creditsNote, lang)}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenCredits}
                  className="text-xs font-semibold text-[#FFB52E] border-b border-[#FFB52E]/50 hover:border-[#FFB52E] pb-0.5 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
                >
                  {t(UI_COPY.common.videoCreditsBtn, lang)}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FFF8E9]/68">
          <p>{t(UI_COPY.footer.copyright, lang)}</p>
          <p>{t(UI_COPY.footer.disclaimer, lang)}</p>
        </div>
      </div>
    </footer>
  );
};
