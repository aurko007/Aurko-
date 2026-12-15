import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { EnquiryPreload, Language } from '../types/travel';
import { UI_COPY, t } from '../data/translations';

interface ContactPageProps {
  lang: Language;
  preload?: EnquiryPreload | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, preload }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [origin, setOrigin] = useState('Kolkata (CCU)');
  const [style, setStyle] = useState('Bespoke Private Journey');
  const [interest, setInterest] = useState('');
  const [travelWindow, setTravelWindow] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preload?.destinationOrTrip) {
      setInterest(preload.destinationOrTrip);
    }
    if (preload?.subject) {
      setStyle(preload.subject);
    }
  }, [preload]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setErrorMsg(
        lang === 'en' ? 'Please enter your full name.' : 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।'
      );
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg(
        lang === 'en'
          ? 'Please provide a valid email address.'
          : 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
      );
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setInterest('');
    setTravelWindow('');
    setNotes('');
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-24 space-y-14">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#0B192C]/12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9B7528] font-medium">
            {lang === 'en' ? 'Travel Consultation' : 'ভ্রমণ পরামর্শ'}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#0B192C] leading-[1.04]">
            {t(UI_COPY.contactPage.title, lang)}
          </h1>
        </div>
        <p className="lg:col-span-5 text-base sm:text-lg text-[#0B192C]/75 leading-relaxed">
          {t(UI_COPY.contactPage.subtitle, lang)}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form Area */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div className="p-8 sm:p-12 bg-[#F4EFE5] space-y-5">
              <div className="inline-flex items-center gap-2.5 text-[#1D5B4C]">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                  {t(UI_COPY.contactPage.form.successTitle, lang)}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#0B192C]/80 leading-relaxed max-w-xl">
                {t(UI_COPY.contactPage.form.successBody, lang)}
              </p>

              <div className="p-5 bg-[#FBF8F3] text-xs text-[#0B192C]/75 space-y-1.5">
                <p>
                  <strong>{t(UI_COPY.contactPage.form.nameLabel, lang)}:</strong> {name}
                </p>
                <p>
                  <strong>{t(UI_COPY.contactPage.form.originLabel, lang)}:</strong> {origin}
                </p>
                {interest && (
                  <p>
                    <strong>{t(UI_COPY.contactPage.form.interestLabel, lang)}:</strong> {interest}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 bg-[#0B192C] text-[#FBF8F3] text-xs font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
              >
                {t(UI_COPY.contactPage.form.resetBtn, lang)}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-7 sm:p-11 bg-[#F4EFE5]/70 space-y-7"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 bg-[#C85A32]/10 border border-[#C85A32]/40 text-sm text-[#9A3412]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="aurko-name" className="block text-xs font-medium text-[#0B192C]">
                    {t(UI_COPY.contactPage.form.nameLabel, lang)} *
                  </label>
                  <input
                    id="aurko-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t(UI_COPY.contactPage.form.namePlaceholder, lang)}
                    className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="aurko-email" className="block text-xs font-medium text-[#0B192C]">
                    {t(UI_COPY.contactPage.form.emailLabel, lang)} *
                  </label>
                  <input
                    id="aurko-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t(UI_COPY.contactPage.form.emailPlaceholder, lang)}
                    className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="aurko-origin" className="block text-xs font-medium text-[#0B192C]">
                    {t(UI_COPY.contactPage.form.originLabel, lang)}
                  </label>
                  <select
                    id="aurko-origin"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  >
                    <option value="Kolkata (CCU)">Kolkata (CCU)</option>
                    <option value="Dhaka (DAC)">Dhaka (DAC)</option>
                    <option value="New Delhi (DEL)">New Delhi (DEL)</option>
                    <option value="Mumbai (BOM)">Mumbai (BOM)</option>
                    <option value="Bengaluru (BLR)">Bengaluru (BLR)</option>
                    <option value="London / Europe">London / Europe</option>
                    <option value="North America / Other">North America / Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="aurko-style" className="block text-xs font-medium text-[#0B192C]">
                    {t(UI_COPY.contactPage.form.styleLabel, lang)}
                  </label>
                  <select
                    id="aurko-style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  >
                    <option value="Bespoke Private Journey">
                      {lang === 'en' ? 'Bespoke Private Journey' : 'ব্যক্তিগত স্বতন্ত্র ভ্রমণ'}
                    </option>
                    <option value="Hosted Small-Group Trip">
                      {lang === 'en' ? 'Hosted Small-Group Trip' : 'হোস্টেড দলগত ট্রিপ'}
                    </option>
                    <option value="Architectural Stay & Flight Advisory">
                      {lang === 'en'
                        ? 'Architectural Stay & Flight Advisory'
                        : 'আবাস ও ফ্লাইট পরামর্শ'}
                    </option>
                    <option value="Editorial / Press Enquiry">
                      {lang === 'en' ? 'Editorial / Press Enquiry' : 'সম্পাদকীয় যোগাযোগ'}
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="aurko-interest" className="block text-xs font-medium text-[#0B192C]">
                  {t(UI_COPY.contactPage.form.interestLabel, lang)}
                </label>
                <input
                  id="aurko-interest"
                  type="text"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder={t(UI_COPY.contactPage.form.interestPlaceholder, lang)}
                  className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="aurko-window" className="block text-xs font-medium text-[#0B192C]">
                    {t(UI_COPY.contactPage.form.windowLabel, lang)}
                  </label>
                  <input
                    id="aurko-window"
                    type="text"
                    value={travelWindow}
                    onChange={(e) => setTravelWindow(e.target.value)}
                    placeholder={t(UI_COPY.contactPage.form.windowPlaceholder, lang)}
                    className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="aurko-guests" className="block text-xs font-medium text-[#0B192C]">
                    {t(UI_COPY.contactPage.form.guestsLabel, lang)}
                  </label>
                  <select
                    id="aurko-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] tabular-nums focus:outline-none focus:border-[#0B192C]"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3-4">3 – 4</option>
                    <option value="5-8">5 – 8</option>
                    <option value="Private Family / Charter">
                      {lang === 'en' ? 'Private Family / Charter' : 'পারিবারিক / প্রাইভেট চার্টার'}
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="aurko-notes" className="block text-xs font-medium text-[#0B192C]">
                  {t(UI_COPY.contactPage.form.notesLabel, lang)}
                </label>
                <textarea
                  id="aurko-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t(UI_COPY.contactPage.form.notesPlaceholder, lang)}
                  className="w-full px-4 py-3 bg-[#FBF8F3] border border-[#0B192C]/20 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#0B192C] text-[#FBF8F3] text-sm font-medium hover:bg-[#162D4D] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#C49A45]" aria-hidden="true" />
                <span>{t(UI_COPY.contactPage.form.submitBtn, lang)}</span>
              </button>
            </form>
          )}
        </div>

        {/* Studio Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-7 bg-[#0B192C] text-[#FBF8F3] space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#C49A45]">
              {lang === 'en' ? 'Direct Correspondence' : 'সরাসরি যোগাযোগ'}
            </h2>
            <div className="space-y-4 text-sm text-[#FBF8F3]/80">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C49A45] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#FBF8F3]">concierge@aurkotravel.example</p>
                  <p className="text-xs text-[#FBF8F3]/60">
                    {lang === 'en'
                      ? 'English & Bengali consultations'
                      : 'বাংলা ও ইংরেজি উভয় ভাষায় সেবা'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C49A45] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-medium text-[#FBF8F3]">
                    {lang === 'en' ? 'Kolkata & Dhaka Studios' : 'কলকাতা ও ঢাকা স্টুডিও'}
                  </p>
                  <p className="text-xs text-[#FBF8F3]/65 leading-relaxed">
                    {lang === 'en'
                      ? 'Hindustan Park, Kolkata · Banani, Dhaka. In-person route sessions by prior appointment.'
                      : 'হিন্দুস্তান পার্ক, কলকাতা · বনানী, ঢাকা। পূর্বনির্ধারিত সময়ে সরাসরি ভ্রমণ-আলোচনা।'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-7 bg-[#F4EFE5] border border-[#0B192C]/12 space-y-3 text-sm text-[#0B192C]/80">
            <h3 className="font-serif text-xl font-semibold text-[#0B192C]">
              {lang === 'en' ? 'How Our Enquiry Works' : 'আমাদের কাজের ধাপ'}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              {lang === 'en'
                ? '1. Share your season, pace, and interests. 2. Receive a tailored editorial route outline—never automated pricing. 3. Refine stays and transit together before confirming anything.'
                : '১. আপনার পছন্দের মৌসুম ও আগ্রহ জানান। ২. স্বয়ংক্রিয় মূল্যতালিকা নয়, বরং স্বতন্ত্র ভ্রমণ-খসড়া পান। ৩. আলোচনা সাপেক্ষে আবাস ও যাত্রাপথ চূড়ান্ত করুন।'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
