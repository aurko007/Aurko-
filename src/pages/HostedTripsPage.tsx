import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Mail,
  Minus,
} from 'lucide-react';
import { Language } from '../types/travel';
import { HOSTED_TRIPS } from '../data/aurkoData';
import { CONTACT_MAILTO, MOUNTAIN_SUNRISE_CAMP_IMAGE, UI_COPY, t } from '../data/translations';
import { SafeMedia } from '../components/SafeMedia';
import { AurkoColorRule } from '../components/AurkoMotifs';
import { EditorialReveal } from '../components/MotionPrimitives';

interface HostedTripsPageProps {
  lang: Language;
  onCurateRoute: (title: string, subject?: string) => void;
}

export const HostedTripsPage: React.FC<HostedTripsPageProps> = ({
  lang,
  onCurateRoute,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(HOSTED_TRIPS[0]?.id ?? null);

  return (
    <div className="bg-[#FFF8E9] text-[#111111] min-h-screen">
      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-14 bg-[#F5ECD7] border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-6">
          <EditorialReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-14" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                {t(UI_COPY.hostedTripsPage.kicker, lang)}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#111111] leading-[1.1]">
              {t(UI_COPY.hostedTripsPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
              {t(UI_COPY.hostedTripsPage.subtitle, lang)}
            </p>
          </EditorialReveal>

          <div className="flex items-start gap-3.5 bg-[#FFF8E9] border-l-4 border-[#F20D16] px-5 py-4 max-w-4xl">
            <Info className="w-5 h-5 text-[#C20A11] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="text-sm font-semibold text-[#111111]">
                {t(UI_COPY.hostedTripsPage.noticeTitle, lang)}
              </div>
              <p className="text-xs sm:text-sm text-[#111111]/76 leading-relaxed">
                {t(UI_COPY.hostedTripsPage.noticeBody, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Itineraries */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-16">
          {HOSTED_TRIPS.map((trip, idx) => {
            const isExpanded = expandedId === trip.id;
            const imgSrc =
              trip.plateVariant === 'ladakh' ? MOUNTAIN_SUNRISE_CAMP_IMAGE : trip.image;

            return (
              <article
                key={trip.id}
                className="border-b border-[#111111]/15 pb-14 last:border-b-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5">
                    <SafeMedia
                      src={imgSrc}
                      alt={t(trip.title, lang)}
                      plateVariant={trip.plateVariant}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#111111]/68">
                      <span className="font-semibold text-[#C20A11] tabular-nums">
                        {lang === 'bn' ? `০${idx + 1}` : `0${idx + 1}`} · {t(trip.statusNote, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(trip.season, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(trip.duration, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(trip.groupFormat, lang)}</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] leading-[1.15]">
                      {t(trip.title, lang)}
                    </h2>

                    <p className="text-base text-[#111111]/82 leading-relaxed">
                      {t(trip.overview, lang)}
                    </p>

                    <p className="text-sm text-[#111111]/75 border-l-2 border-[#FFB52E] pl-4">
                      <span className="font-semibold text-[#111111]">
                        {t(UI_COPY.hostedTripsPage.formatLabel, lang)}
                      </span>
                      {t(trip.hostApproach, lang)}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === trip.id ? null : trip.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5ECD7] border border-[#111111]/20 text-sm font-semibold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                      >
                        <span>
                          {isExpanded
                            ? t(UI_COPY.hostedTripsPage.hideItinerary, lang)
                            : t(UI_COPY.hostedTripsPage.viewItinerary, lang)}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onCurateRoute(
                            t(trip.title, lang),
                            lang === 'bn' ? 'নমুনা দলগত ভ্রমণ নিয়ে আগ্রহ' : 'Sample Hosted Trip Interest'
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
                      >
                        <span>{t(UI_COPY.hostedTripsPage.requestInvitation, lang)}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <a
                        href={`${CONTACT_MAILTO}?subject=${encodeURIComponent(
                          `AURKO Trip Concept: ${t(trip.title, lang)}`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08658E] hover:text-[#111111] underline underline-offset-4 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t(UI_COPY.common.emailDirectly, lang)}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Expanded Rhythm, Inclusions, Exclusions & Practical Notes */}
                {isExpanded && (
                  <div className="mt-10 bg-[#F5ECD7]/75 border border-[#111111]/12 p-6 sm:p-8 lg:p-10 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {trip.itinerary.map((step) => (
                        <div
                          key={`${trip.id}-${step.day.en}`}
                          className="border-t-2 border-[#111111]/20 pt-4 space-y-1.5"
                        >
                          <div className="text-xs font-semibold text-[#C20A11]">
                            {t(step.day, lang)}
                          </div>
                          <h3 className="font-serif text-lg font-semibold text-[#111111]">
                            {t(step.title, lang)}
                          </h3>
                          <p className="text-sm text-[#111111]/78 leading-relaxed">
                            {t(step.detail, lang)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#111111]/12">
                      <div className="space-y-3">
                        <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#17782E]">
                          {t(UI_COPY.hostedTripsPage.inclusionsLabel, lang)}
                        </h3>
                        <ul className="space-y-2 text-sm text-[#111111]/82">
                          {trip.inclusions.map((inc) => (
                            <li key={inc.en} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#17782E] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{t(inc, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C20A11]">
                          {t(UI_COPY.hostedTripsPage.exclusionsLabel, lang)}
                        </h3>
                        <ul className="space-y-2 text-sm text-[#111111]/82">
                          {trip.exclusions.map((exc) => (
                            <li key={exc.en} className="flex items-start gap-2">
                              <Minus className="w-4 h-4 text-[#C20A11] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{t(exc, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#08658E]">
                          {t(UI_COPY.hostedTripsPage.practicalLabel, lang)}
                        </h3>
                        <p className="text-sm text-[#111111]/80 leading-relaxed">
                          {t(trip.practicalNotes, lang)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
