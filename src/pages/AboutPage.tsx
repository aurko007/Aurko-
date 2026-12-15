import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, PageRoute } from '../types/travel';
import {
  ARTISAN_COURTYARD_IMAGE,
  JOURNAL_DESK_IMAGE,
  UI_COPY,
  t,
} from '../data/translations';
import { EditorialReveal, MaskReveal } from '../components/MotionPrimitives';
import { AurkoMark } from '../components/AurkoMark';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  const desks = [
    {
      city: { en: 'Kolkata Atelier', bn: 'কলকাতা স্টুডিও' },
      focus: {
        en: 'Eastern Himalayas, Rajasthan & International Aviation Strategy',
        bn: 'পূর্ব হিমালয়, রাজস্থান ও আন্তর্জাতিক আকাশপথ সমন্বয়',
      },
      detail: {
        en: 'Hindustan Park · Private consultations by appointment',
        bn: 'হিন্দুস্তান পার্ক · পূর্বানুমতি সাপেক্ষে ব্যক্তিগত সাক্ষাৎ',
      },
    },
    {
      city: { en: 'Dhaka Desk', bn: 'ঢাকা ডেস্ক' },
      focus: {
        en: 'Sundarbans River Charters, Sylhet Tea Estates & Outbound Routes',
        bn: 'সুন্দরবন নৌ-অভিযান, সিলেট চা-বাগান ও বৈদেশিক ভ্রমণপথ',
      },
      detail: {
        en: 'Banani · Bilingual Bengali & English route curation',
        bn: 'বনানী · বাংলা ও ইংরেজি উভয় ভাষায় ভ্রমণ পরিকল্পনা',
      },
    },
    {
      city: { en: 'Global Field Correspondents', bn: 'আন্তর্জাতিক সংবাদদাতা' },
      focus: {
        en: 'Kyoto, Southern Italy & Independent Architectural Sanctuaries',
        bn: 'কিয়োটো, দক্ষিণ ইতালি ও স্বতন্ত্র স্থাপত্যিক আবাস',
      },
      detail: {
        en: 'Seasonal reconnaissance twice yearly before listing any route',
        bn: 'প্রতিটি রুট তালিকায় যুক্ত করার আগে বছরে দুবার সরাসরি পরিদর্শন',
      },
    },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-24 space-y-24">
      <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#0B192C]/12">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <AurkoMark className="w-6 h-6" variant="dark" />
            <span className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
              {lang === 'en' ? 'The Travel House' : 'আমাদের পরিচয়'}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#0B192C] leading-[1.04]">
            {t(UI_COPY.aboutPage.title, lang)}
          </h1>
        </div>
        <p className="lg:col-span-5 text-base sm:text-lg text-[#0B192C]/75 leading-relaxed">
          {t(UI_COPY.aboutPage.subtitle, lang)}
        </p>
      </EditorialReveal>

      {/* Overlapping Dual Photography + Editorial Manifesto */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative pb-14 sm:pb-20">
          <MaskReveal>
            <div className="aspect-[3/4] w-full sm:w-[82%] overflow-hidden bg-[#10243E]">
              <img
                src={ARTISAN_COURTYARD_IMAGE}
                alt={lang === 'en' ? 'Heritage courtyard textiles' : 'ঐতিহ্যবাহী বয়ন ও স্থাপত্য'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </MaskReveal>

          <EditorialReveal
            delay={0.18}
            className="hidden sm:block absolute bottom-0 right-0 w-48 md:w-60 aspect-[3/4] border-8 border-[#FBF8F3] shadow-2xl overflow-hidden bg-[#10243E]"
          >
            <img
              src={JOURNAL_DESK_IMAGE}
              alt={lang === 'en' ? 'AURKO field notes desk' : 'অর্ক ভ্রমণ নোটবুক'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </EditorialReveal>
        </div>

        <EditorialReveal className="lg:col-span-6 space-y-6 max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0B192C] leading-[1.08]">
            {t(UI_COPY.aboutPage.storyHeading, lang)}
          </h2>
          <div className="space-y-5 text-base leading-[1.85] text-[#0B192C]/85">
            {UI_COPY.aboutPage.storyParagraphs[lang].map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B192C] text-[#FBF8F3] text-sm font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
            >
              <span>{t(UI_COPY.nav.enquireCta, lang)}</span>
              <ArrowRight className="w-4 h-4 text-[#C49A45]" />
            </button>
          </div>
        </EditorialReveal>
      </section>

      {/* Regional Editorial Desks */}
      <section className="space-y-10 border-t border-[#0B192C]/12 pt-16">
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B192C]">
          {t(UI_COPY.aboutPage.desksTitle, lang)}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {desks.map((desk, i) => (
            <div key={i} className="space-y-3 border-t border-[#C49A45]/50 pt-6">
              <span className="font-serif text-2xl text-[#9B7528] tabular-nums block">
                0{i + 1}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                {t(desk.city, lang)}
              </h3>
              <p className="text-sm text-[#0B192C]/80 leading-relaxed">{t(desk.focus, lang)}</p>
              <p className="text-xs text-[#0B192C]/60 pt-2">{t(desk.detail, lang)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
