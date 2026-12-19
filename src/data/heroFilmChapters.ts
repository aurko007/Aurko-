import { Language, VideoCredit } from '../types/travel';

export type FilmChapterId = 'sundarbans' | 'ladakh' | 'kashmir' | 'kerala' | 'rajasthan';

export interface HeroFilmChapter {
  id: FilmChapterId;
  indexLabel: string;
  indexLabelBn: string;
  label: Record<Language, string>;
  regionLine: Record<Language, string>;
  headline: Record<Language, string>;
  description: Record<Language, string>;
  ctaLabel: Record<Language, string>;
  videoSrc: string;
  posterSrc: string;
  fallbackSrc: string;
  objectPosition: string;
  durationSec: number;
  accentHex: string;
  targetDestinationId?: string;
  curateTitle?: Record<Language, string>;
}

export const VIDEO_CREDITS_REGISTRY: VideoCredit[] = [
  {
    id: 'sundarbans',
    chapterLabel: { en: 'Bengal Riverlands', bn: 'বাংলার নদীপথ' },
    title: 'Boat on River in India',
    creator: 'Unverified (check Pexels source page)',
    creatorVerified: false,
    sourcePlatform: 'Pexels',
    sourceUrl: 'https://www.pexels.com/video/boat-on-river-in-india-13860679/',
    license: 'Pexels License (free to use; Pexels does not endorse AURKO)',
    attributionText: 'Pexels Video #13860679 — Creator Unverified',
    locationNote: {
      en: 'Exact filming location: Unverified. Pexels lists this clip as "Boat on River in India"; it is used as representative river-journey mood footage, not confirmed Sundarbans, Bangladesh footage.',
      bn: 'সঠিক শুটিং স্থান: অযাচাইকৃত। পেক্সেলসে ভিডিওটি “Boat on River in India” হিসেবে নথিভুক্ত; এটি বাংলাদেশের সুন্দরবনের নিশ্চিত ফুটেজ নয়, বরং নদীপথের প্রতীকী দৃশ্য হিসেবে ব্যবহৃত।',
    },
    localFile: '/videos/sundarbans.mp4',
  },
  {
    id: 'ladakh',
    chapterLabel: { en: 'Ladakh & High Lakes', bn: 'লাদাখ ও উচ্চ হ্রদ' },
    title: 'Pangong Lake Mountain View',
    creator: 'Happy Gobindpuriya',
    creatorVerified: true,
    sourcePlatform: 'Pexels',
    sourceUrl: 'https://www.pexels.com/video/pangong-lake-mountain-view-17982168/',
    license: 'Pexels License (free to use; Pexels does not endorse AURKO)',
    attributionText: 'Video by Happy Gobindpuriya via Pexels (#17982168)',
    locationNote: {
      en: 'Verified via Pexels metadata: Pangong Lake, Ladakh, India.',
      bn: 'পেক্সেলস তথ্য অনুযায়ী যাচাইকৃত: প্যাংগং হ্রদ, লাদাখ, ভারত।',
    },
    localFile: '/videos/ladakh.mp4',
  },
  {
    id: 'kashmir',
    chapterLabel: { en: 'Kashmir Valley', bn: 'কাশ্মীর উপত্যকা' },
    title: 'A Tranquil View of Dal Lake with Lush Mountains in Kashmir, India',
    creator: 'Haziq Farooqi',
    creatorVerified: true,
    sourcePlatform: 'Pexels',
    sourceUrl:
      'https://www.pexels.com/video/a-tranquil-view-of-dal-lake-with-lush-mountains-in-kashmir-india-27114739/',
    license: 'Pexels License (free to use; Pexels does not endorse AURKO)',
    attributionText: 'Video by Haziq Farooqi via Pexels (#27114739)',
    locationNote: {
      en: 'Verified via Pexels metadata: Dal Lake, Kashmir, India.',
      bn: 'পেক্সেলস তথ্য অনুযায়ী যাচাইকৃত: ডাল লেক, কাশ্মীর, ভারত।',
    },
    localFile: '/videos/kashmir.mp4',
  },
  {
    id: 'kerala',
    chapterLabel: { en: 'Kerala Backwaters', bn: 'কেরালার ব্যাকওয়াটার' },
    title: 'Serene Houseboat Cruise in Kerala Backwaters',
    creator: 'Unverified (check Pexels source page)',
    creatorVerified: false,
    sourcePlatform: 'Pexels',
    sourceUrl: 'https://www.pexels.com/video/serene-houseboat-cruise-in-kerala-backwaters-34742689/',
    license: 'Pexels License (free to use; Pexels does not endorse AURKO)',
    attributionText: 'Pexels Video #34742689 — Creator Unverified',
    locationNote: {
      en: 'Location verified via Pexels metadata: Kerala backwaters (Alappuzha/Alleppey), India. Creator name requires manual check on source page.',
      bn: 'পেক্সেলস তথ্য অনুযায়ী স্থান যাচাইকৃত: কেরালার ব্যাকওয়াটার, ভারত। নির্মাতার নাম মূল পৃষ্ঠা থেকে যাচাই বাকি।',
    },
    localFile: '/videos/kerala.mp4',
  },
  {
    id: 'rajasthan',
    chapterLabel: { en: 'Desert Light', bn: 'মরুভূমির আলো' },
    title: 'Camels Traveling In The Desert',
    creator: 'Phillip Chan',
    creatorVerified: true,
    sourcePlatform: 'Pexels',
    sourceUrl: 'https://www.pexels.com/video/camels-traveling-in-the-desert-2055060/',
    license: 'Pexels License (free to use; Pexels does not endorse AURKO)',
    attributionText: 'Video by Phillip Chan via Pexels (#2055060)',
    locationNote: {
      en: 'Exact filming location: Unverified. Pexels does not state the country or desert for this clip; used strictly as desert atmosphere footage, not confirmed Rajasthan footage.',
      bn: 'সঠিক শুটিং স্থান: অযাচাইকৃত। পেক্সেলসে দেশ বা মরুভূমির নাম উল্লেখ নেই; এটি রাজস্থানের নিশ্চিত ফুটেজ নয়, বরং মরুভূমির আবহ হিসেবে ব্যবহৃত।',
    },
    localFile: '/videos/rajasthan.mp4',
  },
];

