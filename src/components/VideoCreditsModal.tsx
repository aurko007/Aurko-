import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { Language } from '../types/travel';
import { VIDEO_CREDITS_REGISTRY } from '../data/heroFilmChapters';
import { UI_COPY, t } from '../data/translations';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { AurkoColorRule } from './AurkoMotifs';

interface VideoCreditsModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export const VideoCreditsModal: React.FC<VideoCreditsModalProps> = ({
  open,
  lang,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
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
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="video-credits-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/72 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-credits-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FFF8E9] text-[#111111] border border-[#111111]/18 shadow-2xl"
          >
            <AurkoColorRule className="h-1.5 w-full sticky top-0 z-20" />

            <div className="p-6 sm:p-9 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#111111]/12 pb-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#08658E]">
                    {t(UI_COPY.common.videoCreditsBtn, lang)}
                  </p>
                  <h2
                    id="video-credits-title"
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]"
                  >
                    {t(UI_COPY.creditsModal.title, lang)}
                  </h2>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t(UI_COPY.common.close, lang)}
                  className="w-10 h-10 shrink-0 inline-flex items-center justify-center bg-[#F5ECD7] border border-[#111111]/15 text-[#111111] hover:bg-[#111111] hover:text-[#FFF8E9] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-[#111111]/82 leading-relaxed">
                {t(UI_COPY.creditsModal.intro, lang)}
              </p>

              <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                {VIDEO_CREDITS_REGISTRY.map((entry, idx) => (
                  <article key={entry.id} className="py-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#111111]">
                        <span className="tabular-nums text-[#C20A11] mr-2">0{idx + 1}.</span>
                        {t(entry.chapterLabel, lang)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          entry.creatorVerified ? 'text-[#17782E]' : 'text-[#8A5300]'
                        }`}
                      >
                        {entry.creatorVerified ? (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {entry.creatorVerified
                            ? t(UI_COPY.creditsModal.verifiedFlag, lang)
                            : t(UI_COPY.creditsModal.pendingFlag, lang)}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-[#111111]">
                      {entry.title}
                    </h3>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#111111]/80 pt-1">
                      <div>
                        <dt className="inline font-semibold text-[#111111]">
                          {t(UI_COPY.creditsModal.creatorLabel, lang)}:{' '}
                        </dt>
                        <dd className="inline">{entry.creator}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#111111]">
                          {t(UI_COPY.creditsModal.licenseLabel, lang)}:{' '}
                        </dt>
                        <dd className="inline">{entry.license}</dd>
                      </div>
                    </dl>

                    <p className="text-xs text-[#111111]/75 leading-relaxed">
                      {t(entry.locationNote, lang)}
                    </p>

                    <a
                      href={entry.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08658E] hover:text-[#C20A11] transition-colors focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
                    >
                      <span>{t(UI_COPY.creditsModal.sourceLabel, lang)}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>

              <p className="text-[11px] text-[#111111]/68 leading-relaxed border-t border-[#111111]/10 pt-4">
                {lang === 'bn'
                  ? 'উপরোক্ত প্রতিটি ফুটেজ পেক্সেলস লাইসেন্সের অধীনে ব্যবহৃত। পেক্সেলস বা সংশ্লিষ্ট কোনো নির্মাতা অর্ক-কে অনুমোদন (endorse) করেন না।'
                  : 'All clips above are used under the Pexels License. Pexels and individual contributors do not endorse AURKO.'}{' '}
                <a
                  href="https://www.pexels.com/license/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#08658E] underline underline-offset-2 hover:text-[#C20A11]"
                >
                  pexels.com/license
                </a>
              </p>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#111111] text-[#FFF8E9] text-xs font-semibold hover:bg-[#F20D16] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
                >
                  {t(UI_COPY.common.close, lang)}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
