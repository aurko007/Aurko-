import { JournalArticle, Language, PageRoute } from '../types/travel';
import { ActiveRouteView, ROUTE_PATHS } from './routes';
import { CONTACT_MAILTO } from '../data/translations';

interface RouteSeoMeta {
  title: Record<Language, string>;
  description: Record<Language, string>;
  ogImage: string;
  breadcrumbName: Record<Language, string>;
}

const DEFAULT_OG_IMAGE = '/videos/sundarbans-poster.jpg';
const LOGO_PATH = '/assets/aistudio/AURKO-logo_Web_1cd4edc3.png';

/**
 * Verified production domain ONLY. Set VITE_SITE_URL (e.g. https://yourdomain.com)
 * during production build. Never falls back to preview, staging, or localhost URLs.
 */
const NON_PRODUCTION_HOST_RE =
  /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$|^\d{1,3}(\.\d{1,3}){3}$|(^|\.)(run\.app|web\.app|firebaseapp\.com|vercel\.app|netlify\.app|example\.com|example\.org|test|local)$|(ais-dev-|ais-pre-|preview|staging)/i;

export function getVerifiedSiteOrigin(): string | null {
  const raw = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || !parsed.hostname.includes('.') || NON_PRODUCTION_HOST_RE.test(parsed.hostname)) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export const ROUTE_SEO_META: Record<ActiveRouteView, RouteSeoMeta> = {
  home: {
    title: {
      en: 'AURKO – Bilingual Travel Journal for Bangladesh & India',
      bn: 'অর্ক – বাংলাদেশ ও ভারতের দ্বিভাষিক ভ্রমণ জার্নাল',
    },
    description: {
      en: 'Explore Bangladesh, India, and quieter destinations through honest place notes, seasonal guidance, and slow travel essays in English and Bangla.',
      bn: 'সৎ ভ্রমণ নোট, ঋতুভিত্তিক পরামর্শ ও ধীরগতির ভ্রমণকথার মাধ্যমে বাংলাদেশ, ভারত এবং বাইরের কিছু শান্ত গন্তব্য ঘুরে দেখুন বাংলা ও ইংরেজিতে।',
    },
    ogImage: '/videos/sundarbans-poster.jpg',
    breadcrumbName: { en: 'Home', bn: 'হোম' },
  },
  destinations: {
    title: {
      en: 'Destinations – Geography, Seasons & Notes | AURKO',
      bn: 'গন্তব্যসমূহ – ভূগোল, ঋতু ও বাস্তব নোট | অর্ক',
    },
    description: {
      en: 'Browse seven destinations across Bangladesh, India, Japan, and Italy with transport options, practical considerations, and responsible travel advice.',
      bn: 'বাংলাদেশ, ভারত, জাপান ও ইতালির সাতটি গন্তব্যের যাতায়াত, উপযুক্ত ঋতু, বাস্তব সতর্কতা ও দায়িত্বশীল ভ্রমণের পরামর্শ এক জায়গায় দেখুন।',
    },
    ogImage: '/videos/ladakh-poster.jpg',
    breadcrumbName: { en: 'Destinations', bn: 'গন্তব্য' },
  },
  journal: {
    title: {
      en: 'The Journal – Travel Essays & Field Notes | AURKO',
      bn: 'ভ্রমণ জার্নাল – প্রবন্ধ ও মাঠের নোট | অর্ক',
    },
    description: {
      en: 'Read long-form bilingual essays on tidal mangroves, sandstone courtyards, mountain light, and tea towns written independently in English and Bangla.',
      bn: 'জোয়ার-ভাটার বাদাবন, বেলেপাথরের উঠোন, পাহাড়ি আলো আর চায়ের শহর নিয়ে ইংরেজি ও বাংলায় আলাদাভাবে লেখা দীর্ঘ ভ্রমণকথা পড়ুন।',
    },
    ogImage: '/videos/kashmir-poster.jpg',
    breadcrumbName: { en: 'Journal', bn: 'জার্নাল' },
  },
  'stays-flights': {
    title: {
      en: 'Stays & Flight Corridors – Reference Guide | AURKO',
      bn: 'থাকা ও ফ্লাইট রুট – ভ্রমণ সহায়িকা | অর্ক',
    },
    description: {
      en: 'Reference notes on local architectural stay styles and sensible air corridors from Kolkata, Dhaka, Delhi, Mumbai, and London—no live fares or bookings.',
      bn: 'স্থানীয় স্থাপত্যের সঙ্গে মানানসই থাকার ধরন এবং কলকাতা, ঢাকা, দিল্লি, মুম্বাই ও লন্ডন থেকে কম ধকলের আকাশপথের পরিচিতি।',
    },
    ogImage: '/videos/kerala-poster.jpg',
    breadcrumbName: { en: 'Stays & Flights', bn: 'থাকা ও ফ্লাইট' },
  },
  'hosted-trips': {
    title: {
      en: 'Hosted Trip Concepts – Sample Itineraries | AURKO',
      bn: 'দলগত ভ্রমণের ধারণা – নমুনা সূচি | অর্ক',
    },
    description: {
      en: 'Review sample small-group travel concepts shaped around light and season, complete with planned inclusions, exclusions, and practical guidance.',
      bn: 'আলো আর ঋতু ধরে সাজানো তিনটি নমুনা দলগত ভ্রমণসূচি—পরিকল্পিত সুবিধা, বাদ থাকা বিষয় ও বাস্তব তথ্যসহ।',
    },
    ogImage: '/videos/ladakh-poster.jpg',
    breadcrumbName: { en: 'Hosted Trips', bn: 'দলগত ভ্রমণ' },
  },
  about: {
    title: {
      en: 'About AURKO – Protyoy Habib Aurko',
      bn: 'অর্ক সম্পর্কে – প্রত্যয় হাবিব অর্ক',
    },
    description: {
      en: 'Meet Protyoy Habib Aurko, founder of AURKO—rooted in Gaibandha and Mahimaganj, Bangladesh, studying Computer Engineering Diploma at Parul University, India.',
      bn: 'অর্কের প্রতিষ্ঠাতা প্রত্যয় হাবিব অর্কের পরিচয়—শিকড় গাইবান্ধা ও মহিমাগঞ্জে, বর্তমানে ভারতের পারুল ইউনিভার্সিটিতে কম্পিউটার ইঞ্জিনিয়ারিং ডিপ্লোমার শিক্ষার্থী।',
    },
    ogImage: '/videos/sundarbans-poster.jpg',
    breadcrumbName: { en: 'About', bn: 'আমাদের কথা' },
  },
  contact: {
    title: {
      en: 'Contact AURKO – Write to Protyoy Habib Aurko',
      bn: 'যোগাযোগ – অর্ক-কে সরাসরি লিখুন',
    },
    description: {
      en: 'Get in touch with AURKO directly at aurkoprotyoy@gmail.com for destination questions, editorial feedback, corrections, or project conversations.',
      bn: 'গন্তব্যের প্রশ্ন, মতামত, তথ্য সংশোধন বা নতুন কাজের আলোচনায় aurkoprotyoy@gmail.com ঠিকানায় সরাসরি যোগাযোগ করুন।',
    },
    ogImage: '/videos/rajasthan-poster.jpg',
    breadcrumbName: { en: 'Contact', bn: 'যোগাযোগ' },
  },
  'not-found': {
    title: {
      en: 'Page Not Found (404) – AURKO',
      bn: 'পৃষ্ঠা পাওয়া যায়নি (৪০৪) – অর্ক',
    },
    description: {
      en: 'The requested page could not be found on AURKO. Return to the homepage or browse destinations across Bangladesh, India, and beyond.',
      bn: 'আপনার খোঁজা পৃষ্ঠাটি অর্ক-তে পাওয়া যায়নি। হোমপেজে ফিরুন অথবা গন্তব্যের তালিকা দেখুন।',
    },
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbName: { en: '404', bn: '৪০৪' },
  },
};

