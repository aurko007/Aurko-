import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageRoute } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { AurkoMark } from './AurkoMark';

interface NavbarProps {
  currentPage: PageRoute;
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

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'destinations', label: t(UI_COPY.nav.destinations, lang) },
    { id: 'journal', label: t(UI_COPY.nav.journal, lang) },
    { id: 'stays-flights', label: t(UI_COPY.nav.staysFlights, lang) },
    { id: 'hosted-trips', label: t(UI_COPY.nav.hostedTrips, lang) },
    { id: 'about', label: t(UI_COPY.nav.about, lang) },
  ];

  const handleSelect = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const darkSurface = isHeroOverlay;
  const headerClasses = darkSurface
    ? scrolled || mobileOpen
      ? 'bg-[#0B192C]/92 text-[#FBF8F3] border-[#FBF8F3]/12 backdrop-blur-md'
      : 'bg-transparent text-[#FBF8F3] border-transparent'
    : 'bg-[#FBF8F3]/95 text-[#0B192C] border-[#0B192C]/10 backdrop-blur-md';

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 border-b ${headerClasses}`}>
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C49A45] focus-visible:outline-offset-4 cursor-pointer"
          aria-label="AURKO Home"
        >
          <AurkoMark className="w-6 h-6 shrink-0" variant={darkSurface ? 'light' : 'dark'} />
          <span className="font-serif text-2xl tracking-[0.16em] font-semibold leading-none">
            AURKO
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C49A45] focus-visible:outline-offset-4 ${
                  darkSurface
                    ? active
                      ? 'text-[#C49A45]'
                      : 'text-[#FBF8F3]/85 hover:text-[#FBF8F3]'
                    : active
                    ? 'text-[#0B192C]'
                    : 'text-[#0B192C]/65 hover:text-[#0B192C]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C49A45]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C49A45] focus-visible:outline-offset-2 ${
              darkSurface
                ? 'bg-[#C49A45] text-[#0B192C] hover:bg-[#D5AE5D]'
                : 'bg-[#0B192C] text-[#FBF8F3] hover:bg-[#162D4D]'
            }`}
          >
            {t(UI_COPY.nav.enquireCta, lang)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C49A45] ${
              darkSurface
                ? 'text-[#FBF8F3] hover:bg-[#FBF8F3]/10'
                : 'text-[#0B192C] hover:bg-[#0B192C]/5'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-t px-6 py-6 space-y-5 ${
            darkSurface
              ? 'bg-[#0B192C] text-[#FBF8F3] border-[#FBF8F3]/12'
              : 'bg-[#FBF8F3] text-[#0B192C] border-[#0B192C]/10'
          }`}
        >
          <nav className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className="text-left py-2.5 text-base font-medium border-b border-current/10"
            >
              {lang === 'en' ? 'Home' : 'হোম'}
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-left py-2.5 text-base font-medium border-b border-current/10 ${
                  currentPage === item.id ? 'text-[#C49A45]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 border border-current/15">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  lang === 'en' ? 'bg-[#C49A45] text-[#0B192C]' : 'opacity-75 hover:opacity-100'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('bn')}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  lang === 'bn' ? 'bg-[#C49A45] text-[#0B192C]' : 'opacity-75 hover:opacity-100'
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="px-4 py-2.5 text-xs font-medium bg-[#C49A45] text-[#0B192C] whitespace-nowrap"
            >
              {t(UI_COPY.nav.enquireCta, lang)}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