export const HERO_FILM_CHAPTERS: HeroFilmChapter[] = [
  {
    id: 'sundarbans',
    indexLabel: '01',
    indexLabelBn: '০১',
    label: { en: 'Sundarbans', bn: 'সুন্দরবন' },
    regionLine: { en: 'Delta Riverlands · Bengal', bn: 'বদ্বীপ ও নদীপথ · বাংলা' },
    headline: {
      en: 'Travel at the Speed of the Tide',
      bn: 'জোয়ার-ভাটার ছন্দে চলা',
    },
    description: {
      en: 'Narrow creeks, tidal mudflats, and wooden boats moving through dawn mist.',
      bn: 'ভোরের কুয়াশা ভেদ করে সরু খাঁড়ি আর জোয়ারের জলে কাঠের নৌকার নিঃশব্দ পথচলা।',
    },
    ctaLabel: {
      en: 'Read Sundarbans Notes',
      bn: 'সুন্দরবন অধ্যায় পড়ুন',
    },
    videoSrc: '/videos/sundarbans.mp4',
    posterSrc: '/videos/sundarbans-poster.jpg',
    fallbackSrc: '/src/assets/images/hero_sundarbans_v8_desktop_1797627412197.webp',
    objectPosition: '82% 55%',
    durationSec: 7.5,
    accentHex: '#2DB84D',
    targetDestinationId: 'sundarbans-padma',
  },
  {
    id: 'ladakh',
    indexLabel: '02',
    indexLabelBn: '০২',
    label: { en: 'Ladakh', bn: 'লাদাখ' },
    regionLine: { en: 'Pangong & Indus · Ladakh, India', bn: 'প্যাংগং ও সিন্ধু · লাদাখ, ভারত' },
    headline: {
      en: 'Clear Air Above Four Thousand Metres',
      bn: 'চার হাজার মিটারের ওপরে স্বচ্ছ আকাশ',
    },
    description: {
      en: 'Saltwater lakes, bare stone ridges, and light that shifts every hour.',
      bn: 'নোনা জলের হ্রদ, নগ্ন পাথুরে পাহাড় আর প্রতি ঘণ্টায় বদলে যাওয়া আলোর খেলা।',
    },
    ctaLabel: {
      en: 'Explore Ladakh Notes',
      bn: 'লাদাখ অধ্যায় পড়ুন',
    },
    videoSrc: '/videos/ladakh.mp4',
    posterSrc: '/videos/ladakh-poster.jpg',
    fallbackSrc: '/src/assets/images/hero_ladakh_trek_cinema_1797430313921.webp',
    objectPosition: '50% 44%',
    durationSec: 6.5,
    accentHex: '#1199D5',
    targetDestinationId: 'ladakh-nubra',
  },
  {
    id: 'kashmir',
    indexLabel: '03',
    indexLabelBn: '০৩',
    label: { en: 'Kashmir', bn: 'কাশ্মীর' },
    regionLine: { en: 'Dal Lake · Srinagar, India', bn: 'ডাল লেক · শ্রীনগর, ভারত' },
    headline: {
      en: 'Morning Stillness on Dal Lake',
      bn: 'ডাল লেকের শান্ত সকাল',
    },
    description: {
      en: 'Floating vegetable markets, dark cedar oars, and forested ridges reflected in water.',
      bn: 'ভাসমান বাজার, দেবদারু বৈঠার শব্দ আর পাহাড়ের ছায়ায় স্থির হয়ে থাকা সকালের জল।',
    },
    ctaLabel: {
      en: 'Note Interest: Kashmir',
      bn: 'কাশ্মীর নিয়ে লিখুন',
    },
    videoSrc: '/videos/kashmir.mp4',
    posterSrc: '/videos/kashmir-poster.jpg',
    fallbackSrc: '/src/assets/images/hero_himalaya_sunrise_cinema_1797430312180.webp',
    objectPosition: '50% 48%',
    durationSec: 7.5,
    accentHex: '#F20D16',
    curateTitle: { en: 'Kashmir & Dal Lake', bn: 'কাশ্মীর ও ডাল লেক' },
  },
  {
    id: 'kerala',
    indexLabel: '04',
    indexLabelBn: '০৪',
    label: { en: 'Kerala', bn: 'কেরালা' },
    regionLine: { en: 'Alappuzha Backwaters · Kerala, India', bn: 'ব্যাকওয়াটার · কেরালা, ভারত' },
    headline: {
      en: 'Slow Channels Under Coconut Palms',
      bn: 'নারকেলছায়ায় মন্থর জলপথ',
    },
    description: {
      en: 'Braided lagoons, coir-stitched boats, and monsoon rain tapping gently on thatch.',
      bn: 'নারকেলগাছে ঘেরা খাল, কয়ার-বাঁধা কাঠের নাও আর খড়ের চালে বর্ষার মৃদু শব্দ।',
    },
    ctaLabel: {
      en: 'Note Interest: Kerala',
      bn: 'কেরালা নিয়ে লিখুন',
    },
    videoSrc: '/videos/kerala.mp4',
    posterSrc: '/videos/kerala-poster.jpg',
    fallbackSrc: '/src/assets/images/hero_kerala_backwaters_cinema_1797430314866.webp',
    objectPosition: '50% 52%',
    durationSec: 7.5,
    accentHex: '#2DB84D',
    curateTitle: { en: 'Kerala Backwaters', bn: 'কেরালার ব্যাকওয়াটার' },
  },
  {
    id: 'rajasthan',
    indexLabel: '05',
    indexLabelBn: '০৫',
    label: { en: 'Rajasthan', bn: 'রাজস্থান' },
    regionLine: { en: 'Desert Light & Mewar · India', bn: 'মরুভূমির আলো ও মেওয়ার · ভারত' },
    headline: {
      en: 'Long Shadows Across Warm Stone',
      bn: 'সোনালি বালিয়াড়িতে লম্বা ছায়া',
    },
    description: {
      en: 'Wind-shaped dunes, dry-heat afternoons, and sandstone towns built for shade.',
      bn: 'হাওয়ায় গড়া বালিয়াড়ি, শুকনো দুপুর আর ছায়ার জন্য তৈরি বেলেপাথরের পুরোনো শহর।',
    },
    ctaLabel: {
      en: 'Explore Udaipur & Mewar',
      bn: 'উদয়পুর ও মেওয়ার দেখুন',
    },
    videoSrc: '/videos/rajasthan.mp4',
    posterSrc: '/videos/rajasthan-poster.jpg',
    fallbackSrc: '/src/assets/images/hero_rajasthan_desert_cinema_1797430315142.webp',
    objectPosition: '56% 52%',
    durationSec: 6.5,
    accentHex: '#FFB52E',
    targetDestinationId: 'udaipur-mewar',
  },
];