function upsertMeta(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string | null) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!url) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function buildJsonLd(
  view: ActiveRouteView,
  lang: Language,
  origin: string | null,
  activeArticle?: JournalArticle | null
) {
  const graph: Record<string, unknown>[] = [];

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    name: 'AURKO',
    alternateName: 'অর্ক',
    description: ROUTE_SEO_META.home.description[lang],
    inLanguage: ['en', 'bn'],
    ...(origin ? { url: origin } : {}),
  };
  graph.push(websiteNode);

  // Strictly verified personal facts only (no residential/hostel address, no fake agency/reviews)
  const personNode: Record<string, unknown> = {
    '@type': 'Person',
    name: 'Protyoy Habib Aurko',
    alternateName: 'Aurko',
    email: CONTACT_MAILTO,
    birthPlace: {
      '@type': 'Place',
      name: 'Gaibandha, Bangladesh',
    },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Parul University',
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
    },
    ...(origin ? { url: `${origin}/about` } : {}),
  };
  graph.push(personNode);

  if (view !== 'home' && view !== 'not-found') {
    const path = ROUTE_PATHS[view as PageRoute];
    const items: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: ROUTE_SEO_META.home.breadcrumbName[lang],
        ...(origin ? { item: `${origin}/` } : {}),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: ROUTE_SEO_META[view].breadcrumbName[lang],
        ...(origin ? { item: `${origin}${path}` } : {}),
      },
    ];
    if (activeArticle) {
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: activeArticle.title[lang],
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  if (activeArticle) {
    graph.push({
      '@type': 'BlogPosting',
      headline: activeArticle.title[lang],
      description: activeArticle.excerpt[lang],
      inLanguage: lang,
      author: {
        '@type': 'Person',
        name: 'Protyoy Habib Aurko',
      },
      publisher: {
        '@type': 'Person',
        name: 'Protyoy Habib Aurko',
      },
      ...(origin && activeArticle.image ? { image: `${origin}${activeArticle.image}` } : {}),
      ...(origin ? { mainEntityOfPage: `${origin}/journal` } : {}),
      contentLocation: {
        '@type': 'Place',
        name: activeArticle.location[lang],
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyRouteSeo(
  view: ActiveRouteView,
  lang: Language,
  activeArticle?: JournalArticle | null
) {
  const meta = ROUTE_SEO_META[view];
  const origin = getVerifiedSiteOrigin();
  const is404 = view === 'not-found';
  const path = is404 ? window.location.pathname : ROUTE_PATHS[view as PageRoute];
  const title = activeArticle ? `${activeArticle.title[lang]} | AURKO` : meta.title[lang];
  const description = activeArticle ? activeArticle.excerpt[lang] : meta.description[lang];
  const ogImagePath = activeArticle?.image ?? meta.ogImage ?? DEFAULT_OG_IMAGE;
  const absoluteOgImage = origin ? `${origin}${ogImagePath}` : ogImagePath;
  const absoluteLogo = origin ? `${origin}${LOGO_PATH}` : LOGO_PATH;

  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  document.title = title;

  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', is404 ? 'noindex, nofollow' : 'index, follow');

  // Open Graph
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', activeArticle ? 'article' : 'website');
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'AURKO');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteOgImage);
  upsertMeta('meta[property="og:logo"]', 'property', 'og:logo', absoluteLogo);
  upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', lang === 'bn' ? 'bn_BD' : 'en_US');

  // Twitter / X Card
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteOgImage);

  // Canonical + og:url strictly emitted ONLY when a verified production domain is configured
  const canonicalUrl = !is404 && origin ? `${origin}${path}` : null;
  setCanonical(canonicalUrl);
  if (canonicalUrl) {
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  } else {
    document.head.querySelector('meta[property="og:url"]')?.remove();
  }

  // Dynamic validated JSON-LD
  let ldScript = document.head.querySelector<HTMLScriptElement>('#aurko-jsonld');
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.id = 'aurko-jsonld';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(buildJsonLd(view, lang, origin, activeArticle));
}
