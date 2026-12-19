import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageRoute } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { ROUTE_PATHS } from '../utils/routes';
import { AurkoLogo } from './AurkoLogo';

interface NavbarProps {
  currentPage: PageRoute | null;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  isHeroOverlay?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  lang,
  onToggleLang,
  isHeroOverlay = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'destinations', label: t(UI_COPY.nav.destinations, lang) },
    { id: 'journal', label: t(UI_COPY.nav.journal, lang) },
    { id: 'stays-flights', label: t(UI_COPY.nav.staysFlights, lang) },
    { id: 'hosted-trips', label: t(UI_COPY.nav.hostedTrips, lang) },
    { id: 'about', label: t(UI_COPY.nav.about, lang) },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
    setMobileOpen(false);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const headerClasses = isHeroOverlay
    ? scrolled || mobileOpen
      ? 'bg-[#FFF8E9]/97 text-[#111111] border-[#111111]/12 backdrop-blur-md'
      : 'bg-[#FFF8E9]/88 text-[#111111] border-[#111111]/10 backdrop-blur-md'
    : 'bg-[#FFF8E9]/97 text-[#111111] border-[#111111]/12 backdrop-blur-md';

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-200 border-b ${headerClasses}`}>
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-16 md:h-20 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center py-1 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F20D16] cursor-pointer"
          aria-label={t(UI_COPY.common.aurkoHomeAria, lang)}
        >
          <AurkoLogo size="navbar" />
        </a>

        <nav
          aria-label={t(UI_COPY.common.primaryNav, lang)}
          className="hidden lg:flex items-center lg:gap-6 xl:gap-8 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={ROUTE_PATHS[item.id]}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F20D16] ${
                  active
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#F20D16]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ROUTE_PATHS.contact}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 bg-[#111111] text-[#FFF8E9] hover:bg-[#F20D16] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
          >
            {t(UI_COPY.nav.enquireCta, lang)}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#111111] hover:bg-[#F5ECD7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16]"
            aria-label={mobileOpen ? t(UI_COPY.common.closeMenu, lang) : t(UI_COPY.common.openMenu, lang)}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-[#FFF8E9] text-[#111111] border-[#111111]/12 px-6 py-6 space-y-5 max-h-[calc(100svh-4rem)] overflow-y-auto">
          <div className="grid grid-cols-4 h-1 w-full" aria-hidden="true">
            <span className="bg-[#F20D16]" />
            <span className="bg-[#FFB52E]" />
            <span className="bg-[#2DB84D]" />
            <span className="bg-[#1199D5]" />
          </div>

          <nav aria-label={t(UI_COPY.common.mobileNav, lang)} className="flex flex-col space-y-1">
            <a
              href={ROUTE_PATHS.home}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, 'home')}
              className={`block text-left py-2.5 text-base font-medium border-b border-[#111111]/10 focus-visible:outline-2 focus-visible:outline-[#F20D16] ${
                currentPage === 'home' ? 'text-[#C20A11] font-semibold' : ''
              }`}
            >
              {t(UI_COPY.common.home, lang)}
            </a>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={ROUTE_PATHS[item.id]}
                aria-current={currentPage === item.id ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`block text-left py-2.5 text-base font-medium border-b border-[#111111]/10 focus-visible:outline-2 focus-visible:outline-[#F20D16] ${
                  currentPage === item.id ? 'text-[#C20A11] font-semibold' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 border border-[#111111]/15 bg-[#F5ECD7]">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3 py-2 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F20D16] ${
                  lang === 'en' ? 'bg-[#111111] text-[#FFF8E9]' : 'text-[#111111]/80 hover:text-[#111111]'
                }`}
              >
                {t(UI_COPY.common.enLabel, lang)}
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('bn')}
                className={`px-3 py-2 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F20D16] ${
                  lang === 'bn' ? 'bg-[#111111] text-[#FFF8E9]' : 'text-[#111111]/80 hover:text-[#111111]'
                }`}
              >
                {t(UI_COPY.common.bnLabel, lang)}
              </button>
            </div>

            <a
              href={ROUTE_PATHS.contact}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="px-4 py-2.5 text-xs font-semibold bg-[#F20D16] text-[#FFF8E9] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#111111]"
            >
              {t(UI_COPY.nav.enquireCta, lang)}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
