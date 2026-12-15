import React, { useEffect } from 'react';
import { ArrowRight, Calendar, Compass, Clock, X } from 'lucide-react';
import { Destination, Language } from '../types/travel';
import { UI_COPY, t } from '../data/translations';
import { SafeMedia } from './SafeMedia';

interface DestinationModalProps {
  destination: Destination | null;
  lang: Language;
  onClose: () => void;
  onCurateRoute: (destinationTitle: string) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  lang,
  onClose,
  onCurateRoute,
}) => {
  useEffect(() => {
    if (!destination) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B192C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF8F3] text-[#111C2D] border border-[#0B192C]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dossier"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 bg-[#0B192C]/80 text-[#FBF8F3] hover:bg-[#0B192C] transition-colors cursor-pointer"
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
            <div className="space-y-2 border-b border-[#0B192C]/12 pb-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#0B192C]/65">
                <span>{t(destination.regionLabel, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{t(destination.country, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{destination.coordinates}</span>
              </div>
              <h2 id="dossier-title" className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                {t(destination.title, lang)}
              </h2>
              <p className="text-sm sm:text-base text-[#0B192C]/75">
                {t(destination.subtitle, lang)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[#0B192C]/55">
                  <Calendar className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{lang === 'en' ? 'Best Season' : 'সেরা মৌসুম'}</span>
                </div>
                <p className="font-medium text-sm text-[#0B192C] tabular-nums">
                  {t(destination.bestSeason, lang)}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[#0B192C]/55">
                  <Clock className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{lang === 'en' ? 'Ideal Window' : 'উপযুক্ত সময়কাল'}</span>
                </div>
                <p className="font-medium text-sm text-[#0B192C] tabular-nums">
                  {t(destination.idealDuration, lang)}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[#0B192C]/55">
                  <Compass className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{lang === 'en' ? 'Travel Pace' : 'ভ্রমণের গতি'}</span>
                </div>
                <p className="font-medium text-sm text-[#0B192C]">
                  {t(destination.pace, lang)}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#0B192C]/85">
              <p>{t(destination.summary, lang)}</p>
              <p className="text-sm text-[#0B192C]/70 italic font-serif text-base">
                {t(destination.editorialNote, lang)}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#0B192C]/12">
              <h3 className="text-xs font-medium tracking-wider uppercase text-[#0B192C]/60">
                {lang === 'en' ? 'Signature Moments' : 'বিশেষ অভিজ্ঞতাসমূহ'}
              </h3>
              <ul className="space-y-2">
                {destination.highlights.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#0B192C]/85 flex items-start gap-2.5">
                    <span className="text-[#C49A45] font-serif font-semibold tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B192C]/12">
              <button
                type="button"
                onClick={() => onCurateRoute(t(destination.title, lang))}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B192C] text-[#FBF8F3] text-sm font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.destinationsPage.curateRoute, lang)}</span>
                <ArrowRight className="w-4 h-4 text-[#C49A45]" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-sm text-[#0B192C]/70 hover:text-[#0B192C] px-3 py-2 cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
