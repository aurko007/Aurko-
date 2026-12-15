import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Globe, Info, Users } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Destination, JournalArticle, Language, PageRoute } from '../types/travel';
import { DESTINATIONS, HOSTED_TRIPS, JOURNAL_ARTICLES } from '../data/aurkoData';
import {
  ARTISAN_COURTYARD_IMAGE,
  AVIATION_WING_IMAGE,
  HERO_IMAGE,
  JOURNAL_DESK_IMAGE,
  RAVELLO_AMALFI_IMAGE,
  UI_COPY,
  t,
} from '../data/translations';
import { EditorialReveal, MaskReveal, ParallaxPhoto } from '../components/MotionPrimitives';
import { InteractiveJourneyMap } from '../components/InteractiveJourneyMap';
import { AurkoMark } from '../components/AurkoMark';

interface HomePageProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onSelectDestination: (dest: Destination) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onCurateRoute: (title: string, subject?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onToggleLang,
  onNavigate,
  onSelectDestination,
  onSelectArticle,
  onCurateRoute,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroScroll, [0, 1], prefersReduced ? [0, 0] : [0, 90]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], prefersReduced ? [1, 1] : [1, 0.35]);

  const [heroSpotId, setHeroSpotId] = useState<string>(DESTINATIONS[0].id);
  const [activeHostedIdx, setActiveHostedIdx] = useState(0);

  const heroDest = DESTINATIONS.find((d) => d.id === heroSpotId) ?? DESTINATIONS[0];
  const sundarbans = DESTINATIONS[0];
  const udaipur = DESTINATIONS[1];
  const kyoto = DESTINATIONS[2];
  const activeHosted = HOSTED_TRIPS[activeHostedIdx] ?? HOSTED_TRIPS[0];
  const [leadJournal, secondJournal, thirdJournal] = JOURNAL_ARTICLES;

  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FBF8F3] text-[#111C2D]">
      {/* =====================================================================
          1. FULL-VIEWPORT CINEMATIC HERO
         ===================================================================== */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-between bg-[#0B192C] text-[#FBF8F3] overflow-hidden -mt-16 md:-mt-20 pt-24 md:pt-28"
      >
        {/* Parallax Hero Backdrop */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={HERO_IMAGE}
            alt={t(UI_COPY.hero.headline, lang)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105"
          />
        </motion.div>

        {/* Atmospheric Scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/65 via-[#0B192C]/35 to-[#0B192C]/92"
          aria-hidden="true"
        />

        {/* Hero Top Atmospheric Utility Strip */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-10 pt-3 flex items-center justify-between gap-4 text-xs text-[#FBF8F3]/80">
          <span className="tracking-[0.2em] uppercase text-[#C49A45] font-medium">
            {t(UI_COPY.hero.kicker, lang)}
          </span>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-2 shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#C49A45]" aria-hidden="true" />
            <div className="inline-flex border border-[#FBF8F3]/25 bg-[#0B192C]/50 backdrop-blur-sm p-0.5">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                  lang === 'en' ? 'bg-[#C49A45] text-[#0B192C]' : 'text-[#FBF8F3]/80 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('bn')}
                className={`px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                  lang === 'bn' ? 'bg-[#C49A45] text-[#0B192C]' : 'text-[#FBF8F3]/80 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>

        {/* Center Editorial Headline + Primary Discovery Action */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-10 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-6"
            >
              <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[5.25rem] font-medium leading-[1.01] tracking-[-0.015em] text-[#FBF8F3]">
                {t(UI_COPY.hero.headline, lang)}
              </h1>

              <p className="text-base sm:text-lg text-[#FBF8F3]/82 leading-relaxed max-w-2xl">
                {t(UI_COPY.hero.subheadline, lang)}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => go('destinations')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C49A45] text-[#0B192C] text-sm font-medium tracking-wide hover:bg-[#D7B263] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => go('journal')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#FBF8F3]/90 hover:text-[#C49A45] transition-colors py-2 border-b border-[#FBF8F3]/35 hover:border-[#C49A45] whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
                </button>
              </div>
            </motion.div>

            {/* Interactive Destination Vignette Switcher on Hero */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 bg-[#0B192C]/78 backdrop-blur-md border border-[#FBF8F3]/18 p-4 space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#C49A45]">
                <span>{lang === 'en' ? 'Quick Territory Focus' : 'দ্রুত গন্তব্য নির্বাচন'}</span>
                <span className="tabular-nums text-[#FBF8F3]/60">{heroDest.coordinates}</span>
              </div>

              <div
                onClick={() => onSelectDestination(heroDest)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDestination(heroDest);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group flex items-center gap-4 cursor-pointer"
              >
                <div className="w-24 h-20 shrink-0 overflow-hidden bg-[#10243E]">
                  {heroDest.image && (
                    <img
                      src={heroDest.image}
                      alt={t(heroDest.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs text-[#FBF8F3]/65">
                    {t(heroDest.regionLabel, lang)} · {t(heroDest.bestSeason, lang)}
                  </p>
                  <p className="font-serif text-xl text-[#FBF8F3] group-hover:text-[#C49A45] transition-colors truncate">
                    {t(heroDest.title, lang)}
                  </p>
                  <p className="inline-flex items-center gap-1 text-xs text-[#C49A45]">
                    <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#FBF8F3]/12 flex items-center justify-between gap-1 overflow-x-auto">
                {DESTINATIONS.slice(0, 4).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setHeroSpotId(d.id)}
                    className={`px-2 py-1 text-[11px] whitespace-nowrap cursor-pointer transition-colors ${
                      d.id === heroSpotId
                        ? 'text-[#0B192C] bg-[#C49A45] font-medium'
                        : 'text-[#FBF8F3]/70 hover:text-[#FBF8F3]'
                    }`}
                  >
                    {t(d.title, lang).split(' ')[0]}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero Footer Hairline */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-10 pb-6 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#FBF8F3]/55">
          <span>{t(UI_COPY.hero.scrollHint, lang)}</span>
          <span className="hidden sm:inline">21°56′N — 40°39′N</span>
        </div>
      </section>

      {/* =====================================================================
          2. EDITORIAL DESTINATION STORYTELLING (Asymmetric Magazine Features)
         ===================================================================== */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-24 md:py-32 space-y-28">
        {/* Section Intro */}
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#0B192C]/12">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
              {lang === 'en' ? 'Chapter I · Territory Stories' : 'অধ্যায় ১ · গন্তব্যের গল্প'}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#0B192C] leading-[1.05]">
              {t(UI_COPY.home.destinationsHeading, lang)}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-4">
            <p className="text-sm sm:text-base text-[#0B192C]/75 leading-relaxed lg:text-right">
              {t(UI_COPY.home.destinationsIntro, lang)}
            </p>
            <button
              type="button"
              onClick={() => go('destinations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] border-b border-[#0B192C]/35 hover:border-[#9B7528] hover:text-[#9B7528] pb-1 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t(UI_COPY.home.viewAllDestinations, lang)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </EditorialReveal>

        {/* Feature 01: Sundarbans — Large Wide Photo + Overlapping Ivory Editorial Panel */}
        <article className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <MaskReveal className="lg:col-span-8">
            <div
              onClick={() => onSelectDestination(sundarbans)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDestination(sundarbans);
                }
              }}
              className="group cursor-pointer relative aspect-[16/10] overflow-hidden"
            >
              <ParallaxPhoto
                src={sundarbans.image!}
                alt={t(sundarbans.title, lang)}
                className="w-full h-full"
              />
              <span className="absolute bottom-4 left-5 text-[11px] tracking-[0.18em] uppercase text-[#FBF8F3]/85 bg-[#0B192C]/65 backdrop-blur-sm px-3 py-1.5 tabular-nums">
                {sundarbans.coordinates} · {t(sundarbans.regionLabel, lang)}
              </span>
            </div>
          </MaskReveal>

          <EditorialReveal
            delay={0.12}
            className="lg:col-span-5 lg:-ml-20 relative z-10 bg-[#F4EFE5] p-8 sm:p-12 mt-6 lg:mt-0 space-y-5 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs text-[#9B7528] font-medium">
              <span className="font-serif text-2xl tabular-nums">01</span>
              <span>
                {t(sundarbans.bestSeason, lang)} · {t(sundarbans.idealDuration, lang)}
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight">
              {t(sundarbans.title, lang)}
            </h3>
            <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
              {t(sundarbans.summary, lang)}
            </p>
            <p className="font-serif italic text-base text-[#0B192C]/70 pt-2 border-t border-[#0B192C]/12">
              {t(sundarbans.editorialNote, lang)}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectDestination(sundarbans)}
                className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#0B192C] hover:text-[#9B7528] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                <ArrowRight className="w-4 h-4 text-[#C49A45]" />
              </button>
            </div>
          </EditorialReveal>
        </article>

        {/* Feature 02: Udaipur — Asymmetric Left Editorial + Overlapping Dual Photograph Collage */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <EditorialReveal className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <div className="flex items-center gap-3 text-xs text-[#9B7528] font-medium">
              <span className="font-serif text-2xl tabular-nums">02</span>
              <span aria-hidden="true">/</span>
              <span>
                {t(udaipur.regionLabel, lang)} · {t(udaipur.bestSeason, lang)}
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight">
              {t(udaipur.title, lang)}
            </h3>
            <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
              {t(udaipur.summary, lang)}
            </p>
            <p className="font-serif italic text-base text-[#0B192C]/70 pt-3 border-t border-[#0B192C]/12">
              {t(udaipur.editorialNote, lang)}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onSelectDestination(udaipur)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C49A45]" />
              </button>
              <span className="text-xs text-[#0B192C]/55 tabular-nums">{udaipur.coordinates}</span>
            </div>
          </EditorialReveal>

          <div className="lg:col-span-7 order-1 lg:order-2 relative pb-12 sm:pb-16">
            <MaskReveal>
              <div
                onClick={() => onSelectDestination(udaipur)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDestination(udaipur);
                  }
                }}
                className="cursor-pointer aspect-[4/3] w-full lg:w-[88%] ml-auto overflow-hidden"
              >
                <ParallaxPhoto
                  src={udaipur.image!}
                  alt={t(udaipur.title, lang)}
                  className="w-full h-full"
                  speed={30}
                />
              </div>
            </MaskReveal>

            {/* Overlapping Secondary Detail Frame */}
            <EditorialReveal
              delay={0.18}
              className="hidden sm:block absolute bottom-0 left-0 w-44 md:w-56 aspect-[3/4] border-8 border-[#FBF8F3] shadow-xl overflow-hidden bg-[#10243E]"
            >
              <img
                src={ARTISAN_COURTYARD_IMAGE}
                alt={lang === 'en' ? 'Rajasthani courtyard craft' : 'রাজস্থানী কারুশিল্প ও স্থাপত্য'}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </EditorialReveal>
          </div>
        </article>

        {/* Feature 03: Kyoto & Uji — Diptych Editorial Composition */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          <MaskReveal className="lg:col-span-7">
            <div
              onClick={() => onSelectDestination(kyoto)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDestination(kyoto);
                }
              }}
              className="cursor-pointer aspect-[4/3] overflow-hidden"
            >
              <ParallaxPhoto
                src={kyoto.image!}
                alt={t(kyoto.title, lang)}
                className="w-full h-full"
                speed={32}
              />
            </div>
          </MaskReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-5 space-y-6 lg:pt-8">
            <div className="flex items-center justify-between text-xs text-[#9B7528] font-medium border-b border-[#0B192C]/12 pb-3">
              <span className="font-serif text-2xl tabular-nums">03</span>
              <span>
                {t(kyoto.regionLabel, lang)} · {t(kyoto.bestSeason, lang)}
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight">
              {t(kyoto.title, lang)}
            </h3>
            <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
              {t(kyoto.summary, lang)}
            </p>
            <p className="text-xs sm:text-sm text-[#0B192C]/65 leading-relaxed">
              {t(kyoto.editorialNote, lang)}
            </p>
            <button
              type="button"
              onClick={() => onSelectDestination(kyoto)}
              className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-medium text-[#0B192C] hover:text-[#9B7528] transition-colors cursor-pointer"
            >
              <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
              <ArrowRight className="w-4 h-4 text-[#C49A45]" />
            </button>
          </EditorialReveal>
        </article>
      </section>

      {/* =====================================================================
          3. INTERACTIVE JOURNEY MAP
         ===================================================================== */}
      <InteractiveJourneyMap
        lang={lang}
        onSelectDestination={onSelectDestination}
        onCurateRoute={(title) => onCurateRoute(title, 'Bespoke Private Journey')}
      />

      {/* =====================================================================
          4. SIGNATURE JOURNEYS (Hosted Trips Feature)
         ===================================================================== */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-24 md:py-32 space-y-12">
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
              {t(UI_COPY.home.hostedSpotlightKicker, lang)}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#0B192C]">
              {t(UI_COPY.home.hostedSpotlightTitle, lang)}
            </h2>
            <p className="text-base text-[#0B192C]/75 leading-relaxed">
              {t(UI_COPY.home.hostedSpotlightBody, lang)}
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 bg-[#F4EFE5] p-1 border border-[#0B192C]/10">
            {HOSTED_TRIPS.map((trip, idx) => (
              <button
                key={trip.id}
                type="button"
                onClick={() => setActiveHostedIdx(idx)}
                className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  idx === activeHostedIdx
                    ? 'bg-[#0B192C] text-[#FBF8F3]'
                    : 'text-[#0B192C]/75 hover:text-[#0B192C]'
                }`}
              >
                0{idx + 1}. {t(trip.title, lang).split(':')[0]}
              </button>
            ))}
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#F4EFE5]">
          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[480px] overflow-hidden">
            {activeHosted.image && (
              <motion.img
                key={activeHosted.image}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0.5, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55 }}
                src={activeHosted.image}
                alt={t(activeHosted.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#9B7528] font-medium">
                <span className="tabular-nums">{t(activeHosted.season, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t(activeHosted.groupSize, lang)}</span>
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight">
                {t(activeHosted.title, lang)}
              </h3>

              <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed">
                {t(activeHosted.overview, lang)}
              </p>

              <div className="pt-4 border-t border-[#0B192C]/12 space-y-2 text-xs text-[#0B192C]/70">
                <p>
                  <strong className="text-[#0B192C] font-medium">
                    {lang === 'en' ? 'Lead Hosts: ' : 'সঞ্চালনায়: '}
                  </strong>
                  {t(activeHosted.leadHost, lang)}
                </p>
                <p>{t(activeHosted.hostRole, lang)}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  onCurateRoute(t(activeHosted.title, lang), 'Hosted Small-Group Trip')
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t(UI_COPY.hostedTripsPage.requestInvitation, lang)}</span>
                <ArrowRight className="w-4 h-4 text-[#C49A45]" />
              </button>

              <button
                type="button"
                onClick={() => go('hosted-trips')}
                className="text-xs font-medium text-[#0B192C] border-b border-[#0B192C]/35 hover:border-[#9B7528] hover:text-[#9B7528] py-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t(UI_COPY.home.exploreHostedCta, lang)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. TRAVEL JOURNAL (Varied Image Proportions & Magazine Spread)
         ===================================================================== */}
      <section className="bg-[#F4EFE5] border-y border-[#0B192C]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-24 md:py-32 space-y-14">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#0B192C]/12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
                {lang === 'en' ? 'Chapter III · Dispatches' : 'অধ্যায় ৩ · ভ্রমণ-কথা'}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#0B192C]">
                {t(UI_COPY.home.journalSectionTitle, lang)}
              </h2>
              <p className="text-base text-[#0B192C]/75 leading-relaxed">
                {t(UI_COPY.home.journalSectionIntro, lang)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => go('journal')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] border-b border-[#0B192C]/35 hover:border-[#9B7528] hover:text-[#9B7528] pb-1 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t(UI_COPY.home.readMoreJournal, lang)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Lead Essay (7 cols) */}
            <article
              onClick={() => onSelectArticle(leadJournal)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectArticle(leadJournal);
                }
              }}
              tabIndex={0}
              role="button"
              className="lg:col-span-7 group cursor-pointer space-y-5 focus-visible:outline-2 focus-visible:outline-[#C49A45]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#10243E]">
                {leadJournal.image && (
                  <img
                    src={leadJournal.image}
                    alt={t(leadJournal.title, lang)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B7528]">
                  <span>{t(leadJournal.kicker, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(leadJournal.readTime, lang)}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] group-hover:text-[#9B7528] transition-colors">
                  {t(leadJournal.title, lang)}
                </h3>
                <p className="text-sm sm:text-base text-[#0B192C]/75 leading-relaxed">
                  {t(leadJournal.excerpt, lang)}
                </p>
              </div>
            </article>

            {/* Staggered Vertical & Landscape Column (5 cols) */}
            <div className="lg:col-span-5 space-y-10">
              {[secondJournal, thirdJournal].map((article, idx) => (
                <article
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(article);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className="group cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-8 first:pt-0 border-t first:border-t-0 border-[#0B192C]/12 focus-visible:outline-2 focus-visible:outline-[#C49A45]"
                >
                  <div
                    className={`sm:col-span-5 overflow-hidden bg-[#10243E] ${
                      idx === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'
                    }`}
                  >
                    {article.image && (
                      <img
                        src={article.image}
                        alt={t(article.title, lang)}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <p className="text-xs text-[#0B192C]/60">
                      {t(article.kicker, lang)} · {t(article.readTime, lang)}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B192C] group-hover:text-[#9B7528] transition-colors">
                      {t(article.title, lang)}
                    </h3>
                    <p className="text-sm text-[#0B192C]/75 leading-relaxed line-clamp-2">
                      {t(article.excerpt, lang)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. STAYS & AVIATION DISCOVERY TEASER
         ===================================================================== */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-24 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[4/3] overflow-hidden bg-[#0B192C]">
              <img
                src={AVIATION_WING_IMAGE}
                alt={lang === 'en' ? 'Twilight flight over Himalayas' : 'গোধূলি আকাশে হিমালয়'}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 aspect-[3/4] overflow-hidden bg-[#0B192C]">
              <img
                src={RAVELLO_AMALFI_IMAGE}
                alt={lang === 'en' ? 'Ravello cliffside terrace' : 'রাভেলো উপকূলীয় বারান্দা'}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <EditorialReveal className="lg:col-span-6 space-y-5 lg:pl-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
              {lang === 'en' ? 'Sanctuaries & Air Corridors' : 'আবাস ও আকাশপথ নির্দেশিকা'}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0B192C] leading-[1.08]">
              {t(UI_COPY.staysFlightsPage.title, lang)}
            </h2>
            <p className="text-base text-[#0B192C]/75 leading-relaxed">
              {t(UI_COPY.staysFlightsPage.subtitle, lang)}
            </p>
            <div className="p-4 bg-[#F4EFE5] flex items-start gap-3 text-xs text-[#0B192C]/75">
              <Info className="w-4 h-4 text-[#9B7528] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t(UI_COPY.staysFlightsPage.advisoryBanner, lang)}</span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => go('stays-flights')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.nav.staysFlights, lang)}</span>
                <ArrowRight className="w-4 h-4 text-[#C49A45]" />
              </button>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* =====================================================================
          7. ABOUT AURKO & CLOSING INVITATION
         ===================================================================== */}
      <section className="bg-[#0B192C] text-[#FBF8F3]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-24 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <MaskReveal>
              <div className="aspect-[3/4] max-w-md mx-auto overflow-hidden">
                <img
                  src={JOURNAL_DESK_IMAGE}
                  alt={t(UI_COPY.home.philosophyTitle, lang)}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </MaskReveal>
          </div>

          <EditorialReveal className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3">
              <AurkoMark className="w-6 h-6" variant="light" />
              <span className="text-xs tracking-[0.2em] uppercase text-[#C49A45] font-medium">
                {t(UI_COPY.home.philosophyKicker, lang)}
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-[#FBF8F3]">
              {t(UI_COPY.home.philosophyTitle, lang)}
            </h2>

            <p className="text-base sm:text-lg text-[#FBF8F3]/80 leading-relaxed max-w-2xl">
              {t(UI_COPY.home.philosophyBody, lang)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#FBF8F3]/14">
              {UI_COPY.home.pillars.map((pillar) => (
                <div key={pillar.num} className="space-y-2">
                  <span className="font-serif text-xl text-[#C49A45] tabular-nums block">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#FBF8F3]">
                    {t(pillar.title, lang)}
                  </h3>
                  <p className="text-xs text-[#FBF8F3]/70 leading-relaxed">
                    {t(pillar.desc, lang)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => go('contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C49A45] text-[#0B192C] text-sm font-medium hover:bg-[#D5AE5D] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>{t(UI_COPY.home.closingBannerCta, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => go('about')}
                className="text-sm text-[#FBF8F3]/85 hover:text-[#C49A45] border-b border-[#FBF8F3]/30 hover:border-[#C49A45] py-1 transition-colors cursor-pointer"
              >
                {t(UI_COPY.nav.about, lang)}
              </button>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
};
