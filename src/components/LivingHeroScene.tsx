import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, BookOpen, Globe, Pause, Play } from 'lucide-react';
import { Destination, Language, PageRoute } from '../types/travel';
import { DESTINATIONS } from '../data/aurkoData';
import { HERO_FILM_CHAPTERS } from '../data/heroFilmChapters';
import { UI_COPY, t } from '../data/translations';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { AurkoColorRule } from './AurkoMotifs';

interface LivingHeroSceneProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onSelectDestination: (dest: Destination) => void;
  onCurateRoute?: (title: string, subject?: string) => void;
  onOpenCredits: () => void;
}

export const LivingHeroScene: React.FC<LivingHeroSceneProps> = ({
  lang,
  onToggleLang,
  onNavigate,
  onSelectDestination,
  onCurateRoute,
  onOpenCredits,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});
  const [videoReady, setVideoReady] = useState<Record<string, boolean>>({});

  const [saveData, setSaveData] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) setSaveData(true);
  }, []);

  const total = HERO_FILM_CHAPTERS.length;
  const nextIndex = (activeIndex + 1) % total;
  const activeChapter = HERO_FILM_CHAPTERS[activeIndex];
  const disableVideo = prefersReduced || saveData;
  const shouldPlay = isPlaying && !isTabHidden && !disableVideo;

  const advanceChapter = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
    setProgress(0);
  }, [total]);

  const selectChapter = useCallback((idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
    const target = HERO_FILM_CHAPTERS[idx];
    const vid = videoRefs.current[target.id];
    if (vid) {
      try {
        vid.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is loaded
      }
    }
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    HERO_FILM_CHAPTERS.forEach((chapter, idx) => {
      const vid = videoRefs.current[chapter.id];
      if (!vid) return;

      if (idx === activeIndex && shouldPlay && !videoErrors[chapter.id]) {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay blocked; poster stays visible and timer keeps sequence advancing
          });
        }
      } else {
        vid.pause();
        if (idx === nextIndex) {
          try {
            vid.currentTime = 0;
          } catch {
            // Ignore seek before metadata
          }
        }
      }
    });
  }, [activeIndex, nextIndex, shouldPlay, videoErrors]);

  useEffect(() => {
    if (!shouldPlay) return;
    const durationMs = activeChapter.durationSec * 1000;
    const startTime = performance.now() - progress * durationMs;
    let rafId = 0;

    const tick = (now: number) => {
      const vid = videoRefs.current[activeChapter.id];
      const useVideoClock =
        vid &&
        !videoErrors[activeChapter.id] &&
        !vid.paused &&
        Number.isFinite(vid.duration) &&
        vid.duration > 0;

      if (useVideoClock) {
        const pct = Math.min(1, vid.currentTime / vid.duration);
        setProgress(pct);
      } else {
        const pct = Math.min(1, (now - startTime) / durationMs);
        setProgress(pct);
        if (pct >= 1) {
          advanceChapter();
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeChapter.id, activeChapter.durationSec, shouldPlay, advanceChapter, videoErrors]);

  const handlePrimaryCta = () => {
    if (activeChapter.targetDestinationId) {
      const dest = DESTINATIONS.find((d) => d.id === activeChapter.targetDestinationId);
      if (dest) {
        onSelectDestination(dest);
        return;
      }
    }
    if (activeChapter.curateTitle && onCurateRoute) {
      onCurateRoute(
        t(activeChapter.curateTitle, lang),
        lang === 'bn' ? 'গন্তব্য নিয়ে প্রশ্ন' : 'General Destination Question'
      );
      return;
    }
    onNavigate('destinations');
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  // Mount only active video and immediately following clip to conserve mobile bandwidth
  const mountedIndices = new Set([activeIndex, nextIndex]);

  return (
    <section
      aria-label={t(UI_COPY.hero.ariaLabel, lang)}
      className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] flex flex-col justify-between overflow-hidden bg-[#111111] text-[#FFF8E9]"
    >
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {HERO_FILM_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          const isMounted = mountedIndices.has(idx);
          const hasError = Boolean(videoErrors[chapter.id]);
          const isLoaded = Boolean(videoReady[chapter.id]);

          if (!isMounted && !isActive) return null;

          return (
            <div
              key={chapter.id}
              style={{
                opacity: isActive ? 1 : 0,
                transitionProperty: 'opacity, transform',
                transitionDuration: prefersReduced ? '150ms' : '1100ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                transform: isActive ? 'scale(1)' : 'scale(1.025)',
                zIndex: isActive ? 2 : 1,
              }}
              className="absolute inset-0 will-change-[opacity,transform]"
            >
              <img
                src={hasError ? chapter.fallbackSrc : chapter.posterSrc}
                alt=""
                referrerPolicy="no-referrer"
                loading={isActive ? 'eager' : 'lazy'}
                style={{ objectPosition: chapter.objectPosition }}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {!disableVideo && !hasError && (
                <video
                  ref={(el) => {
                    videoRefs.current[chapter.id] = el;
                  }}
                  src={chapter.videoSrc}
                  poster={chapter.posterSrc}
                  muted
                  playsInline
                  preload={isActive ? 'auto' : 'metadata'}
                  autoPlay={isActive && shouldPlay}
                  onCanPlay={() =>
                    setVideoReady((prev) => (prev[chapter.id] ? prev : { ...prev, [chapter.id]: true }))
                  }
                  onEnded={() => {
                    if (isActive && shouldPlay) {
                      advanceChapter();
                    }
                  }}
                  onError={() =>
                    setVideoErrors((prev) => ({ ...prev, [chapter.id]: true }))
                  }
                  style={{
                    objectPosition: chapter.objectPosition,
                    opacity: isLoaded ? 1 : 0,
                    transition: 'opacity 500ms ease',
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
            </div>
          );
        })}

        {/* Restrained gradient scrim so moving footage remains the hero while text stays crisp over bright lakes */}
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-[#111111]/88 via-[#111111]/28 via-48% to-[#111111]/22" />
      </div>

      {/* Top utility row: quiet scene index, play/pause, EN/বাংলা */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-10 pt-4 flex flex-nowrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 bg-[#FFF8E9]/94 text-[#111111] px-2.5 sm:px-3 py-1.5 border border-[#111111]/10 text-xs min-w-0">
          <AurkoColorRule className="hidden sm:grid h-1 w-5 shrink-0" />
          <span className="font-semibold tabular-nums shrink-0">
            {lang === 'bn' ? activeChapter.indexLabelBn : activeChapter.indexLabel}
          </span>
          <span aria-hidden="true" className="text-[#111111]/35 shrink-0">·</span>
          <span className="font-medium text-[#111111] whitespace-nowrap truncate">
            {t(activeChapter.label, lang)}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!disableVideo && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={!isPlaying}
              aria-label={
                isPlaying
                  ? t(UI_COPY.hero.pauseAria, lang)
                  : t(UI_COPY.hero.playAria, lang)
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF8E9]/94 hover:bg-[#FFF8E9] text-[#111111] border border-[#111111]/10 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 text-[#F20D16]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isPlaying ? t(UI_COPY.hero.pause, lang) : t(UI_COPY.hero.play, lang)}
              </span>
            </button>
          )}

          <div
            role="group"
            aria-label={t(UI_COPY.common.langSwitchLabel, lang)}
            className="inline-flex items-center gap-0.5 border border-[#111111]/10 bg-[#FFF8E9]/94 text-[#111111] p-0.5"
          >
            <Globe className="w-3.5 h-3.5 text-[#08658E] ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2 ${
                lang === 'en' ? 'bg-[#111111] text-[#FFF8E9]' : 'text-[#111111]/80 hover:text-[#111111]'
              }`}
            >
              {t(UI_COPY.common.enLabel, lang)}
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2 ${
                lang === 'bn' ? 'bg-[#111111] text-[#FFF8E9]' : 'text-[#111111]/80 hover:text-[#111111]'
              }`}
            >
              {t(UI_COPY.common.bnLabel, lang)}
            </button>
          </div>
        </div>
      </div>

      {/* Synchronized chapter storytelling */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-10 mt-auto pt-36 sm:pt-40 md:pt-20 pb-6 sm:pb-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeChapter.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0.12 : 0.42, ease: EDITORIAL_EASE }}
            className="w-full lg:max-w-[580px] space-y-3 sm:space-y-4"
            aria-live="polite"
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#FFF8E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
              <span
                className="inline-block w-6 h-[3px]"
                style={{ backgroundColor: activeChapter.accentHex }}
                aria-hidden="true"
              />
              <span>{t(activeChapter.regionLine, lang)}</span>
            </div>

            <h1 className="font-serif text-[2.15rem] sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] text-[#FFF8E9]">
              {t(activeChapter.headline, lang)}
            </h1>

            <p className="text-sm sm:text-base text-[#F5ECD7] font-normal leading-relaxed max-w-md">
              {t(activeChapter.description, lang)}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="group inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-[#F20D16] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-2"
              >
                <span>{t(activeChapter.ctaLabel, lang)}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('journal');
                  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-[#FFF8E9] text-[#111111] text-sm font-semibold hover:bg-[#F5ECD7] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-2"
              >
                <BookOpen className="w-4 h-4 text-[#08658E]" aria-hidden="true" />
                <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom chapter bar + subtle footage credits trigger */}
      <div className="relative z-10 w-full bg-[#111111]/82 backdrop-blur-sm border-t border-[#FFF8E9]/14">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
          <nav
            aria-label={t(UI_COPY.hero.chaptersAria, lang)}
            className="grid grid-cols-5 gap-2.5 sm:gap-4 w-full sm:max-w-[640px]"
          >
            {HERO_FILM_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              const fillRatio = isActive ? progress : isPast ? 1 : 0;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => selectChapter(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex flex-col items-start gap-1.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-2 py-0.5"
                >
                  <span className="block w-full h-[2px] bg-[#FFF8E9]/22 overflow-hidden">
                    <span
                      className="block h-full origin-left transition-transform duration-100 ease-linear"
                      style={{
                        backgroundColor: isActive ? chapter.accentHex : '#FFF8E9',
                        transform: `scaleX(${fillRatio})`,
                        opacity: isActive ? 1 : 0.65,
                      }}
                    />
                  </span>
                  <span
                    className={`flex items-center gap-1.5 text-[11px] font-medium truncate w-full transition-colors ${
                      isActive ? 'text-[#FFF8E9]' : 'text-[#FFF8E9]/62 group-hover:text-[#FFF8E9]/95'
                    }`}
                  >
                    <span className="tabular-nums">
                      {lang === 'bn' ? chapter.indexLabelBn : chapter.indexLabel}
                    </span>
                    <span className="hidden sm:inline truncate">{t(chapter.label, lang)}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 text-[11px]">
            <button
              type="button"
              onClick={onOpenCredits}
              className="text-[#FFF8E9]/72 hover:text-[#FFB52E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
            >
              {t(UI_COPY.hero.creditsShort, lang)}
            </button>

            <button
              type="button"
              onClick={() =>
                window.scrollBy({
                  top: window.innerHeight * 0.88,
                  behavior: prefersReduced ? 'auto' : 'smooth',
                })
              }
              className="hidden sm:inline-flex items-center gap-2 font-medium text-[#FFF8E9]/90 hover:text-[#FFB52E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-4"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#FFB52E]" aria-hidden="true" />
              <span>{t(UI_COPY.hero.scrollHint, lang)}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
