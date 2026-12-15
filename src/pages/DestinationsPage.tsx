import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Destination, Language, RegionKey } from '../types/travel';
import { DESTINATIONS } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { EditorialReveal, MaskReveal, ParallaxPhoto } from '../components/MotionPrimitives';
import { SafeMedia } from '../components/SafeMedia';

interface DestinationsPageProps {
  lang: Language;
  onSelectDestination: (dest: Destination) => void;
}

type FilterOption = 'all' | RegionKey;

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  lang,
  onSelectDestination,
}) => {
  const [regionFilter, setRegionFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesRegion = regionFilter === 'all' || dest.region === regionFilter;
      if (!matchesRegion) return false;
      if (!q) return true;
      const searchable = [
        dest.title.en,
        dest.title.bn,
        dest.subtitle.en,
        dest.subtitle.bn,
        dest.country.en,
        dest.country.bn,
        dest.bestSeason.en,
        dest.bestSeason.bn,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [regionFilter, query]);

  const filterButtons: { id: FilterOption; label: string }[] = [
    { id: 'all', label: t(UI_COPY.destinationsPage.filters.all, lang) },
    { id: 'bangladesh', label: t(UI_COPY.destinationsPage.filters.bangladesh, lang) },
    { id: 'india', label: t(UI_COPY.destinationsPage.filters.india, lang) },
    { id: 'international', label: t(UI_COPY.destinationsPage.filters.international, lang) },
  ];

  const [leadDest, ...restDests] = filtered;

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-24 space-y-16">
      {/* Editorial Header */}
      <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#0B192C]/12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
            {lang === 'en' ? 'Atlas & Territories' : 'অঞ্চল ও মানচিত্র'}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#0B192C] leading-[1.04]">
            {t(UI_COPY.destinationsPage.title, lang)}
          </h1>
        </div>
        <p className="lg:col-span-5 text-base sm:text-lg text-[#0B192C]/75 leading-relaxed">
          {t(UI_COPY.destinationsPage.subtitle, lang)}
        </p>
      </EditorialReveal>

      {/* Refined Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter destinations by region"
          className="inline-flex flex-wrap items-center gap-1.5 bg-[#F4EFE5] p-1 border border-[#0B192C]/10"
        >
          {filterButtons.map((btn) => {
            const active = regionFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setRegionFilter(btn.id)}
                className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B192C] text-[#FBF8F3]'
                    : 'text-[#0B192C]/75 hover:text-[#0B192C]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[#0B192C]/45 absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_COPY.destinationsPage.searchPlaceholder, lang)}
            aria-label={t(UI_COPY.destinationsPage.searchPlaceholder, lang)}
            className="w-full pl-7 pr-3 py-2.5 bg-transparent border-b border-[#0B192C]/25 text-sm text-[#0B192C] placeholder:text-[#0B192C]/45 focus:outline-none focus:border-[#0B192C]"
          />
        </div>
      </div>

      {/* Asymmetric Magazine Showcase */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center bg-[#F4EFE5]/60 space-y-4">
          <p className="text-base text-[#0B192C]/75">
            {t(UI_COPY.destinationsPage.emptyState, lang)}
          </p>
          <button
            type="button"
            onClick={() => {
              setRegionFilter('all');
              setQuery('');
            }}
            className="px-6 py-3 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium cursor-pointer"
          >
            {lang === 'en' ? 'Reset Filters' : 'ফিল্টার রিসেট করুন'}
          </button>
        </div>
      ) : (
        <div className="space-y-24">
          {/* Lead Wide Destination Feature */}
          {leadDest && (
            <article
              onClick={() => onSelectDestination(leadDest)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDestination(leadDest);
                }
              }}
              tabIndex={0}
              role="button"
              className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 items-center focus-visible:outline-2 focus-visible:outline-[#C49A45]"
            >
              <MaskReveal className="lg:col-span-8">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {leadDest.image ? (
                    <ParallaxPhoto
                      src={leadDest.image}
                      alt={t(leadDest.title, lang)}
                      className="w-full h-full"
                    />
                  ) : (
                    <SafeMedia
                      alt={t(leadDest.title, lang)}
                      plateVariant={leadDest.plateVariant}
                      coordinates={leadDest.coordinates}
                      aspectClass="aspect-[16/10]"
                    />
                  )}
                </div>
              </MaskReveal>

              <div className="lg:col-span-5 lg:-ml-16 relative z-10 bg-[#F4EFE5] p-8 sm:p-11 mt-6 lg:mt-0 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B7528] font-medium">
                  <span>{t(leadDest.regionLabel, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{t(leadDest.bestSeason, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{leadDest.coordinates}</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] group-hover:text-[#9B7528] transition-colors">
                  {t(leadDest.title, lang)}
                </h2>
                <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
                  {t(leadDest.summary, lang)}
                </p>
                <p className="font-serif italic text-base text-[#0B192C]/65 pt-2 border-t border-[#0B192C]/10">
                  {t(leadDest.editorialNote, lang)}
                </p>
                <div className="pt-2 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#0B192C]">
                  <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                  <ArrowRight className="w-4 h-4 text-[#C49A45] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          )}

          {/* Secondary Asymmetric Two-Column Features */}
          {restDests.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
              {restDests.map((dest, idx) => (
                <article
                  key={dest.id}
                  onClick={() => onSelectDestination(dest)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDestination(dest);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className={`group cursor-pointer space-y-5 focus-visible:outline-2 focus-visible:outline-[#C49A45] ${
                    idx % 2 === 1 ? 'md:mt-14' : ''
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <SafeMedia
                      src={dest.image}
                      alt={t(dest.title, lang)}
                      plateVariant={dest.plateVariant}
                      coordinates={dest.coordinates}
                      aspectClass={idx % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[16/11]'}
                    />
                  </div>
                  <div className="space-y-2.5 pr-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B192C]/60 pb-2 border-b border-[#0B192C]/12">
                      <span>
                        {t(dest.regionLabel, lang)} · {t(dest.bestSeason, lang)}
                      </span>
                      <span className="tabular-nums">{t(dest.idealDuration, lang)}</span>
                    </div>
                    <h2 className="font-serif text-3xl font-semibold text-[#0B192C] group-hover:text-[#9B7528] transition-colors">
                      {t(dest.title, lang)}
                    </h2>
                    <p className="text-sm sm:text-base text-[#0B192C]/75 leading-relaxed">
                      {t(dest.summary, lang)}
                    </p>
                    <div className="pt-1 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#0B192C]">
                      <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C49A45] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
