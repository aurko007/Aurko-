import React, { useMemo, useState } from 'react';
import { ArrowRight, Building2, Info, Plane, Search } from 'lucide-react';
import { Language, RegionKey } from '../types/travel';
import { FLIGHT_CORRIDORS, STAY_PROPERTIES } from '../data/aurkoData';
import { AVIATION_WING_IMAGE, UI_COPY, t } from '../data/translations';
import { EditorialReveal, MaskReveal } from '../components/MotionPrimitives';
import { SafeMedia } from '../components/SafeMedia';

interface StaysFlightsPageProps {
  lang: Language;
  onInquire: (subject: string) => void;
}

export const StaysFlightsPage: React.FC<StaysFlightsPageProps> = ({ lang, onInquire }) => {
  const [activeTab, setActiveTab] = useState<'stays' | 'flights'>('stays');
  const [stayRegion, setStayRegion] = useState<'all' | RegionKey>('all');
  const [hubFilter, setHubFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STAY_PROPERTIES.filter((s) => {
      if (stayRegion !== 'all' && s.region !== stayRegion) return false;
      if (!q) return true;
      return [s.name.en, s.name.bn, s.location.en, s.location.bn, s.architecturalStyle.en]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [stayRegion, searchQuery]);

  const filteredCorridors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FLIGHT_CORRIDORS.filter((c) => {
      if (hubFilter !== 'ALL' && !c.originHubs.includes(hubFilter)) return false;
      if (!q) return true;
      return [
        c.corridorName.en,
        c.corridorName.bn,
        c.destinationCity.en,
        c.originHubs,
        c.typicalRouting.en,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [hubFilter, searchQuery]);

  return (
    <div>
      {/* Atmospheric Editorial Banner */}
      <section className="relative bg-[#0B192C] text-[#FBF8F3] overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C49A45] font-medium">
              {lang === 'en' ? 'Architectural Stays & Air Corridors' : 'আবাস ও আকাশপথ'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#FBF8F3]">
              {t(UI_COPY.staysFlightsPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#FBF8F3]/80 leading-relaxed max-w-xl">
              {t(UI_COPY.staysFlightsPage.subtitle, lang)}
            </p>
          </EditorialReveal>

          <MaskReveal className="lg:col-span-6">
            <div className="aspect-[16/9] overflow-hidden bg-[#10243E]">
              <img
                src={AVIATION_WING_IMAGE}
                alt={t(UI_COPY.staysFlightsPage.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </MaskReveal>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-20 space-y-12">
        {/* Transparent Discovery vs Booking Advisory */}
        <div className="p-5 sm:p-6 bg-[#F4EFE5] border-y border-[#C49A45]/40 flex items-start gap-4 text-xs sm:text-sm text-[#0B192C]/85">
          <Info className="w-4 h-4 text-[#9B7528] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-medium text-[#0B192C]">
              {lang === 'en'
                ? 'Editorial Discovery & Independent Advisory'
                : 'স্বাধীন সম্পাদকীয় অনুসন্ধান ও ভ্রমণ পরামর্শ'}
            </p>
            <p className="leading-relaxed text-[#0B192C]/75">
              {t(UI_COPY.staysFlightsPage.advisoryBanner, lang)}
            </p>
          </div>
        </div>

        {/* Integrated Brand Search & Discovery Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#0B192C]/12">
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Discovery view"
              className="inline-flex items-center bg-[#F4EFE5] p-1 border border-[#0B192C]/12"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'stays'}
                onClick={() => setActiveTab('stays')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeTab === 'stays'
                    ? 'bg-[#0B192C] text-[#FBF8F3]'
                    : 'text-[#0B192C]/75 hover:text-[#0B192C]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.staysFlightsPage.tabStays, lang)}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'flights'}
                onClick={() => setActiveTab('flights')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeTab === 'flights'
                    ? 'bg-[#0B192C] text-[#FBF8F3]'
                    : 'text-[#0B192C]/75 hover:text-[#0B192C]'
                }`}
              >
                <Plane className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.staysFlightsPage.tabFlights, lang)}</span>
              </button>
            </div>

            {activeTab === 'stays' ? (
              <div className="inline-flex flex-wrap items-center gap-1.5 text-xs">
                {(
                  [
                    ['all', UI_COPY.destinationsPage.filters.all],
                    ['bangladesh', UI_COPY.destinationsPage.filters.bangladesh],
                    ['india', UI_COPY.destinationsPage.filters.india],
                    ['international', UI_COPY.destinationsPage.filters.international],
                  ] as const
                ).map(([key, labelObj]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStayRegion(key)}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      stayRegion === key
                        ? 'bg-[#0B192C] text-[#FBF8F3]'
                        : 'text-[#0B192C]/65 hover:text-[#0B192C]'
                    }`}
                  >
                    {t(labelObj, lang)}
                  </button>
                ))}
              </div>
            ) : (
              <div className="inline-flex flex-wrap items-center gap-1.5 text-xs">
                {['ALL', 'DAC', 'CCU', 'DEL', 'BOM', 'LHR'].map((hub) => (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => setHubFilter(hub)}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      hubFilter === hub
                        ? 'bg-[#0B192C] text-[#FBF8F3]'
                        : 'text-[#0B192C]/65 hover:text-[#0B192C]'
                    }`}
                  >
                    {hub === 'ALL' ? (lang === 'en' ? 'All Gateways' : 'সকল বিমানবন্দর') : hub}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#0B192C]/45 absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'stays'
                  ? lang === 'en'
                    ? 'Search sanctuaries or architecture...'
                    : 'আবাস বা স্থাপত্য খুঁজুন...'
                  : lang === 'en'
                  ? 'Search city or airport code...'
                  : 'শহর বা এয়ারপোর্ট কোড খুঁজুন...'
              }
              className="w-full pl-7 pr-3 py-2 bg-transparent border-b border-[#0B192C]/25 text-sm text-[#0B192C] placeholder:text-[#0B192C]/45 focus:outline-none focus:border-[#0B192C]"
            />
          </div>
        </div>

        {/* Sanctuary Stays Editorial Spread */}
        {activeTab === 'stays' ? (
          filteredStays.length === 0 ? (
            <div className="py-16 text-center bg-[#F4EFE5]/60 space-y-3">
              <p className="text-base text-[#0B192C]/75">
                {lang === 'en'
                  ? 'No sanctuaries match that filter.'
                  : 'এই অনুসন্ধানে কোনো আবাস পাওয়া যায়নি।'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStayRegion('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium cursor-pointer"
              >
                {lang === 'en' ? 'Reset' : 'রিসেট'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
              {filteredStays.map((stay, idx) => (
                <article
                  key={stay.id}
                  className={`group space-y-5 ${idx % 2 === 1 ? 'md:mt-12' : ''}`}
                >
                  <SafeMedia
                    src={stay.image}
                    alt={t(stay.name, lang)}
                    plateVariant={stay.plateVariant}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9B7528] pb-2 border-b border-[#0B192C]/12">
                      <span>{t(stay.architecturalStyle, lang)}</span>
                      <span className="tabular-nums text-[#0B192C]/60">
                        {t(stay.suiteCount, lang)}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl font-semibold text-[#0B192C]">
                      {t(stay.name, lang)}
                    </h2>
                    <p className="text-xs font-medium tracking-wide uppercase text-[#0B192C]/60">
                      {t(stay.location, lang)} · {t(stay.seasonality, lang)}
                    </p>
                    <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
                      {t(stay.description, lang)}
                    </p>
                    <p className="font-serif italic text-base text-[#0B192C]/65">
                      {t(stay.curationNote, lang)}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onInquire(t(stay.name, lang))}
                        className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#0B192C] hover:text-[#9B7528] transition-colors cursor-pointer"
                      >
                        <span>{t(UI_COPY.staysFlightsPage.inquireStay, lang)}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C49A45]" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : (
          /* Aviation Corridors */
          <div className="divide-y divide-[#0B192C]/12 border-y border-[#0B192C]/12">
            {filteredCorridors.map((corridor) => (
              <article
                key={corridor.id}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-xs tracking-wider text-[#9B7528] font-medium tabular-nums block">
                    {corridor.originHubs}
                  </span>
                  <h2 className="font-serif text-3xl font-semibold text-[#0B192C]">
                    {t(corridor.corridorName, lang)}
                  </h2>
                  <p className="text-xs text-[#0B192C]/60">{t(corridor.destinationCity, lang)}</p>
                  <p className="text-xs text-[#0B192C]/75 pt-2 tabular-nums">
                    {t(corridor.cabinGuidance, lang)}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-3 text-sm text-[#0B192C]/80 leading-relaxed">
                  <p>
                    <strong className="font-medium text-[#0B192C]">
                      {lang === 'en' ? 'Routing Strategy: ' : 'রুট কৌশল: '}
                    </strong>
                    {t(corridor.typicalRouting, lang)}
                  </p>
                  <p>
                    <strong className="font-medium text-[#0B192C]">
                      {lang === 'en' ? 'Seasonal Planning: ' : 'মৌসুমী সময়: '}
                    </strong>
                    {t(corridor.seasonalWindow, lang)}
                  </p>
                  <p className="text-xs text-[#0B192C]/65 italic font-serif text-base">
                    {t(corridor.advisoryNote, lang)}
                  </p>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onInquire(t(corridor.corridorName, lang))}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.staysFlightsPage.inquireRoute, lang)}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C49A45]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
