import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
  Plane,
  Sun,
} from 'lucide-react';
import {
  Destination,
  JournalArticle,
  Language,
  PageRoute,
} from '../types/travel';
import {
  DESTINATIONS,
  HOSTED_TRIPS,
  JOURNAL_ARTICLES,
} from '../data/aurkoData';
import {
  ARTISAN_COURTYARD_IMAGE,
  AVIATION_WING_IMAGE,
  GUJARAT_HERITAGE_IMAGE,
  MOUNTAIN_SUNRISE_CAMP_IMAGE,
  RAVELLO_AMALFI_IMAGE,
  SYLHET_MIST_IMAGE,
  UI_COPY,
  t,
} from '../data/translations';
import { SafeMedia } from '../components/SafeMedia';
import { InteractiveJourneyMap } from '../components/InteractiveJourneyMap';
import { LivingHeroScene } from '../components/LivingHeroScene';
import {
  AurkoColorRule,
  AurkoHorizonDivider,
} from '../components/AurkoMotifs';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  MaskReveal,
  ParallaxLayer,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

interface HomePageProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onSelectDestination: (dest: Destination) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onCurateRoute: (title: string, subject?: string) => void;
  onOpenCredits: () => void;
}

const GALLERY_TARGETS = [
  {
    id: 'sylhet-tea-hills',
    label: { en: 'Sylhet Tea Hills', bn: 'সিলেটের চা-বাগান' },
    country: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    image: SYLHET_MIST_IMAGE,
    accent: '#2DB84D',
    plateVariant: 'sylhet' as const,
  },
  {
    id: 'ravello-amalfi',
    label: { en: 'Ravello & Amalfi', bn: 'রাভেলো ও আমালফি' },
    country: { en: 'Italy', bn: 'ইতালি' },
    image: RAVELLO_AMALFI_IMAGE,
    accent: '#1199D5',
    plateVariant: 'amalfi' as const,
  },
  {
    id: 'gujarat-stepwells',
    label: { en: 'Gujarat Stepwells', bn: 'গুজরাটের ধাপকূপ' },
    country: { en: 'India', bn: 'ভারত' },
    image: GUJARAT_HERITAGE_IMAGE,
    accent: '#FFB52E',
    plateVariant: 'udaipur' as const,
  },
  {
    id: 'sundarbans-padma',
    label: { en: 'Sundarbans Creeks', bn: 'সুন্দরবনের খাঁড়ি' },
    country: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    image: DESTINATIONS.find((d) => d.id === 'sundarbans-padma')?.image,
    accent: '#2DB84D',
    plateVariant: 'sundarbans' as const,
  },
  {
    id: 'kyoto-uji',
    label: { en: 'Kyoto & Uji River', bn: 'কিয়োটো ও উজি নদী' },
    country: { en: 'Japan', bn: 'জাপান' },
    image: DESTINATIONS.find((d) => d.id === 'kyoto-uji')?.image,
    accent: '#F20D16',
    plateVariant: 'kyoto' as const,
  },
  {
    id: 'ladakh-zanskar',
    label: { en: 'Ladakh & Zanskar', bn: 'লাদাখ ও জান্সকার' },
    country: { en: 'India', bn: 'ভারত' },
    image: DESTINATIONS.find((d) => d.id === 'ladakh-zanskar')?.image,
    accent: '#1199D5',
    plateVariant: 'ladakh' as const,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onToggleLang,
  onNavigate,
  onSelectDestination,
  onSelectArticle,
  onCurateRoute,
  onOpenCredits,
}) => {
  const prefersReduced = useReducedMotion();
  const stripRef = useRef<HTMLDivElement>(null);
  const [activeHostedIndex, setActiveHostedIndex] = useState(0);

  const sundarbans = DESTINATIONS.find((d) => d.id === 'sundarbans-padma') ?? DESTINATIONS[0];
  const udaipur = DESTINATIONS.find((d) => d.id === 'udaipur-mewar') ?? DESTINATIONS[1];
  const ladakh = DESTINATIONS.find((d) => d.id === 'ladakh-zanskar') ?? DESTINATIONS[3];
  const gujarat = DESTINATIONS.find((d) => d.id === 'gujarat-stepwells') ?? DESTINATIONS[6];
  const kyoto = DESTINATIONS.find((d) => d.id === 'kyoto-uji') ?? DESTINATIONS[2];
  const amalfi = DESTINATIONS.find((d) => d.id === 'ravello-amalfi') ?? DESTINATIONS[5];

  const activeHosted = HOSTED_TRIPS[activeHostedIndex] ?? HOSTED_TRIPS[0];
  const leadArticle = JOURNAL_ARTICLES[0];
  const secondaryArticles = JOURNAL_ARTICLES.slice(1, 4);

  const goToPage = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const scrollGallery = (dir: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(el.clientWidth * 0.78, 460),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const openGalleryItem = (id: string) => {
    const found = DESTINATIONS.find((d) => d.id === id);
    if (found) onSelectDestination(found);
  };

  return (
    <div className="bg-[#FFF8E9] text-[#111111]">
      {/* 1. Full-screen Documentary Film Hero */}
      <LivingHeroScene
        lang={lang}
        onToggleLang={onToggleLang}
        onNavigate={onNavigate}
        onSelectDestination={onSelectDestination}
        onCurateRoute={onCurateRoute}
        onOpenCredits={onOpenCredits}
      />

      {/* 2. Editorial Introduction & Three Territories */}
      <section className="py-20 lg:py-28 bg-[#FFF8E9] border-b border-[#111111]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14 lg:mb-16">
            <EditorialReveal className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <AurkoColorRule className="h-1 w-14" />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                  {t(UI_COPY.home.introKicker, lang)}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] text-[#111111]">
                {t(UI_COPY.home.introHeading, lang)}
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="lg:col-span-5 space-y-5">
              <p className="text-base text-[#111111]/82 leading-relaxed">
                {t(UI_COPY.home.introBody, lang)}
              </p>
              <button
                type="button"
                onClick={() => goToPage('destinations')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#111111] border-b-2 border-[#F20D16] pb-1 hover:text-[#C20A11] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.home.viewAllDestinations, lang)}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </EditorialReveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 border-t border-[#111111]/15">
            {UI_COPY.home.territoryCards.map((card, idx) => {
              const barColor =
                idx === 0 ? '#2DB84D' : idx === 1 ? '#FFB52E' : '#1199D5';
              const targetRegion = idx === 0 ? sundarbans : idx === 1 ? udaipur : kyoto;
              return (
                <StaggerItem key={card.kicker.en}>
                  <button
                    type="button"
                    onClick={() => onSelectDestination(targetRegion)}
                    className={`group w-full h-full text-left py-8 md:py-10 ${
                      idx === 0
                        ? 'md:pr-8'
                        : idx === 1
                        ? 'md:px-8 md:border-x border-[#111111]/12'
                        : 'md:pl-8'
                    } border-b md:border-b-0 border-[#111111]/12 flex flex-col justify-between gap-4 hover:bg-[#F5ECD7]/55 transition-colors cursor-pointer`}
                  >
                    <div className="space-y-3">
                      <span
                        className="block h-[3px] w-10"
                        style={{ backgroundColor: barColor }}
                        aria-hidden="true"
                      />
                      <div className="text-xs font-semibold text-[#111111]/65">
                        {t(card.kicker, lang)}
                      </div>
                      <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#111111] group-hover:text-[#C20A11] transition-colors">
                        {t(card.title, lang)}
                      </h3>
                      <p className="text-sm text-[#111111]/78 leading-relaxed">
                        {t(card.note, lang)}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] pt-1">
                      <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C20A11] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Featured Field Note: Bangladesh / Sundarbans */}
      <section className="py-20 lg:py-28 bg-[#F5ECD7]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <MaskReveal direction="up">
                <div className="relative">
                  <SafeMedia
                    src={sundarbans.image}
                    alt={t(sundarbans.title, lang)}
                    plateVariant={sundarbans.plateVariant}
                    aspectClass="aspect-[16/10]"
                    coordinates={sundarbans.coordinates}
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#111111]/68">
                    <span className="inline-flex items-center gap-1 font-medium text-[#17782E]">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {sundarbans.coordinates}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t(sundarbans.bestSeason, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(sundarbans.idealDuration, lang)}</span>
                  </div>
                </div>
              </MaskReveal>
            </div>

            <EditorialReveal delay={0.1} className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#17782E]">
                <span className="block w-6 h-[2.5px] bg-[#2DB84D]" aria-hidden="true" />
                <span>{t(UI_COPY.home.bangladeshKicker, lang)}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#111111]">
                {t(sundarbans.title, lang)}
              </h2>

              <p className="text-base text-[#111111]/82 leading-relaxed">
                {t(sundarbans.summary, lang)}
              </p>

              <p className="text-sm text-[#111111]/74 leading-relaxed border-l-2 border-[#2DB84D] pl-4">
                {t(sundarbans.considerations, lang)}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectDestination(sundarbans)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#17782E] transition-colors cursor-pointer"
                >
                  <span>{t(UI_COPY.destinationsPage.openDossier, lang)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 4. Across India Editorial Spread */}
      <section className="py-20 lg:py-28 bg-[#FFF8E9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <EditorialReveal className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#8A5300]">
                <span className="block w-6 h-[2.5px] bg-[#FFB52E]" aria-hidden="true" />
                <span>{t(UI_COPY.home.indiaKicker, lang)}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
                {lang === 'bn'
                  ? 'উদয়পুর, গুজরাট ও লাদাখ'
                  : 'Udaipur, Gujarat & Ladakh'}
              </h2>
            </EditorialReveal>

            <button
              type="button"
              onClick={() => goToPage('destinations')}
              className="text-sm font-semibold text-[#08658E] hover:text-[#111111] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t(UI_COPY.home.viewAllDestinations, lang)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary India card */}
            <article className="lg:col-span-7 group">
              <button
                type="button"
                onClick={() => onSelectDestination(udaipur)}
                className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
              >
                <SafeMedia
                  src={udaipur.image}
                  alt={t(udaipur.title, lang)}
                  plateVariant={udaipur.plateVariant}
                  aspectClass="aspect-[16/11]"
                  coordinates={udaipur.coordinates}
                />
                <div className="pt-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#8A5300]">
                    <span>{t(udaipur.country, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(udaipur.bestSeason, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(udaipur.pace, lang)}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] group-hover:text-[#C20A11] transition-colors">
                    {t(udaipur.title, lang)}
                  </h3>
                  <p className="text-sm sm:text-base text-[#111111]/78 leading-relaxed max-w-xl">
                    {t(udaipur.subtitle, lang)}
                  </p>
                </div>
              </button>
            </article>

            {/* Stacked side cards */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              <article className="group">
                <button
                  type="button"
                  onClick={() => onSelectDestination(ladakh)}
                  className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
                >
                  <SafeMedia
                    src={ladakh.image}
                    alt={t(ladakh.title, lang)}
                    plateVariant={ladakh.plateVariant}
                    aspectClass="aspect-[16/9]"
                    coordinates={ladakh.coordinates}
                  />
                  <div className="pt-4 space-y-1.5">
                    <div className="text-xs font-medium text-[#08658E]">
                      {t(ladakh.bestSeason, lang)} · {t(ladakh.idealDuration, lang)}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#111111] group-hover:text-[#08658E] transition-colors">
                      {t(ladakh.title, lang)}
                    </h3>
                    <p className="text-sm text-[#111111]/76 leading-relaxed">
                      {t(ladakh.subtitle, lang)}
                    </p>
                  </div>
                </button>
              </article>

              <article className="group pt-8 border-t border-[#111111]/12 grid grid-cols-12 gap-4 items-center">
                <div className="col-span-5">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(gujarat)}
                    aria-label={t(gujarat.title, lang)}
                    className="block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-4"
                  >
                    <SafeMedia
                      src={ARTISAN_COURTYARD_IMAGE}
                      alt={t(UI_COPY.home.chapterCraftAlt, lang)}
                      plateVariant={gujarat.plateVariant}
                      aspectClass="aspect-[4/3]"
                      coordinates={gujarat.coordinates}
                    />
                  </button>
                </div>
                <div className="col-span-7 space-y-1.5">
                  <div className="text-xs font-medium text-[#C20A11]">
                    {t(gujarat.bestSeason, lang)}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectDestination(gujarat)}
                    className="text-left font-serif text-lg sm:text-xl font-semibold text-[#111111] group-hover:text-[#C20A11] transition-colors cursor-pointer"
                  >
                    {t(gujarat.title, lang)}
                  </button>
                  <p className="text-xs text-[#111111]/75 leading-relaxed line-clamp-2">
                    {t(gujarat.subtitle, lang)}
                  </p>
                </div>
              </article>
            </div>
          </div>

          <AurkoHorizonDivider className="mt-20" tone="light" />

          {/* Farther East & West pair */}
          <div className="mt-16 space-y-8">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#08658E]">
              <span className="block w-6 h-[2.5px] bg-[#1199D5]" aria-hidden="true" />
              <span>{t(UI_COPY.home.asiaKicker, lang)}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {[kyoto, amalfi].map((dest) => (
                <article key={dest.id} className="group">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="w-full text-left cursor-pointer"
                  >
                    <SafeMedia
                      src={dest.id === 'ravello-amalfi' ? RAVELLO_AMALFI_IMAGE : dest.image}
                      alt={
                        dest.id === 'ravello-amalfi'
                          ? t(UI_COPY.home.ravelloAlt, lang)
                          : t(dest.title, lang)
                      }
                      plateVariant={dest.plateVariant}
                      aspectClass="aspect-[16/10]"
                      coordinates={dest.coordinates}
                    />
                    <div className="pt-4 space-y-1.5">
                      <div className="text-xs font-medium text-[#111111]/65">
                        {t(dest.country, lang)} · {t(dest.bestSeason, lang)}
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#111111] group-hover:text-[#C20A11] transition-colors">
                        {t(dest.title, lang)}
                      </h3>
                      <p className="text-sm text-[#111111]/76 leading-relaxed">
                        {t(dest.subtitle, lang)}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Horizontal Visual Index Gallery */}
      <section className="py-18 lg:py-22 bg-[#111111] text-[#FFF8E9] overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB52E]">
              {t(UI_COPY.home.galleryKicker, lang)}
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#FFF8E9]">
              {t(UI_COPY.home.galleryHeading, lang)}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-[#FFF8E9]/62 hidden sm:inline">
              {t(UI_COPY.home.scrollCue, lang)}
            </span>
            <button
              type="button"
              onClick={() => scrollGallery(-1)}
              aria-label={t(UI_COPY.home.scrollLeftAria, lang)}
              className="w-10 h-10 border border-[#FFF8E9]/25 flex items-center justify-center text-[#FFF8E9] hover:border-[#FFB52E] hover:text-[#FFB52E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollGallery(1)}
              aria-label={t(UI_COPY.home.scrollRightAria, lang)}
              className="w-10 h-10 border border-[#FFF8E9]/25 flex items-center justify-center text-[#FFF8E9] hover:border-[#FFB52E] hover:text-[#FFB52E] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={stripRef}
          aria-label={t(UI_COPY.home.scrollStripAria, lang)}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-10 pb-2 scrollbar-hide"
        >
          {GALLERY_TARGETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openGalleryItem(item.id)}
              className="group shrink-0 w-[76vw] sm:w-[320px] lg:w-[350px] snap-start text-left cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <SafeMedia
                  src={item.image}
                  alt={t(item.label, lang)}
                  plateVariant={item.plateVariant}
                  aspectClass="aspect-[4/5]"
                />
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden="true"
                />
              </div>
              <div className="pt-3.5 flex items-baseline justify-between gap-2">
                <span className="font-serif text-lg font-medium text-[#FFF8E9] group-hover:text-[#FFB52E] transition-colors">
                  {t(item.label, lang)}
                </span>
                <span className="text-xs text-[#FFF8E9]/62 shrink-0">
                  {t(item.country, lang)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Interactive Schematic Route Map */}
      <InteractiveJourneyMap
        lang={lang}
        onSelectDestination={onSelectDestination}
        onCurateRoute={(destTitle) =>
          onCurateRoute(destTitle, 'General Destination Question')
        }
      />

      {/* 7. Sample Hosted Trip Concepts Preview */}
      <section className="py-20 lg:py-28 bg-[#FFF8E9] border-t border-[#111111]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                  <span className="block w-6 h-[2.5px] bg-[#F20D16]" aria-hidden="true" />
                  <span>{t(UI_COPY.home.hostedKicker, lang)}</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#111111]">
                  {t(UI_COPY.home.hostedTitle, lang)}
                </h2>
                <p className="text-sm sm:text-base text-[#111111]/78 leading-relaxed">
                  {t(UI_COPY.home.hostedBody, lang)}
                </p>
              </div>

              <div className="border-t border-[#111111]/15 divide-y divide-[#111111]/12">
                {HOSTED_TRIPS.map((trip, idx) => {
                  const isActive = idx === activeHostedIndex;
                  return (
                    <button
                      key={trip.id}
                      type="button"
                      onClick={() => setActiveHostedIndex(idx)}
                      className={`w-full text-left py-4 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                        isActive ? 'text-[#111111]' : 'text-[#111111]/62 hover:text-[#111111]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-semibold tabular-nums text-[#C20A11]">
                          0{idx + 1} · {t(trip.season, lang)}
                        </div>
                        <div className="font-serif text-lg sm:text-xl font-semibold">
                          {t(trip.title, lang)}
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-2 transition-transform ${
                          isActive ? 'text-[#F20D16] translate-x-1' : 'opacity-40'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => goToPage('hosted-trips')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.home.exploreHostedCta, lang)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeHosted.id}-${lang}`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0.12 : 0.35, ease: EDITORIAL_EASE }}
                  className="bg-[#F5ECD7] border border-[#111111]/10"
                >
                  <SafeMedia
                    src={
                      activeHosted.plateVariant === 'ladakh'
                        ? MOUNTAIN_SUNRISE_CAMP_IMAGE
                        : activeHosted.image
                    }
                    alt={t(activeHosted.title, lang)}
                    plateVariant={activeHosted.plateVariant}
                    aspectClass="aspect-[16/9]"
                  />
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#111111]/70">
                      <span className="font-semibold text-[#C20A11]">
                        {t(activeHosted.statusNote, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(activeHosted.duration, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(activeHosted.groupFormat, lang)}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
                      {t(activeHosted.title, lang)}
                    </h3>
                    <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
                      {t(activeHosted.overview, lang)}
                    </p>
                    <p className="text-xs sm:text-sm text-[#111111]/72 border-t border-[#111111]/12 pt-4">
                      <span className="font-semibold text-[#111111]">
                        {t(UI_COPY.home.hostsLabel, lang)}
                      </span>
                      {t(activeHosted.hostApproach, lang)}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Journal Preview */}
      <section className="py-20 lg:py-28 bg-[#F5ECD7] border-t border-[#111111]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#08658E]">
                <span className="block w-6 h-[2.5px] bg-[#1199D5]" aria-hidden="true" />
                <span>{t(UI_COPY.home.journalKicker, lang)}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
                {t(UI_COPY.home.journalTitle, lang)}
              </h2>
              <p className="text-sm sm:text-base text-[#111111]/76">
                {t(UI_COPY.home.journalIntro, lang)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => goToPage('journal')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] border-b-2 border-[#1199D5] pb-1 hover:text-[#08658E] transition-colors cursor-pointer shrink-0"
            >
              <span>{t(UI_COPY.home.readMoreJournal, lang)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <article className="lg:col-span-6 group">
              <button
                type="button"
                onClick={() => onSelectArticle(leadArticle)}
                className="w-full text-left cursor-pointer"
              >
                <SafeMedia
                  src={leadArticle.image}
                  alt={t(leadArticle.title, lang)}
                  plateVariant={leadArticle.plateVariant}
                  aspectClass="aspect-[4/3]"
                />
                <div className="pt-5 space-y-2.5">
                  <div className="text-xs font-medium text-[#C20A11]">
                    {t(leadArticle.kicker, lang)} · {t(leadArticle.readTime, lang)}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] group-hover:text-[#C20A11] transition-colors leading-snug">
                    {t(leadArticle.title, lang)}
                  </h3>
                  <p className="text-sm sm:text-base text-[#111111]/78 leading-relaxed">
                    {t(leadArticle.excerpt, lang)}
                  </p>
                </div>
              </button>
            </article>

            <div className="lg:col-span-6 divide-y divide-[#111111]/15 border-t lg:border-t-0 border-[#111111]/15">
              {secondaryArticles.map((article) => (
                <article key={article.id} className="group py-6 first:lg:pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="w-full grid grid-cols-12 gap-4 sm:gap-5 text-left items-start cursor-pointer"
                  >
                    <div className="col-span-4">
                      <SafeMedia
                        src={article.image}
                        alt={t(article.title, lang)}
                        plateVariant={article.plateVariant}
                        aspectClass="aspect-[4/3]"
                      />
                    </div>
                    <div className="col-span-8 space-y-1.5">
                      <div className="text-xs font-medium text-[#111111]/65">
                        {t(article.location, lang)} · {t(article.readTime, lang)}
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#111111] group-hover:text-[#C20A11] transition-colors leading-snug">
                        {t(article.title, lang)}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#111111]/76 line-clamp-2 leading-relaxed">
                        {t(article.excerpt, lang)}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Stays & Flight Corridors Reference Band */}
      <section className="py-20 lg:py-24 bg-[#FFF8E9] border-t border-[#111111]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ParallaxLayer offset={14} className="lg:col-span-6">
              <SafeMedia
                src={AVIATION_WING_IMAGE}
                alt={t(UI_COPY.home.wingAlt, lang)}
                plateVariant="ladakh"
                aspectClass="aspect-[16/10]"
              />
            </ParallaxLayer>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#08658E]">
                <Plane className="w-4 h-4 text-[#1199D5]" aria-hidden="true" />
                <span>{t(UI_COPY.home.staysKicker, lang)}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] leading-[1.15]">
                {t(UI_COPY.home.staysHeading, lang)}
              </h2>
              <p className="text-base text-[#111111]/80 leading-relaxed">
                {t(UI_COPY.home.staysBody, lang)}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => goToPage('stays-flights')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#08658E] transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>{t(UI_COPY.nav.staysFlights, lang)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Closing Ethos Band */}
      <section className="py-20 lg:py-28 bg-[#111111] text-[#FFF8E9] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0">
          <AurkoColorRule className="h-1.5 w-full" />
        </div>
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB52E]">
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.home.closingKicker, lang)}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#FFF8E9]">
                {t(UI_COPY.home.closingTitle, lang)}
              </h2>
              <p className="text-base text-[#F5ECD7]/85 leading-relaxed max-w-lg">
                {t(UI_COPY.home.closingBody, lang)}
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => goToPage('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#F20D16] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
                >
                  <span>{t(UI_COPY.home.closingCta, lang)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage('about')}
                  className="text-sm font-semibold text-[#FFF8E9]/82 hover:text-[#FFB52E] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {t(UI_COPY.nav.about, lang)}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#FFF8E9]/14 border-y border-[#FFF8E9]/14">
              {UI_COPY.home.pillars.map((pillar) => (
                <div key={pillar.num.en} className="py-6 flex items-start gap-5">
                  <span className="font-serif text-xl font-semibold text-[#FFB52E] tabular-nums shrink-0 pt-0.5">
                    {t(pillar.num, lang)}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-semibold text-[#FFF8E9]">
                      {t(pillar.title, lang)}
                    </h3>
                    <p className="text-sm text-[#F5ECD7]/78 leading-relaxed">
                      {t(pillar.desc, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
