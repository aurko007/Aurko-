import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, ArrowRight, Calendar, Clock, Compass, Mail, X } from 'lucide-react';
import { Destination, Language, PageRoute } from '../types/travel';
import { CONTACT_MAILTO, UI_COPY, t } from '../data/translations';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { SafeMedia } from './SafeMedia';
import { AurkoColorRule } from './AurkoMotifs';

interface DestinationModalProps {
  destination: Destination | null;
  lang: Language;
  onClose: () => void;
  onCurateRoute: (destinationTitle: string) => void;
  onNavigate?: (page: PageRoute) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  lang,
  onClose,
  onCurateRoute,
  onNavigate,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!destination) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, [destination, onClose]);

  return (
    <AnimatePresence>
      {destination && (
        <motion.div
          key={destination.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/72 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFF8E9] text-[#111111] border border-[#111111]/18 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AurkoColorRule className="h-1.5 w-full sticky top-0 z-30" />

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t(UI_COPY.destinationsPage.closeDossierAria, lang)}
              className="absolute top-5 right-4 z-40 inline-flex items-center justify-center w-10 h-10 bg-[#111111] text-[#FFF8E9] hover:bg-[#F20D16] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 min-h-[260px]">
                <SafeMedia
                  src={destination.image}
                  alt={t(destination.title, lang)}
                  plateVariant={destination.plateVariant}
                  coordinates={destination.coordinates}
                  aspectClass="h-full min-h-[260px] lg:min-h-full"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-9 space-y-6">
                <div className="space-y-2 border-b border-[#111111]/12 pb-5 pr-12 lg:pr-10">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/72 font-medium">
                    <span className="text-[#08658E] font-semibold">
                      {t(destination.regionLabel, lang)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t(destination.country, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{destination.coordinates}</span>
                  </div>
                  <h2
                    id="dossier-title"
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]"
                  >
                    {t(destination.title, lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-[#111111]/78">
                    {t(destination.subtitle, lang)}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1 text-xs">
                  <div className="space-y-1">
                    <dt className="flex items-center gap-1.5 text-[#111111]/65 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#C20A11]" aria-hidden="true" />
                      <span>{t(UI_COPY.destinationsPage.bestSeasonLabel, lang)}</span>
                    </dt>
                    <dd className="font-semibold text-sm text-[#111111] tabular-nums">
                      {t(destination.bestSeason, lang)}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="flex items-center gap-1.5 text-[#111111]/65 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#17782E]" aria-hidden="true" />
                      <span>{t(UI_COPY.destinationsPage.idealWindowLabel, lang)}</span>
                    </dt>
                    <dd className="font-semibold text-sm text-[#111111] tabular-nums">
                      {t(destination.idealDuration, lang)}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="flex items-center gap-1.5 text-[#111111]/65 font-medium">
                      <Compass className="w-3.5 h-3.5 text-[#08658E]" aria-hidden="true" />
                      <span>{t(UI_COPY.destinationsPage.paceLabel, lang)}</span>
                    </dt>
                    <dd className="font-semibold text-sm text-[#111111]">
                      {t(destination.pace, lang)}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#111111]/86">
                  <p>{t(destination.summary, lang)}</p>
                  <p className="text-[#111111]/78 italic font-serif text-base">
                    {t(destination.editorialNote, lang)}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#111111]/12">
                  <h3 className="text-xs font-semibold text-[#111111]/70">
                    {t(UI_COPY.destinationsPage.highlightsLabel, lang)}
                  </h3>
                  <ul className="space-y-2">
                    {destination.highlights.map((item, idx) => (
                      <li key={idx} className="text-sm text-[#111111]/86 flex items-start gap-2.5">
                        <span className="text-[#C20A11] font-serif font-bold tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{t(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#F5ECD7] border border-[#111111]/12 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-[#8A5300] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 text-xs sm:text-sm">
                    <p className="font-semibold text-[#111111]">
                      {t(UI_COPY.destinationsPage.considerationsLabel, lang)}
                    </p>
                    <p className="text-[#111111]/80 leading-relaxed">
                      {t(destination.considerations, lang)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 pt-2 border-t border-[#111111]/12 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#08658E]">
                      {t(UI_COPY.destinationsPage.transportOptionsLabel, lang)}
                    </h3>
                    <p className="text-[#111111]/82 leading-relaxed">
                      {t(destination.transportOptions, lang)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#17782E]">
                      {t(UI_COPY.destinationsPage.responsibleLabel, lang)}
                    </h3>
                    <p className="text-[#111111]/82 leading-relaxed">
                      {t(destination.responsibleTourism, lang)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8A5300]">
                      {t(UI_COPY.destinationsPage.visitorInfoLabel, lang)}
                    </h3>
                    <p className="text-[#111111]/82 leading-relaxed">
                      {t(destination.visitorInfo, lang)}
                    </p>
                  </div>
                </div>

                {onNavigate && (
                  <div className="pt-3 border-t border-[#111111]/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                    <span className="text-[#111111]/60 font-medium">
                      {lang === 'bn' ? 'পরবর্তী ধাপ:' : 'Keep exploring:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('journal')}
                      className="text-[#08658E] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                    >
                      {lang === 'bn' ? 'ভ্রমণ জার্নাল' : 'Read the Journal'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('stays-flights')}
                      className="text-[#08658E] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                    >
                      {lang === 'bn' ? 'থাকা ও ফ্লাইট সহায়িকা' : 'Stays & Flights guide'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('hosted-trips')}
                      className="text-[#08658E] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                    >
                      {lang === 'bn' ? 'নমুনা দলগত সূচি' : 'Sample trip concepts'}
                    </button>
                  </div>
                )}

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/12">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onCurateRoute(t(destination.title, lang))}
                      className="group/btn inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#F20D16] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
                    >
                      <span>{t(UI_COPY.destinationsPage.curateRoute, lang)}</span>
                      <ArrowRight className="w-4 h-4 text-[#FFB52E] transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                    <a
                      href={`${CONTACT_MAILTO}?subject=${encodeURIComponent(
                        `AURKO: ${t(destination.title, lang)}`
                      )}`}
                      className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#111111]/20 text-[#111111] text-sm font-semibold hover:border-[#111111] transition-colors focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
                    >
                      <Mail className="w-4 h-4 text-[#08658E]" aria-hidden="true" />
                      <span>{t(UI_COPY.common.emailDirectly, lang)}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-sm text-[#111111]/72 hover:text-[#111111] px-3 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
                  >
                    {t(UI_COPY.common.close, lang)}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
