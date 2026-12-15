import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Users } from 'lucide-react';
import { Language } from '../types/travel';
import { HOSTED_TRIPS } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { EditorialReveal, MaskReveal } from '../components/MotionPrimitives';
import { SafeMedia } from '../components/SafeMedia';

interface HostedTripsPageProps {
  lang: Language;
  onRequestInvitation: (tripName: string) => void;
}

export const HostedTripsPage: React.FC<HostedTripsPageProps> = ({
  lang,
  onRequestInvitation,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(HOSTED_TRIPS[0].id);

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-24 space-y-20">
      <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#0B192C]/12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
            {lang === 'en' ? 'Seasonal Small-Group Departures' : 'মৌসুমী দলগত যাত্রা'}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#0B192C] leading-[1.04]">
            {t(UI_COPY.hostedTripsPage.title, lang)}
          </h1>
        </div>
        <p className="lg:col-span-5 text-base sm:text-lg text-[#0B192C]/75 leading-relaxed">
          {t(UI_COPY.hostedTripsPage.subtitle, lang)}
        </p>
      </EditorialReveal>

      <div className="space-y-24">
        {HOSTED_TRIPS.map((trip, index) => {
          const isOpen = expandedId === trip.id;
          return (
            <article key={trip.id} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <MaskReveal
                  className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <SafeMedia
                    src={trip.image}
                    alt={t(trip.title, lang)}
                    plateVariant={trip.plateVariant}
                    aspectClass="aspect-[16/10]"
                  />
                </MaskReveal>

                <div
                  className={`lg:col-span-6 relative z-10 bg-[#F4EFE5] p-8 sm:p-12 mt-6 lg:mt-0 space-y-6 ${
                    index % 2 === 1 ? 'lg:order-1 lg:-mr-16' : 'lg:-ml-16'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#9B7528] font-medium">
                    <span className="font-serif text-xl tabular-nums">0{index + 1}</span>
                    <span aria-hidden="true">/</span>
                    <span className="tabular-nums">{t(trip.season, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(trip.groupSize, lang)}</span>
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight">
                    {t(trip.title, lang)}
                  </h2>

                  <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
                    {t(trip.overview, lang)}
                  </p>

                  <div className="pt-3 border-t border-[#0B192C]/12 space-y-2">
                    <p className="text-xs text-[#0B192C]/75">
                      <strong className="text-[#0B192C] font-medium">
                        {lang === 'en' ? 'Lead Hosts: ' : 'সঞ্চালনায়: '}
                      </strong>
                      {t(trip.leadHost, lang)} · {t(trip.hostRole, lang)}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#0B192C]/75 pt-1">
                      {trip.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#C49A45] font-bold" aria-hidden="true">
                            ·
                          </span>
                          <span>{t(inc, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#0B192C]/12 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : trip.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#0B192C] hover:text-[#9B7528] transition-colors cursor-pointer"
                    >
                      <span>
                        {isOpen
                          ? t(UI_COPY.hostedTripsPage.hideItinerary, lang)
                          : t(UI_COPY.hostedTripsPage.viewItinerary, lang)}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestInvitation(t(trip.title, lang))}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{t(UI_COPY.hostedTripsPage.requestInvitation, lang)}</span>
                      <ArrowRight className="w-4 h-4 text-[#C49A45]" />
                    </button>
                  </div>
                </div>
              </div>

              {isOpen && (
                <div className="bg-[#0B192C] text-[#FBF8F3] p-8 sm:p-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {trip.itinerary.map((step, stepIdx) => (
                      <div
                        key={stepIdx}
                        className="space-y-2.5 border-t border-[#FBF8F3]/15 pt-4"
                      >
                        <p className="text-xs font-medium text-[#C49A45] tabular-nums">
                          {t(step.day, lang)}
                        </p>
                        <h3 className="font-serif text-xl font-medium text-[#FBF8F3]">
                          {t(step.title, lang)}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#FBF8F3]/75 leading-relaxed">
                          {t(step.detail, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
