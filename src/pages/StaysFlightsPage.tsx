import React, { useMemo, useState } from 'react';
import { ArrowRight, Building2, Info, Plane, Search, X } from 'lucide-react';
import { Language } from '../types/travel';
import { FLIGHT_CORRIDORS, STAY_PROPERTIES } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { SafeMedia } from '../components/SafeMedia';
import { AurkoColorRule } from '../components/AurkoMotifs';
import { EditorialReveal } from '../components/MotionPrimitives';

interface StaysFlightsPageProps {
  lang: Language;
  onCurateRoute: (title: string, subject?: string) => void;
}

type ActiveTab = 'stays' | 'flights';
const GATEWAYS = ['ALL', 'CCU', 'DAC', 'DEL', 'BOM', 'LHR'] as const;

export const StaysFlightsPage: React.FC<StaysFlightsPageProps> = ({
  lang,
  onCurateRoute,
}) => {
  const [tab, setTab] = useState<ActiveTab>('stays');
  const [query, setQuery] = useState('');
  const [gateway, setGateway] = useState<(typeof GATEWAYS)[number]>('ALL');

  const filteredStays = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STAY_PROPERTIES;
    return STAY_PROPERTIES.filter((s) =>
      [
        s.name.en,
        s.name.bn,
        s.location.en,
        s.location.bn,
        s.architecturalStyle.en,
        s.architecturalStyle.bn,
        s.description.en,
        s.description.bn,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const filteredFlights = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FLIGHT_CORRIDORS.filter((f) => {
      if (gateway !== 'ALL' && !f.originHubs.includes(gateway)) return false;
      if (!q) return true;
      return [
        f.corridorName.en,
        f.corridorName.bn,
        f.originHubs,
        f.destinationCode,
        f.destinationCity.en,
        f.destinationCity.bn,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [gateway, query]);

  return (
    <div className="bg-[#FFF8E9] text-[#111111] min-h-screen">
      {/* Header */}
      <section className="pt-14 pb-10 lg:pt-20 lg:pb-12 bg-[#F5ECD7] border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-6">
          <EditorialReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-14" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#08658E]">
                {t(UI_COPY.staysFlightsPage.kicker, lang)}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#111111] leading-[1.1]">
              {t(UI_COPY.staysFlightsPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
              {t(UI_COPY.staysFlightsPage.subtitle, lang)}
            </p>
          </EditorialReveal>

          {/* Honest Reference Advisory */}
          <div className="flex items-start gap-3.5 bg-[#FFF8E9] border-l-4 border-[#FFB52E] px-5 py-4 max-w-4xl">
            <Info className="w-5 h-5 text-[#8A5300] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="text-sm font-semibold text-[#111111]">
                {t(UI_COPY.staysFlightsPage.advisoryTitle, lang)}
              </div>
              <p className="text-xs sm:text-sm text-[#111111]/76 leading-relaxed">
                {t(UI_COPY.staysFlightsPage.advisoryBanner, lang)}
              </p>
            </div>
          </div>

          {/* Tab Switcher & Search */}
          <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-[#111111]/12">
            <div
              role="tablist"
              aria-label={t(UI_COPY.staysFlightsPage.viewAria, lang)}
              className="flex items-center gap-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'stays'}
                onClick={() => {
                  setTab('stays');
                  setQuery('');
                }}
                className={`inline-flex items-center gap-2 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'stays'
                    ? 'border-[#F20D16] text-[#111111]'
                    : 'border-transparent text-[#111111]/60 hover:text-[#111111]'
                }`}
              >
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.staysFlightsPage.tabStays, lang)}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'flights'}
                onClick={() => {
                  setTab('flights');
                  setQuery('');
                }}
                className={`inline-flex items-center gap-2 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'flights'
                    ? 'border-[#1199D5] text-[#111111]'
                    : 'border-transparent text-[#111111]/60 hover:text-[#111111]'
                }`}
              >
                <Plane className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.staysFlightsPage.tabFlights, lang)}</span>
              </button>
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
                placeholder={
                  tab === 'stays'
                    ? t(UI_COPY.staysFlightsPage.searchStaysPlaceholder, lang)
                    : t(UI_COPY.staysFlightsPage.searchFlightsPlaceholder, lang)
                }
                aria-label={
                  tab === 'stays'
                    ? t(UI_COPY.staysFlightsPage.searchStaysPlaceholder, lang)
                    : t(UI_COPY.staysFlightsPage.searchFlightsPlaceholder, lang)
                }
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

      {/* Content */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          {tab === 'stays' ? (
            filteredStays.length === 0 ? (
              <div className="py-16 text-center bg-[#F5ECD7]/60 border border-[#111111]/12 text-sm text-[#111111]/75">
                {t(UI_COPY.staysFlightsPage.emptyStays, lang)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
                {filteredStays.map((stay) => (
                  <article
                    key={stay.id}
                    className="group border-b border-[#111111]/14 pb-8 flex flex-col"
                  >
                    <SafeMedia
                      src={stay.image}
                      alt={t(stay.name, lang)}
                      plateVariant={stay.plateVariant}
                      aspectClass="aspect-[16/10]"
                    />
                    <div className="pt-5 flex-1 flex flex-col space-y-3">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#111111]/66">
                        <span className="font-semibold text-[#8A5300]">
                          {t(UI_COPY.staysFlightsPage.representativeTag, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(stay.location, lang)}</span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
                        {t(stay.name, lang)}
                      </h2>

                      <div className="text-xs text-[#111111]/72">
                        {t(stay.architecturalStyle, lang)} · {t(stay.scaleNote, lang)} ·{' '}
                        {t(stay.seasonality, lang)}
                      </div>

                      <p className="text-sm text-[#111111]/80 leading-relaxed">
                        {t(stay.description, lang)}
                      </p>

                      <p className="text-xs text-[#111111]/72 border-l-2 border-[#FFB52E] pl-3.5 leading-relaxed">
                        {t(stay.planningNote, lang)}
                      </p>

                      <div className="mt-auto pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            onCurateRoute(
                              t(stay.name, lang),
                              lang === 'bn'
                                ? 'থাকার ধরন ও ফ্লাইট রুট নিয়ে প্রশ্ন'
                                : 'Stay Style & Flight Route Note'
                            )
                          }
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#C20A11] transition-colors cursor-pointer"
                        >
                          <span>{t(UI_COPY.staysFlightsPage.inquireStay, lang)}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )
          ) : (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#111111]/12 pb-4">
                {GATEWAYS.map((code) => {
                  const active = gateway === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setGateway(code)}
                      className={`text-xs sm:text-sm font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1199D5] text-[#111111]'
                          : 'border-transparent text-[#111111]/60 hover:text-[#111111]'
                      }`}
                    >
                      {code === 'ALL'
                        ? t(UI_COPY.staysFlightsPage.allGateways, lang)
                        : code}
                    </button>
                  );
                })}
              </div>

              {filteredFlights.length === 0 ? (
                <div className="py-16 text-center bg-[#F5ECD7]/60 border border-[#111111]/12 text-sm text-[#111111]/75">
                  {t(UI_COPY.staysFlightsPage.emptyFlights, lang)}
                </div>
              ) : (
                <div className="divide-y divide-[#111111]/14 border-y border-[#111111]/14">
                  {filteredFlights.map((corridor) => (
                    <article
                      key={corridor.id}
                      className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                    >
                      <div className="lg:col-span-4 space-y-1.5">
                        <div className="text-xs font-semibold tracking-wider text-[#08658E]">
                          {corridor.originHubs} → {corridor.destinationCode}
                        </div>
                        <h2 className="font-serif text-2xl font-semibold text-[#111111]">
                          {t(corridor.corridorName, lang)}
                        </h2>
                        <div className="text-xs text-[#111111]/68">
                          {t(corridor.destinationCity, lang)}
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-2.5 text-sm text-[#111111]/80 leading-relaxed">
                        <p>
                          <span className="font-semibold text-[#111111]">
                            {t(UI_COPY.staysFlightsPage.routingLabel, lang)}
                          </span>
                          {t(corridor.typicalRouting, lang)}
                        </p>
                        <p>
                          <span className="font-semibold text-[#111111]">
                            {t(UI_COPY.staysFlightsPage.seasonLabel, lang)}
                          </span>
                          {t(corridor.seasonalWindow, lang)}
                        </p>
                        <p className="text-xs text-[#111111]/74 border-l-2 border-[#1199D5] pl-3">
                          {t(corridor.advisoryNote, lang)}
                        </p>
                        <p className="text-xs text-[#111111]/66">
                          {t(corridor.transitNote, lang)}
                        </p>
                      </div>

                      <div className="lg:col-span-2 flex lg:justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            onCurateRoute(
                              t(corridor.corridorName, lang),
                              lang === 'bn'
                                ? 'থাকার ধরন ও ফ্লাইট রুট নিয়ে প্রশ্ন'
                                : 'Stay Style & Flight Route Note'
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#08658E] hover:text-[#111111] transition-colors cursor-pointer"
                        >
                          <span>{t(UI_COPY.staysFlightsPage.inquireRoute, lang)}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
