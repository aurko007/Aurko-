import React, { useEffect, useState } from 'react';
import { Check, Copy, Info, Mail, RotateCcw } from 'lucide-react';
import { EnquiryPreload, Language } from '../types/travel';
import {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  UI_COPY,
  t,
} from '../data/translations';
import { AurkoColorRule } from '../components/AurkoMotifs';
import { EditorialReveal } from '../components/MotionPrimitives';

interface ContactPageProps {
  lang: Language;
  preload?: EnquiryPreload | null;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function buildInitialSubject(preload?: EnquiryPreload | null): string {
  if (!preload) return '';
  if (preload.destinationOrTrip && preload.subject) {
    return `${preload.destinationOrTrip} — ${preload.subject}`;
  }
  return preload.destinationOrTrip ?? preload.subject ?? '';
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, preload }) => {
  const [form, setForm] = useState<FormState>(() => ({
    name: '',
    email: '',
    subject: buildInitialSubject(preload),
    message: '',
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyToSend, setReadyToSend] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preload) {
      setForm((prev) => ({
        ...prev,
        subject: buildInitialSubject(preload) || prev.subject,
      }));
      setReadyToSend(false);
    }
  }, [preload]);

  const bodyLines = [
    form.message.trim(),
    '',
    '---',
    `${t(UI_COPY.contactPage.form.nameLabel, lang)}: ${form.name.trim()}`,
    `${t(UI_COPY.contactPage.form.emailLabel, lang)}: ${form.email.trim()}`,
  ];
  const formattedBody = bodyLines.join('\n');
  const mailtoBody = bodyLines.join('\r\n');

  const mailtoHref = `${CONTACT_MAILTO}?subject=${encodeURIComponent(
    form.subject.trim()
  )}&body=${encodeURIComponent(mailtoBody)}`;
  const isLongMailto = mailtoHref.length > 1800;

  const copyText = async (text: string, onDone: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onDone(true);
      window.setTimeout(() => onDone(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        onDone(true);
        window.setTimeout(() => onDone(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = t(UI_COPY.contactPage.form.errName, lang);
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = t(UI_COPY.contactPage.form.errEmail, lang);
    }
    if (!form.subject.trim()) {
      nextErrors.subject = t(UI_COPY.contactPage.form.errSubject, lang);
    }
    if (!form.message.trim()) {
      nextErrors.message = t(UI_COPY.contactPage.form.errMessage, lang);
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setReadyToSend(true);
      setCopiedMsg(false);
      // Launch visitor's email client directly with pre-filled details (no fake server submit)
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="bg-[#FFF8E9] text-[#111111] min-h-screen">
      {/* Header */}
      <section className="pt-14 pb-10 lg:pt-20 lg:pb-12 bg-[#F5ECD7] border-b border-[#111111]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 space-y-6">
          <EditorialReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-14" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C20A11]">
                {t(UI_COPY.contactPage.kicker, lang)}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#111111] leading-[1.1]">
              {t(UI_COPY.contactPage.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/78 leading-relaxed">
              {t(UI_COPY.contactPage.subtitle, lang)}
            </p>
          </EditorialReveal>

          <div className="flex items-start gap-3.5 bg-[#FFF8E9] border-l-4 border-[#1199D5] px-5 py-4 max-w-4xl">
            <Info className="w-5 h-5 text-[#08658E] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="text-sm font-semibold text-[#111111]">
                {t(UI_COPY.contactPage.honestyBannerTitle, lang)}
              </div>
              <p className="text-xs sm:text-sm text-[#111111]/76 leading-relaxed">
                {t(UI_COPY.contactPage.honestyBannerBody, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Form / Email-App Fallback Panel */}
          <div className="lg:col-span-7">
            {readyToSend ? (
              <div className="bg-[#F5ECD7] border border-[#111111]/15 p-6 sm:p-10 space-y-6">
                <div className="space-y-2.5">
                  <AurkoColorRule className="h-1 w-14" />
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
                    {t(UI_COPY.contactPage.form.readyTitle, lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
                    {t(UI_COPY.contactPage.form.readyBody, lang)}
                  </p>
                </div>

                <div className="bg-[#FFF8E9] border border-[#111111]/15 p-5 space-y-2 text-sm text-[#111111]">
                  <div className="text-xs text-[#111111]/65">
                    To:{' '}
                    <a
                      href={CONTACT_MAILTO}
                      className="font-semibold text-[#08658E] underline underline-offset-2"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div className="text-xs text-[#111111]/65">
                    {t(UI_COPY.contactPage.form.subjectLabel, lang)}:{' '}
                    <span className="font-semibold text-[#111111]">{form.subject}</span>
                  </div>
                  <pre className="pt-3 mt-2 border-t border-[#111111]/10 whitespace-pre-wrap font-sans leading-relaxed text-[#111111]/86">
                    {formattedBody}
                  </pre>
                </div>

                {isLongMailto && (
                  <p className="text-xs text-[#8A5300] bg-[#FFF8E9] border-l-2 border-[#FFB52E] px-3.5 py-2.5 leading-relaxed">
                    {lang === 'bn'
                      ? 'আপনার বার্তাটি বেশ দীর্ঘ (বাংলা অক্ষর ইউনিকোডে বেশি জায়গা নেয়)। কিছু ইমেইল অ্যাপ পুরো লেখাটি একসঙ্গে নাও খুলতে পারে—নিরাপদে পাঠাতে নিচের "খসড়া কপি করুন" বাটন ব্যবহার করে সরাসরি ইমেইলে পেস্ট করুন।'
                      : 'This message is fairly long once encoded for email links. Some desktop or mobile email apps may truncate long drafts—if anything looks cut off, use Copy Draft below and paste it directly into your email.'}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#F20D16] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t(UI_COPY.common.openEmailApp, lang)}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `To: ${CONTACT_EMAIL}\nSubject: ${form.subject}\n\n${formattedBody}`,
                        setCopiedMsg
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#FFF8E9] text-sm font-semibold hover:bg-[#17782E] transition-colors cursor-pointer"
                  >
                    {copiedMsg ? (
                      <Check className="w-4 h-4 text-[#FFB52E]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>
                      {copiedMsg
                        ? t(UI_COPY.common.copied, lang)
                        : t(UI_COPY.common.copyDraft, lang)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReadyToSend(false)}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#111111]/25 text-sm font-semibold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t(UI_COPY.contactPage.form.editBtn, lang)}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="aurko-name"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#111111]/80"
                    >
                      {t(UI_COPY.contactPage.form.nameLabel, lang)} *
                    </label>
                    <input
                      id="aurko-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t(UI_COPY.contactPage.form.namePlaceholder, lang)}
                      className={`w-full px-4 py-3 bg-[#FFF8E9] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none ${
                        errors.name
                          ? 'border-[#F20D16]'
                          : 'border-[#111111]/20 focus:border-[#111111]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs font-medium text-[#C20A11]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="aurko-email"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#111111]/80"
                    >
                      {t(UI_COPY.contactPage.form.emailLabel, lang)} *
                    </label>
                    <input
                      id="aurko-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={t(UI_COPY.contactPage.form.emailPlaceholder, lang)}
                      className={`w-full px-4 py-3 bg-[#FFF8E9] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none ${
                        errors.email
                          ? 'border-[#F20D16]'
                          : 'border-[#111111]/20 focus:border-[#111111]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs font-medium text-[#C20A11]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="aurko-subject"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#111111]/80"
                  >
                    {t(UI_COPY.contactPage.form.subjectLabel, lang)} *
                  </label>
                  <input
                    id="aurko-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    placeholder={t(UI_COPY.contactPage.form.subjectPlaceholder, lang)}
                    className={`w-full px-4 py-3 bg-[#FFF8E9] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none ${
                      errors.subject
                        ? 'border-[#F20D16]'
                        : 'border-[#111111]/20 focus:border-[#111111]'
                    }`}
                  />
                  {errors.subject && (
                    <p role="alert" className="text-xs font-medium text-[#C20A11]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="aurko-message"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#111111]/80"
                  >
                    {t(UI_COPY.contactPage.form.messageLabel, lang)} *
                  </label>
                  <textarea
                    id="aurko-message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t(UI_COPY.contactPage.form.messagePlaceholder, lang)}
                    className={`w-full px-4 py-3 bg-[#FFF8E9] border text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none resize-y ${
                      errors.message
                        ? 'border-[#F20D16]'
                        : 'border-[#111111]/20 focus:border-[#111111]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs font-medium text-[#C20A11]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F20D16] text-[#FFF8E9] text-sm font-semibold hover:bg-[#C20A11] transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t(UI_COPY.contactPage.form.submitBtn, lang)}</span>
                  </button>
                  <a
                    href={CONTACT_MAILTO}
                    className="text-sm font-semibold text-[#08658E] hover:text-[#111111] underline underline-offset-4 transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Direct Email & Authentic Sidebar */}
          <aside className="lg:col-span-5 space-y-7 border-t lg:border-t-0 lg:border-l border-[#111111]/12 pt-8 lg:pt-0 lg:pl-10">
            <div className="bg-[#111111] text-[#FFF8E9] p-6 sm:p-8 space-y-4">
              <AurkoColorRule className="h-1 w-14" />
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FFB52E]">
                {t(UI_COPY.contactPage.directCardLabel, lang)}
              </div>
              <a
                href={CONTACT_MAILTO}
                className="block font-serif text-xl sm:text-2xl font-medium text-[#FFF8E9] hover:text-[#FFB52E] transition-colors break-all"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="text-xs text-[#F5ECD7]/78 leading-relaxed">
                {t(UI_COPY.contactPage.directCardNote, lang)}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_MAILTO}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFB52E] text-[#111111] text-xs font-semibold hover:bg-[#FFF8E9] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.common.emailDirectly, lang)}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(CONTACT_EMAIL, setCopiedEmail)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#FFF8E9]/30 text-[#FFF8E9] text-xs font-semibold hover:border-[#FFB52E] hover:text-[#FFB52E] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#2DB84D]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedEmail
                      ? t(UI_COPY.common.emailCopied, lang)
                      : t(UI_COPY.common.copyEmail, lang)}
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-2 border-l-2 border-[#2DB84D] pl-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#17782E]">
                {t(UI_COPY.contactPage.sidebarProfileTitle, lang)}
              </h2>
              <p className="text-sm text-[#111111]/82 leading-relaxed">
                {t(UI_COPY.contactPage.sidebarProfileBody, lang)}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#111111]">
                {t(UI_COPY.contactPage.sidebarTipsTitle, lang)}
              </h2>
              <div className="space-y-4">
                {UI_COPY.contactPage.sidebarPoints.map((pt) => (
                  <div key={pt.title.en} className="space-y-1">
                    <h3 className="text-sm font-semibold text-[#111111]">
                      {t(pt.title, lang)}
                    </h3>
                    <p className="text-sm text-[#111111]/75 leading-relaxed">
                      {t(pt.desc, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#111111]/62 leading-relaxed border-t border-[#111111]/12 pt-5">
              {t(UI_COPY.contactPage.noSocialNote, lang)}
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
};
