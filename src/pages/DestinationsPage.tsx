import React, { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Search, X } from 'lucide-react';
import { Destination, Language, RegionKey } from '../types/travel';
import { DESTINATIONS } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { SafeMedia } from '../components/SafeMedia';
import { AurkoColorRule } from '../components/AurkoMotifs';
import { EditorialReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface DestinationsPageProps {
  lang: Language;
  onSelectDestination: (dest: Destination) => void;
  onCurateRoute: (title: string, subject?: string) => void;
}

type RegionFilter = 'all' | RegionKey;

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  lang,
  onSelectDestination,
  onCurateRoute,
}) => {
  const [region, setRegion] = useState<RegionFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (region !== 'all' && d.region !== region) return false;
      if (!q) return true;
      const haystack = [
        d.title.en,
        d.title.bn,
        d.country.en,
        d.country.bn,
        d.bestSeason.en,
        d.bestSeason.bn,
        d.summary.en,
        d.summary.bn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [region, query]);

  const filterKeys: RegionFilter[] = ['all', 'bangladesh', 'india', 'international'];

  return (
    <div className="bg-[#FFF8E9] text-[#111111] min-h-screen">
      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-14 bg-[#F5ECD7] border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-5">
          <EditorialReveal className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-14" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                {t(UI_COPY.destinationsPage.kicker, lang)}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#111111] leading-[1.1]">
              {t(UI_COPY.destinationsPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
              {t(UI_COPY.destinationsPage.subtitle, lang)}
            </p>
          </EditorialReveal>

          {/* Filters + Search */}
          <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-[#111111]/12">
            <div
              role="group"
              aria-label={t(UI_COPY.destinationsPage.filtersAria, lang)}
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {filterKeys.map((key) => {
                const active = region === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegion(key)}
                    className={`py-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#F20D16] text-[#111111]'
                        : 'border-transparent text-[#111111]/62 hover:text-[#111111]'
                    }`}
                  >
                    {t(UI_COPY.destinationsPage.filters[key], lang)}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-[#111111]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(UI_COPY.destinationsPage.searchPlaceholder, lang)}
                aria-label={t(UI_COPY.destinationsPage.searchPlaceholder, lang)}
                className="w-full pl-10 pr-9 py-2.5 bg-[#FFF8E9] border border-[#111111]/20 text-sm text-[#111111] placeholder:text-[#111111]/45 focus:outline-none focus:border-[#F20D16]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t(UI_COPY.common.reset, lang)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#111111]/55 hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          {filtered.length === 0 ? (
            <div className="py-20 text-center space-y-5 border border-[#111111]/12 bg-[#F5ECD7]/60 px-6">
              <p className="text-base text-[#111111]/78">
                {t(UI_COPY.destinationsPage.emptyState, lang)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegion('all');
                  setQuery('');
                }}
                className="px-5 py-2.5 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
              >
                {t(UI_COPY.destinationsPage.resetFilters, lang)}
              </button>
            </div>
          ) : (
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {filtered.map((dest) => (
                <StaggerItem key={dest.id}>
                  <article className="group h-full flex flex-col border-b border-[#111111]/14 pb-7">
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      aria-label={t(dest.title, lang)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
                    >
                      <SafeMedia
                        src={dest.image}
                        alt={t(dest.title, lang)}
                        plateVariant={dest.plateVariant}
                        aspectClass="aspect-[4/3]"
                        coordinates={dest.coordinates}
                      />
                      <div
                        className="h-1 w-full"
                        style={{ backgroundColor: dest.accentColor }}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="pt-5 flex-1 flex flex-col space-y-3">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#111111]/66">
                        <span className="inline-flex items-center gap-1 text-[#111111] font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-[#C20A11]" aria-hidden="true" />
                          {t(dest.country, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(dest.bestSeason, lang)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t(dest.idealDuration, lang)}</span>
                      </div>

                      <h2 className="font-serif text-2xl font-semibold text-[#111111] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectDestination(dest)}
                          className="text-left group-hover:text-[#C20A11] transition-colors cursor-pointer"
                        >
                          {t(dest.title, lang)}
                        </button>
                      </h2>

                      <p className="text-sm text-[#111111]/78 leading-relaxed">
                        {t(dest.subtitle, lang)}
                      </p>

                      <p className="text-xs text-[#111111]/68 leading-relaxed border-l-2 border-[#111111]/20 pl-3 line-clamp-2">
                        {t(dest.considerations, lang)}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectDestination(dest)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#C20A11] transition-colors cursor-pointer"
                        >
                          <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onCurateRoute(
                              t(dest.title, lang),
                              lang === 'bn' ? 'গন্তব্য নিয়ে প্রশ্ন' : 'General Destination Question'
                            )
                          }
                          className="text-xs font-semibold text-[#08658E] hover:text-[#111111] underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          {t(UI_COPY.common.enquireShort, lang)}
                        </button>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>
    </div>
  );
};
