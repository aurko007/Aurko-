import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { Language, PageRoute } from '../types/travel';
import {
  ARTISAN_COURTYARD_IMAGE,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  JOURNAL_DESK_IMAGE,
  UI_COPY,
  t,
} from '../data/translations';
import { SafeMedia } from '../components/SafeMedia';
import { AurkoColorRule } from '../components/AurkoMotifs';
import { EditorialReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const paragraphs = UI_COPY.aboutPage.storyParagraphs[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="bg-[#FFF8E9] text-[#111111] min-h-screen">
      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-[#F5ECD7] border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <EditorialReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-14" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                {t(UI_COPY.aboutPage.kicker, lang)}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#111111] leading-[1.1]">
              {t(UI_COPY.aboutPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
              {t(UI_COPY.aboutPage.subtitle, lang)}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Personal Story + Imagery */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-7">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.16] text-[#111111]">
                {t(UI_COPY.aboutPage.storyHeading, lang)}
              </h2>

              <div className="space-y-5 text-base text-[#111111]/82 leading-[1.82]">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Verified Personal Snapshot */}
              <div className="pt-6 border-t border-[#111111]/15 space-y-4">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#08658E]">
                  {t(UI_COPY.aboutPage.profileFactsTitle, lang)}
                </h3>
                <dl className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                  {UI_COPY.aboutPage.profileFacts.map((fact) => (
                    <div
                      key={fact.label.en}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#111111]/62">
                        {t(fact.label, lang)}
                      </dt>
                      <dd className="sm:col-span-8 text-sm font-medium text-[#111111]">
                        {t(fact.value, lang)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('destinations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
                >
                  <span>{t(UI_COPY.nav.destinations, lang)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-sm font-semibold text-[#08658E] hover:text-[#111111] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {t(UI_COPY.aboutPage.contactPageBtn, lang)}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SafeMedia
                src={ARTISAN_COURTYARD_IMAGE}
                alt={t(UI_COPY.aboutPage.imgMainAlt, lang)}
                plateVariant="udaipur"
                aspectClass="aspect-[4/3]"
              />
              <div className="sm:w-3/4 sm:ml-auto">
                <SafeMedia
                  src={JOURNAL_DESK_IMAGE}
                  alt={t(UI_COPY.aboutPage.imgInsetAlt, lang)}
                  plateVariant="sundarbans"
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach / Principles */}
      <section className="py-16 lg:py-22 bg-[#111111] text-[#FFF8E9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-12">
          <div className="space-y-3">
            <AurkoColorRule className="h-1 w-14" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8E9]">
              {t(UI_COPY.aboutPage.principlesTitle, lang)}
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#FFF8E9]/14 pt-10">
            {UI_COPY.aboutPage.principles.map((item) => (
              <StaggerItem key={item.num.en}>
                <div className="space-y-3">
                  <span className="font-serif text-2xl font-semibold text-[#FFB52E] tabular-nums">
                    {t(item.num, lang)}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#FFF8E9]">
                    {t(item.title, lang)}
                  </h3>
                  <p className="text-sm text-[#F5ECD7]/80 leading-relaxed">
                    {t(item.desc, lang)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* About Page Contact Section */}
      <section className="py-16 lg:py-22 bg-[#F5ECD7] border-t border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-12" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                {t(UI_COPY.aboutPage.contactCtaKicker, lang)}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#111111]">
              {t(UI_COPY.aboutPage.contactCtaHeading, lang)}
            </h2>
            <p className="text-base text-[#111111]/80 leading-relaxed max-w-2xl">
              {t(UI_COPY.aboutPage.contactCtaBody, lang)}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FFF8E9] border border-[#111111]/14 p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#08658E]">
                {t(UI_COPY.contactPage.directCardLabel, lang)}
              </div>
              <a
                href={CONTACT_MAILTO}
                className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-semibold text-[#111111] hover:text-[#C20A11] transition-colors break-all"
              >
                <Mail className="w-5 h-5 text-[#F20D16] shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#F20D16] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.aboutPage.contactPageBtn, lang)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111]/20 text-sm font-semibold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#17782E]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? t(UI_COPY.common.emailCopied, lang)
                    : t(UI_COPY.common.copyEmail, lang)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
