import { Language, LocalizedText, PageRoute } from '../types/travel';

export const JOURNAL_DESK_IMAGE = '/src/assets/images/journal_editorial_desk_1797350427410.webp';
export const ARTISAN_COURTYARD_IMAGE = '/src/assets/images/editorial_artisan_craft_1797351105310.webp';
export const AVIATION_WING_IMAGE = '/src/assets/images/corridor_twilight_wing_1797351106188.webp';
export const SYLHET_MIST_IMAGE = '/src/assets/images/dest_sylhet_tea_mist_1797351103950.webp';
export const RAVELLO_AMALFI_IMAGE = '/src/assets/images/dest_ravello_amalfi_1797351105520.webp';
export const GUJARAT_HERITAGE_IMAGE = '/src/assets/images/dest_gujarat_heritage_1797428243347.webp';
export const MOUNTAIN_SUNRISE_CAMP_IMAGE = '/src/assets/images/hosted_mountain_sunrise_camp_1797428241031.webp';
export const KYOTO_SPRING_IMAGE = '/src/assets/images/explore_asia_kyoto_spring_1797428245258.webp';

export const CONTACT_EMAIL = 'aurkoprotyoy@gmail.com';
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export const UI_COPY = {
  meta: {
    titles: {
      home: {
        en: 'AURKO – Independent Travel Journal for India, Bangladesh & Beyond',
        bn: 'অর্ক – ভারত, বাংলাদেশ ও বাইরের ভ্রমণ জার্নাল',
      },
      destinations: {
        en: 'Destinations – AURKO Travel Notes',
        bn: 'গন্তব্য – অর্ক ভ্রমণ নোট',
      },
      journal: {
        en: 'Journal – Essays & Field Notes | AURKO',
        bn: 'জার্নাল – ভ্রমণকথা ও মাঠের নোট | অর্ক',
      },
      'stays-flights': {
        en: 'Stays & Flight Corridors – Planning Guide | AURKO',
        bn: 'থাকা ও ফ্লাইট রুট – ভ্রমণ নির্দেশিকা | অর্ক',
      },
      'hosted-trips': {
        en: 'Hosted Trip Concepts – Sample Itineraries | AURKO',
        bn: 'দলগত ভ্রমণের ধারণা – নমুনা সূচি | অর্ক',
      },
      about: {
        en: 'About AURKO – Protyoy Habib Aurko',
        bn: 'অর্ক সম্পর্কে – প্রত্যয় হাবিব অর্ক',
      },
      contact: {
        en: 'Contact AURKO – Write to aurkoprotyoy@gmail.com',
        bn: 'যোগাযোগ – অর্ক-কে লিখুন',
      },
      'not-found': {
        en: 'Page Not Found – AURKO',
        bn: 'পৃষ্ঠা পাওয়া যায়নি – অর্ক',
      },
    } satisfies Record<PageRoute | 'not-found', LocalizedText>,
    ribbonContext: {
      home: {
        en: 'Bilingual travel journal covering Bangladesh, India, and beyond',
        bn: 'বাংলাদেশ, ভারত ও দূরের কিছু গন্তব্য নিয়ে দ্বিভাষিক ভ্রমণ জার্নাল',
      },
      destinations: {
        en: 'Place notes · Geography, seasons & practical realities',
        bn: 'গন্তব্য নির্দেশিকা · ভূগোল, ঋতু ও বাস্তব অভিজ্ঞতা',
      },
      journal: {
        en: 'Long-form essays · Written slowly from the road',
        bn: 'দীর্ঘ ভ্রমণকথা · পথ চলতে চলতে জমে ওঠা লেখা',
      },
      'stays-flights': {
        en: 'Discovery guide only · No live fares or automated bookings',
        bn: 'শুধুই জানার জন্য নির্দেশিকা · কোনো লাইভ ভাড়া বা বুকিং নেই',
      },
      'hosted-trips': {
        en: 'Sample small-group concepts · Dates not yet confirmed',
        bn: 'নমুনা দলগত ভ্রমণ-পরিকল্পনা · তারিখ এখনো চূড়ান্ত নয়',
      },
      about: {
        en: 'A personal travel project by Protyoy Habib Aurko',
        bn: 'প্রত্যয় হাবিব অর্কের ব্যক্তিগত ভ্রমণ উদ্যোগ',
      },
      contact: {
        en: 'Direct email contact · No automated mail server',
        bn: 'সরাসরি ইমেইল যোগাযোগ · সহজ ফর্ম সহায়িকা',
      },
      'not-found': {
        en: 'Page not found · Return to the AURKO homepage',
        bn: 'পৃষ্ঠা পাওয়া যায়নি · অর্ক হোমপেজে ফিরুন',
      },
    } satisfies Record<PageRoute | 'not-found', LocalizedText>,
  },

  common: {
    langSwitchLabel: { en: 'Language selection', bn: 'ভাষা নির্বাচন' },
    enLabel: { en: 'English', bn: 'English' },
    bnLabel: { en: 'বাংলা', bn: 'বাংলা' },
    home: { en: 'Home', bn: 'হোম' },
    close: { en: 'Close', bn: 'বন্ধ করুন' },
    reset: { en: 'Reset', bn: 'রিসেট করুন' },
    enquireShort: { en: 'Write a Note', bn: 'নোট লিখুন' },
    videoCreditsBtn: { en: 'Video Credits & Licences', bn: 'ভিডিও সূত্র ও লাইসেন্স' },
    mobileNav: { en: 'Mobile navigation', bn: 'মোবাইল মেনু' },
    primaryNav: { en: 'Primary navigation', bn: 'প্রধান মেনু' },
    openMenu: { en: 'Open menu', bn: 'মেনু খুলুন' },
    closeMenu: { en: 'Close menu', bn: 'মেনু বন্ধ করুন' },
    aurkoHomeAria: { en: 'AURKO Home', bn: 'অর্ক হোমপেজ' },
    copied: { en: 'Copied to clipboard', bn: 'কপি হয়ে গেছে' },
    copyDraft: { en: 'Copy Message', bn: 'বার্তাটি কপি করুন' },
    copyEmail: { en: 'Copy email', bn: 'ইমেইল কপি করুন' },
    emailCopied: { en: 'Email copied', bn: 'ইমেইল কপি হয়েছে' },
    emailDirectly: { en: 'Email Directly', bn: 'সরাসরি ইমেইল করুন' },
    openEmailApp: { en: 'Open Email App', bn: 'ইমেইল অ্যাপ খুলুন' },
  },

  nav: {
    destinations: { en: 'Destinations', bn: 'গন্তব্য' },
    journal: { en: 'Journal', bn: 'জার্নাল' },
    staysFlights: { en: 'Stays & Flights', bn: 'থাকা ও ফ্লাইট' },
    hostedTrips: { en: 'Hosted Trips', bn: 'দলগত ভ্রমণ' },
    about: { en: 'About', bn: 'আমাদের কথা' },
    enquireCta: { en: 'Plan a Journey', bn: 'ভ্রমণ ভাবনা' },
  },

  hero: {
    ariaLabel: {
      en: 'AURKO destination travel film sequence',
      bn: 'অর্ক-র গন্তব্যভিত্তিক ভ্রমণ চলচ্চিত্র',
    },
    chaptersAria: {
      en: 'Select a film chapter',
      bn: 'চলচ্চিত্রের অধ্যায় বেছে নিন',
    },
    secondaryCta: {
      en: 'Read the Journal',
      bn: 'জার্নাল পড়ুন',
    },
    pause: { en: 'Pause', bn: 'বিরতি' },
    play: { en: 'Play', bn: 'চালান' },
    pauseAria: { en: 'Pause background film', bn: 'পটভূমির ভিডিও থামান' },
    playAria: { en: 'Resume background film', bn: 'পটভূমির ভিডিও চালান' },
    scrollHint: {
      en: 'Scroll to read',
      bn: 'নিচে নেমে পড়ুন',
    },
    creditsShort: {
      en: 'Footage credits',
      bn: 'ভিডিও সূত্র',
    },
  },

  home: {
    introKicker: { en: 'Start Here', bn: 'শুরু হোক এখান থেকে' },
    introHeading: {
      en: 'Rivers, High Passes, and Everyday Craft',
      bn: 'নদী, পাহাড় আর মানুষের কারুকাজের খোঁজে',
    },
    introBody: {
      en: 'AURKO gathers field notes, practical routes, and honest observations from Bangladesh, India, and a few quieter corners farther away. We write for travellers who like to know how a place actually feels before they pack.',
      bn: 'বাংলাদেশ, ভারত আর দূরের আরও কয়েকটি শান্ত জনপদের মাঠের অভিজ্ঞতা, বাস্তব যাতায়াত তথ্য ও সাদামাটা পর্যবেক্ষণ নিয়েই অর্ক। যাঁরা ব্যাগ গোছানোর আগে জায়গাটার আসল গন্ধ, আলো আর ছন্দটা জানতে চান—এই লেখাগুলো তাঁদের জন্য।',
    },
    viewAllDestinations: {
      en: 'Browse all seven destinations',
      bn: 'সব কটি গন্তব্য দেখুন',
    },
    territoryCards: [
      {
        kicker: { en: '01 · Delta & Wetlands', bn: '০১ · নদী ও জলাভূমি' },
        title: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
        note: {
          en: 'Tidal mangroves, monsoon tea hills, and journeys governed by river ferries.',
          bn: 'জোয়ার-ভাটার বাদাবন, বর্ষার চা-বাগান আর নদীর খেয়াঘাটের গল্প।',
        },
      },
      {
        kicker: { en: '02 · Stone, Salt & Snow', bn: '০২ · পাথর, লবণ ও বরফ' },
        title: { en: 'India', bn: 'ভারত' },
        note: {
          en: 'Carved stepwells in Gujarat, cool Mewar courtyards, and high Ladakhi passes.',
          bn: 'গুজরাটের পাথুরে ধাপকূপ, মেওয়ারের শীতল উঠোন আর লাদাখের উচ্চ গিরিপথ।',
        },
      },
      {
        kicker: { en: '03 · Farther Horizons', bn: '০৩ · দূরের দিগন্ত' },
        title: { en: 'Beyond South Asia', bn: 'দক্ষিণ এশিয়ার বাইরে' },
        note: {
          en: 'Autumn tea alleys in Uji and limestone hill paths high above the Amalfi sea.',
          bn: 'উজির শরতের চা-গলি আর আমালফি সাগরের অনেক ওপরে চুনাপাথরের পাহাড়ি পথ।',
        },
      },
    ],
    bangladeshKicker: { en: 'Featured Field Note · Bangladesh', bn: 'বিশেষ নজর · বাংলাদেশ' },
    indiaKicker: { en: 'Across India', bn: 'ভারতের পথে পথে' },
    asiaKicker: { en: 'Further East & West', bn: 'পুব ও পশ্চিমের কয়েকটি জায়গা' },
    galleryKicker: { en: 'Visual Index', bn: 'ছবিতে কয়েকটি গন্তব্য' },
    galleryHeading: {
      en: 'Tea Hills, Cliff Gardens, Stepwells & Creeks',
      bn: 'চা-বাগান, পাহাড়ি বাগান, ধাপকূপ ও খাঁড়ি',
    },
    scrollStripAria: { en: 'Scroll destination gallery', bn: 'গন্তব্যের ছবি সরান' },
    scrollLeftAria: { en: 'Scroll left', bn: 'বামে সরান' },
    scrollRightAria: { en: 'Scroll right', bn: 'ডানে সরান' },
    scrollCue: { en: 'Slide to explore', bn: 'পাশে সরিয়ে দেখুন' },
    hostedKicker: { en: 'Sample Small-Group Concepts', bn: 'নমুনা দলগত ভ্রমণ' },
    hostedTitle: {
      en: 'Slow Itineraries Built Around Light & Season',
      bn: 'আলো আর ঋতু ধরে সাজানো ধীরগতির সূচি',
    },
    hostedBody: {
      en: 'These are sample route outlines rather than confirmed departures. Use them to see how we pace a week on the road—then write to tell us what matters most to you.',
      bn: 'এগুলো এখনো চূড়ান্ত কোনো ট্যুর নয়, বরং আমাদের ভাবনার নমুনা সূচি। এক সপ্তাহের একটি ভ্রমণ আমরা কীভাবে সাজাই তা দেখে নিতে পারেন—আর ভালো লাগলে নিজের পছন্দের কথা জানান।',
    },
    exploreHostedCta: {
      en: 'See all sample itineraries',
      bn: 'সব নমুনা সূচি দেখুন',
    },
    journalKicker: { en: 'From the Journal', bn: 'জার্নাল থেকে' },
    journalTitle: {
      en: 'Reading Before You Go',
      bn: 'যাওয়ার আগে পড়ে নেওয়ার মতো কিছু লেখা',
    },
    journalIntro: {
      en: 'Essays about architecture, tea towns, monsoon tides, and how we think about getting from one place to another.',
      bn: 'স্থাপত্য, চায়ের শহর, বর্ষার জোয়ার আর এক জায়গা থেকে আরেক জায়গায় যাওয়ার অভিজ্ঞতা নিয়ে লেখা।',
    },
    readMoreJournal: {
      en: 'Open the Journal',
      bn: 'পুরো জার্নাল দেখুন',
    },
    staysKicker: { en: 'Planning Reference', bn: 'ভ্রমণ পরিকল্পনার সহায়িকা' },
    staysHeading: {
      en: 'How to Stay & How to Get There',
      bn: 'কোথায় থাকবেন, কীভাবে পৌঁছাবেন',
    },
    staysBody: {
      en: 'No live hotel rates or affiliate links—just clear notes on the kind of architecture worth looking for and the least tiring flight connections from Dhaka, Kolkata, Delhi, Mumbai, or London.',
      bn: 'এখানে কোনো লাইভ হোটেল ভাড়া বা অ্যাফিলিয়েট লিংক নেই। কোন ধরনের স্থাপত্য বা আবাস জায়গাটার চরিত্রের সাথে মানায় আর ঢাকা, কলকাতা, দিল্লি, মুম্বাই বা লন্ডন থেকে কোন ফ্লাইট সংযোগে ধকল কম হয়—তারই সহজ বিবরণ।',
    },
    closingKicker: { en: 'Why Aurko', bn: 'কেন এই নাম “অর্ক”' },
    closingTitle: {
      en: 'Named After the First Warmth of Morning',
      bn: 'ভোরের প্রথম আলোর নামে',
    },
    closingBody: {
      en: 'In Bangla and Sanskrit, Aurko means the rising sun—the quiet hour before tour buses start their engines and a town still belongs to itself. That is the hour we keep chasing.',
      bn: 'বাংলা ও সংস্কৃতে “অর্ক” মানে সূর্য—বিশেষ করে ভোরের নরম আলো। ট্যুরিস্ট বাস ছাড়ার আগে শহর বা নদী যখন নিজের মতো করে জেগে ওঠে, ঠিক সেই সময়টুকুকে ধরে রাখার চেষ্টাই এই জার্নালে।',
    },
    pillars: [
      {
        num: { en: '01', bn: '০১' },
        title: { en: 'Honest Notes', bn: 'সৎ পর্যবেক্ষণ' },
        desc: {
          en: 'No inflated claims, fake reviews, or made-up prices. Uncertain details are flagged clearly.',
          bn: 'অতিরঞ্জিত দাবি, বানানো রিভিউ বা কল্পিত ভাড়া নেই। অনিশ্চিত তথ্য স্পষ্ট করে জানিয়ে দেওয়া হয়।',
        },
      },
      {
        num: { en: '02', bn: '০২' },
        title: { en: 'Two Independent Voices', bn: 'দুই ভাষায় আলাদা লেখা' },
        desc: {
          en: 'English and Bangla are written separately so neither reads like a stiff translation.',
          bn: 'ইংরেজি আর বাংলা আলাদাভাবে লেখা, যাতে কোনো ভাষাতেই যান্ত্রিক অনুবাদের আড়ষ্টতা না থাকে।',
        },
      },
      {
        num: { en: '03', bn: '০৩' },
        title: { en: 'Sensible Pacing', bn: 'মানুষের মতো গতি' },
        desc: {
          en: 'Fewer stops, better morning light, realistic acclimatisation, and room for unscheduled tea breaks.',
          bn: 'কম জায়গা ঘুরে বেশি অনুভব করা, উচ্চতার সাথে মানিয়ে নেওয়া আর পথে হঠাৎ চায়ের বিরতির জায়গা রাখা।',
        },
      },
    ],
    closingCta: {
      en: 'Draft a Travel Note',
      bn: 'ভ্রমণ ভাবনা লিখুন',
    },
    hostsLabel: { en: 'Format: ', bn: 'ধরন: ' },
    chapterCraftAlt: {
      en: 'Handcrafted architectural detail in western India',
      bn: 'পশ্চিম ভারতের ঐতিহ্যবাহী কারুশিল্প ও স্থাপত্যের নিদর্শন',
    },
    wingAlt: {
      en: 'View from an aircraft wing at dusk above cloud banks',
      bn: 'সন্ধ্যার মেঘমালার ওপরে বিমানের ডানার দৃশ্য',
    },
    ravelloAlt: {
      en: 'Hillside garden terrace overlooking the Amalfi sea',
      bn: 'আমালফি সাগরের ওপরে পাহাড়ি বাগানের বারান্দা',
    },
  },

  destinationsPage: {
    kicker: { en: 'Place Notes & Geography', bn: 'ভ্রমণপঞ্জি ও ভূগোল' },
    title: { en: 'Destinations', bn: 'গন্তব্যসমূহ' },
    subtitle: {
      en: 'Seven regions across Bangladesh, India, and beyond—each with its own light, season, and practical realities. Open any card for full notes.',
      bn: 'বাংলাদেশ, ভারত ও দূরের আরও কয়েকটি জায়গা মিলিয়ে সাতটি অঞ্চল। প্রতিটির নিজস্ব আলো, ঋতু আর বাস্তব যাতায়াতের কথা জানতে যেকোনো কার্ডে ক্লিক করুন।',
    },
    filtersAria: { en: 'Filter destinations by region', bn: 'অঞ্চল অনুযায়ী গন্তব্য বাছাই করুন' },
    filters: {
      all: { en: 'All Regions', bn: 'সব অঞ্চল' },
      bangladesh: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
      india: { en: 'India', bn: 'ভারত' },
      international: { en: 'International', bn: 'আন্তর্জাতিক' },
    },
    searchPlaceholder: {
      en: 'Search place, country, or season...',
      bn: 'জায়গা, দেশ বা ঋতু দিয়ে খুঁজুন...',
    },
    emptyState: {
      en: 'Nothing matched that search. Reset the filters to view all seven destinations.',
      bn: 'এই খোঁজে কোনো গন্তব্য মেলেনি। সব কটি জায়গা দেখতে ফিল্টার রিসেট করুন।',
    },
    resetFilters: { en: 'Reset Filters', bn: 'ফিল্টার রিসেট করুন' },
    openDossier: { en: 'Read full notes', bn: 'বিস্তারিত পড়ুন' },
    curateRoute: { en: 'Note interest in this place', bn: 'এই জায়গা নিয়ে লিখুন' },
    bestSeasonLabel: { en: 'Best Season', bn: 'উপযুক্ত সময়' },
    idealWindowLabel: { en: 'Suggested Stay', bn: 'ভ্রমণের মেয়াদ' },
    paceLabel: { en: 'Rhythm', bn: 'ভ্রমণের গতি' },
    considerationsLabel: { en: 'Travel Considerations', bn: 'মাথায় রাখার মতো কথা' },
    transportOptionsLabel: { en: 'Getting There (Transport)', bn: 'যাতায়াতের উপায়' },
    responsibleLabel: { en: 'Responsible Travel', bn: 'দায়িত্বশীল ভ্রমণ' },
    visitorInfoLabel: { en: 'Useful Visitor Notes', bn: 'প্রয়োজনীয় তথ্য' },
    highlightsLabel: { en: 'Worth Making Time For', bn: 'সময় করে দেখার মতো' },
    closeDossierAria: { en: 'Close destination notes', bn: 'গন্তব্যের বিবরণ বন্ধ করুন' },
  },

  journalPage: {
    kicker: { en: 'Essays & Field Notes', bn: 'ভ্রমণকথা ও মাঠের নোট' },
    title: { en: 'The Journal', bn: 'ভ্রমণ জার্নাল' },
    subtitle: {
      en: 'Slow pieces on tides, sandstone courtyards, tea valleys, and how we look at unfamiliar places.',
      bn: 'জোয়ার-ভাটা, বেলেপাথরের উঠোন, চায়ের উপত্যকা আর অচেনা জায়গাকে কাছ থেকে দেখার গল্প।',
    },
    leadBadge: { en: 'Featured Essay', bn: 'প্রধান লেখা' },
    readEssay: { en: 'Read essay', bn: 'পুরোটা পড়ুন' },
    readShort: { en: 'Read', bn: 'পড়ুন' },
    archiveTitle: { en: 'More From the Notebook', bn: 'নোটবুক থেকে আরও লেখা' },
    closeReader: { en: 'Back to Journal', bn: 'জার্নালে ফিরুন' },
    closeReaderAria: { en: 'Close article reader', bn: 'লেখাটি বন্ধ করুন' },
    byPrefix: { en: 'Written by ', bn: 'লেখা: ' },
    marginNoteLabel: { en: 'Margin Note', bn: 'পাশের টীকা' },
    asideHeading: { en: 'Thinking About This Region?', bn: 'এই অঞ্চলে যাওয়ার ভাবনা?' },
    asideBody: {
      en: 'Put together a quick note about your season and pace—we keep planning discussions candid and practical.',
      bn: 'আপনার পছন্দের সময় আর ভ্রমণের গতি লিখে একটি খসড়া তৈরি করে রাখতে পারেন।',
    },
  },

  staysFlightsPage: {
    kicker: { en: 'Stay Styles & Flight Routes', bn: 'থাকার ধরন ও বিমানপথ' },
    title: { en: 'Stays & Flight Corridors', bn: 'থাকা ও ফ্লাইট নির্দেশিকা' },
    subtitle: {
      en: 'Reference notes on local architectural stays worth seeking out and sensible air routes from major South Asian hubs.',
      bn: 'স্থানীয় চরিত্রের সঙ্গে মানানসই থাকার ধরন এবং দক্ষিণ এশিয়ার বড় শহরগুলো থেকে কম ধকলের আকাশপথের বিবরণ।',
    },
    advisoryTitle: {
      en: 'Reference Guide Only — Not a Booking Service',
      bn: 'এটি কেবলই জানার নির্দেশিকা — কোনো বুকিং সেবা নয়',
    },
    advisoryBanner: {
      en: 'AURKO does not display live room availability, airfares, or affiliate booking links. The stay entries below describe representative architectural styles to look for in each region, not confirmed reservations or endorsed commercial rates.',
      bn: 'অর্ক কোনো লাইভ হোটেলের খালি কক্ষ, বিমানভাড়া বা বুকিং লিংক দেখায় না। নিচে থাকা বিবরণগুলো কেবল প্রতিটি অঞ্চলে কোন ধরনের স্থাপত্য বা আবাস খোঁজা ভালো—তার একটি পরিচিতি।',
    },
    viewAria: { en: 'Switch between stays and flight corridors', bn: 'থাকা ও ফ্লাইট অংশের মধ্যে পরিবর্তন করুন' },
    tabStays: { en: 'Stay Styles', bn: 'থাকার ধরন' },
    tabFlights: { en: 'Flight Corridors', bn: 'ফ্লাইট রুট' },
    allGateways: { en: 'All Hubs', bn: 'সব বিমানবন্দর' },
    searchStaysPlaceholder: {
      en: 'Search region, style, or material...',
      bn: 'অঞ্চল, স্থাপত্য বা ধরন খুঁজুন...',
    },
    searchFlightsPlaceholder: {
      en: 'Search city or airport code...',
      bn: 'শহর বা এয়ারপোর্ট কোড খুঁজুন...',
    },
    emptyStays: {
      en: 'No stay styles match that filter.',
      bn: 'এই খোঁজে কোনো থাকার ধরন পাওয়া যায়নি।',
    },
    emptyFlights: {
      en: 'No flight corridors match that hub or search term.',
      bn: 'এই বিমানবন্দর বা খোঁজে কোনো ফ্লাইট রুট পাওয়া যায়নি।',
    },
    routingLabel: { en: 'Common Routing: ', bn: 'সাধারণ রুট: ' },
    seasonLabel: { en: 'Timing Note: ', bn: 'সময়ের পরামর্শ: ' },
    inquireStay: { en: 'Ask about this stay style', bn: 'এই ধরনটি নিয়ে লিখুন' },
    inquireRoute: { en: 'Note this corridor', bn: 'এই রুট নিয়ে লিখুন' },
    representativeTag: { en: 'Representative Stay Concept', bn: 'প্রতীকী আবাস ধারণা' },
  },

  hostedTripsPage: {
    kicker: { en: 'Sample Small-Group Concepts', bn: 'নমুনা দলগত ভ্রমণ' },
    title: { en: 'Hosted Trips', bn: 'দলগত ভ্রমণের ধারণা' },
    subtitle: {
      en: 'Thoughtfully paced sample itineraries shaped around light, ecology, and craft. None are confirmed live departures yet—write if you would like to hear when dates open.',
      bn: 'আলো, প্রকৃতি আর কারুশিল্পকে কেন্দ্র করে সাজানো তিনটি নমুনা ভ্রমণসূচি। এগুলোর কোনোটিই এখনো চূড়ান্ত বা নিশ্চিত ট্যুর নয়; আগ্রহ থাকলে লিখে জানাতে পারেন।',
    },
    noticeTitle: {
      en: 'Concept Itineraries — Not Confirmed Departures',
      bn: 'নমুনা সূচি — এখনো চূড়ান্ত কোনো যাত্রা নয়',
    },
    noticeBody: {
      en: 'Prices, exact dates, and group sizes are intentionally omitted until operational logistics and partner terms are finalised.',
      bn: 'মাঠপর্যায়ের আয়োজন ও অংশীদারদের শর্ত চূড়ান্ত না হওয়া পর্যন্ত ভাড়া, নির্দিষ্ট তারিখ বা নিশ্চিত আসনসংখ্যা এখানে দেখানো হচ্ছে না।',
    },
    viewItinerary: { en: 'Show day-by-day rhythm', bn: 'দিনভিত্তিক সূচি দেখুন' },
    hideItinerary: { en: 'Hide rhythm', bn: 'সূচি লুকান' },
    requestInvitation: { en: 'Register interest', bn: 'আগ্রহ জানান' },
    formatLabel: { en: 'Hosting Approach: ', bn: 'পরিচালনার ভাবনা: ' },
    inclusionsLabel: { en: 'Typically Planned Inclusions', bn: 'সাধারণত যা রাখার পরিকল্পনা থাকে' },
    exclusionsLabel: { en: 'Typically Excluded', bn: 'যা সাধারণত আলাদা থাকে' },
    practicalLabel: { en: 'Practical Information', bn: 'বাস্তব তথ্য' },
  },

  aboutPage: {
    kicker: { en: 'The Person Behind AURKO', bn: 'অর্কের পেছনের মানুষটি' },
    title: { en: 'About AURKO', bn: 'অর্ক সম্পর্কে' },
    subtitle: {
      en: 'A personal travel brand and ongoing project founded by Protyoy Habib Aurko—shaped by curiosity for places, everyday culture, and building digital things.',
      bn: 'প্রত্যয় হাবিব অর্কের তৈরি একটি ব্যক্তিগত ভ্রমণ উদ্যোগ—নতুন জায়গা ঘুরে দেখার কৌতূহল আর ডিজিটাল কিছু বানানোর আগ্রহ থেকে যার শুরু।',
    },
    storyHeading: {
      en: 'From Gaibandha and Mahimaganj to Building a Corner for Travel',
      bn: 'গাইবান্ধা আর মহিমাগঞ্জ থেকে ভ্রমণ নিয়ে নিজের একটা ছোট্ট জগৎ',
    },
    storyParagraphs: {
      en: [
        'I’m Aurko—full name Protyoy Habib Aurko. My roots are in Gaibandha, Bangladesh, with deep personal ties to Mahimaganj. Today I’m studying for a Diploma in Computer Engineering at Parul University in Gujarat, India.',
        'Living across places made me notice how much good travel depends on simple, honest context: what a landscape actually feels like, when the weather is kind, and how everyday people move through it. Most platforms bury that feeling under loud ads, star ratings, and invented urgency.',
        'AURKO is my personal project that brings together two things I care about most—exploring destinations and building thoughtful digital products. It is not a registered travel agency or a corporate tour company; it is a growing, bilingual space where geography, travel curiosity, technology, and creative design sit side by side.',
        'Because I write and maintain this project personally, I’d rather be upfront about what is still taking shape—flagging unconfirmed video credits, keeping sample itineraries clearly marked as concepts, and never dressing up guesswork as fact.',
      ],
      bn: [
        'আমি অর্ক—পুরো নাম প্রত্যয় হাবিব অর্ক। আমার জন্ম ও শিকড় বাংলাদেশের গাইবান্ধায়, আর মহিমাগঞ্জের সাথে আমার খুব কাছের ও ব্যক্তিগত সম্পর্ক। এখন পড়াশোনা করছি ভারতের গুজরাটের পারুল ইউনিভার্সিটিতে, কম্পিউটার ইঞ্জিনিয়ারিং ডিপ্লোমায়।',
        'ভিন্ন ভিন্ন জায়গায় থাকার সুবাদে একটা কথা বারবার মনে হয়েছে—ভালো ভ্রমণের জন্য চটকদার বিজ্ঞাপন নয়, বরং জায়গাটা সম্পর্কে সাদামাটা ও সৎ তথ্য দরকার। আবহাওয়া কেমন থাকে, ঋতু বদলালে দৃশ্যটা কীভাবে পাল্টায়, কিংবা সাধারণ মানুষ কীভাবে সেখানে দিন কাটায়—এই ছোট ছোট কথাগুলোই জায়গাটাকে জীবন্ত করে তোলে।',
        'আমার দুটো পছন্দের জায়গাকে এক সুতোয় গাঁথার চেষ্টা থেকেই অর্কের জন্ম: নতুন গন্তব্য ঘুরে দেখা আর প্রযুক্তি দিয়ে নিজের মতো করে ডিজিটাল কিছু তৈরি করা। এটি কোনো বড় ট্রাভেল এজেন্সি বা বাণিজ্যিক কোম্পানি নয়; বরং আমার একান্ত ব্যক্তিগত একটা প্রজেক্ট, যেখানে ভ্রমণ, ভাবনা, প্রযুক্তি আর সৃজনশীল কাজ পাশাপাশি জায়গা করে নিয়েছে।',
        'পুরো কাজটা আমি নিজেই গুছিয়ে তোলার চেষ্টা করছি। তাই যে জিনিসগুলো এখনো চূড়ান্ত হয়নি—যেমন কোনো ভিডিওর নির্মাতার নাম যাচাই বাকি থাকা কিংবা নমুনা ভ্রমণসূচিকে ধারণা হিসেবেই রাখা—সেগুলো কোনো রাখঢাক ছাড়াই খোলাখুলি বলে রাখি।',
      ],
    },
    profileFactsTitle: { en: 'At a Glance', bn: 'এক নজরে' },
    profileFacts: [
      {
        label: { en: 'Full Name', bn: 'পুরো নাম' },
        value: { en: 'Protyoy Habib Aurko (Aurko)', bn: 'প্রত্যয় হাবিব অর্ক (অর্ক)' },
      },
      {
        label: { en: 'Roots', bn: 'শিকড় ও জন্মভূমি' },
        value: {
          en: 'Gaibandha & Mahimaganj, Bangladesh',
          bn: 'গাইবান্ধা ও মহিমাগঞ্জ, বাংলাদেশ',
        },
      },
      {
        label: { en: 'Education', bn: 'পড়াশোনা' },
        value: {
          en: 'Computer Engineering Diploma, Parul University, Gujarat, India',
          bn: 'কম্পিউটার ইঞ্জিনিয়ারিং ডিপ্লোমা, পারুল ইউনিভার্সিটি, গুজরাট, ভারত',
        },
      },
      {
        label: { en: 'Interests', bn: 'আগ্রহের জায়গা' },
        value: {
          en: 'Travel, exploring destinations, technology, digital products & building new projects',
          bn: 'ভ্রমণ, নতুন জায়গা আবিষ্কার, প্রযুক্তি, ডিজিটাল প্রোডাক্ট ও নতুন কিছু তৈরি করা',
        },
      },
    ],
    principlesTitle: { en: 'How I Approach AURKO', bn: 'অর্ক নিয়ে আমার ভাবনা' },
    principles: [
      {
        num: { en: '01', bn: '০১' },
        title: { en: 'Honest Over Hyped', bn: 'অতিরঞ্জনের বদলে সততা' },
        desc: {
          en: 'No invented awards, fake reviews, or made-up prices. If something is still being verified, it stays clearly marked.',
          bn: 'বানানো পুরস্কার, নকল রিভিউ বা কল্পিত দাম নেই। কোনো তথ্য যাচাই বাকি থাকলে তা স্পষ্ট করে জানানো থাকে।',
        },
      },
      {
        num: { en: '02', bn: '০২' },
        title: { en: 'Two Natural Voices', bn: 'দুই ভাষায় স্বাভাবিক লেখা' },
        desc: {
          en: 'English and Bangla are written separately so both feel warm, readable, and true to everyday language.',
          bn: 'ইংরেজি আর বাংলা আলাদাভাবে লেখা, যাতে দুটো ভাষাতেই কথাগুলো পড়তে সহজ আর আপন লাগে।',
        },
      },
      {
        num: { en: '03', bn: '০৩' },
        title: { en: 'Built With Curiosity', bn: 'কৌতূহল থেকে গড়ে তোলা' },
        desc: {
          en: 'Combining travel storytelling with web design, careful structure, and transparent media credits.',
          bn: 'ভ্রমণের গল্প বলার সঙ্গে ওয়েব ডিজাইন, গোছানো কাঠামো আর ছবি-ভিডিওর স্বচ্ছ সূত্র একসঙ্গে রাখার চেষ্টা।',
        },
      },
    ],
    contactCtaKicker: { en: 'Say Hello', bn: 'যোগাযোগ করুন' },
    contactCtaHeading: {
      en: 'Have a travel question, feedback, or an idea to share?',
      bn: 'কোনো ভ্রমণ-প্রশ্ন, মতামত বা নতুন কোনো আইডিয়া আছে?',
    },
    contactCtaBody: {
      en: 'AURKO is a personal project, and I always appreciate thoughtful notes from readers, fellow travellers, and builders. Write directly to my verified email below.',
      bn: 'অর্ক আমার ব্যক্তিগত একটি উদ্যোগ। পাঠক, ভ্রমণপ্রেমী বা যারা নতুন কিছু বানাতে ভালোবাসেন—তাদের যেকোনো কথা বা পরামর্শ শুনতে ভালো লাগে। নিচের ইমেইলে সরাসরি লিখে পাঠাতে পারেন।',
    },
    contactPageBtn: { en: 'Open Contact Form', bn: 'যোগাযোগ ফর্মে যান' },
    imgMainAlt: {
      en: 'Architectural courtyard and traditional craft detail in Gujarat, India',
      bn: 'ভারতের গুজরাটের ঐতিহ্যবাহী স্থাপত্য ও কারুকাজের দৃশ্য',
    },
    imgInsetAlt: {
      en: 'Travel notebook and maps spread across a wooden table',
      bn: 'কাঠের টেবিলে খোলা ভ্রমণের নোটবুক ও মানচিত্র',
    },
  },

  contactPage: {
    kicker: { en: 'Get in Touch', bn: 'যোগাযোগ' },
    title: { en: 'Say Hello to Aurko', bn: 'অর্ক-কে লিখে জানান' },
    subtitle: {
      en: 'Questions about a destination, thoughts on the website, corrections, or just an idea for a project—I’d be glad to hear from you.',
      bn: 'কোনো গন্তব্য নিয়ে প্রশ্ন, ওয়েবসাইট নিয়ে মতামত, তথ্যের সংশোধন কিংবা নতুন কোনো কাজের আইডিয়া—যেকোনো কিছুই নির্দ্বিধায় লিখতে পারেন।',
    },
    directCardLabel: { en: 'Official Email', bn: 'অফিশিয়াল ইমেইল' },
    directCardNote: {
      en: 'Click to open your email app directly, or copy the address with one click.',
      bn: 'সরাসরি আপনার ইমেইল অ্যাপ খুলতে ঠিকানায় ক্লিক করুন, অথবা এক ক্লিকে কপি করে নিন।',
    },
    noSocialNote: {
      en: 'For accuracy and privacy, only verified contact details are published here. No social profiles or phone numbers are listed at this time.',
      bn: 'সঠিকতা ও ব্যক্তিগত গোপনীয়তার কথা ভেবে এখানে কেবল যাচাইকৃত ইমেইল ঠিকানাই দেওয়া হয়েছে। আপাতত কোনো ফোন নম্বর বা সোশ্যাল মিডিয়া লিংক যুক্ত করা হয়নি।',
    },
    honestyBannerTitle: {
      en: 'How Messages Are Sent',
      bn: 'বার্তা কীভাবে পৌঁছাবে',
    },
    honestyBannerBody: {
      en: 'This website does not use a server-side mail service yet. Submitting the form checks your details and opens your email app pre-filled with your message addressed to aurkoprotyoy@gmail.com so you can review and send it directly.',
      bn: 'এই ওয়েবসাইটে এখনো সার্ভারের মাধ্যমে সরাসরি ইমেইল পাঠানোর ব্যবস্থা চালু নেই। তাই ফর্মটি পূরণ করে চাপলে আপনার তথ্যগুলো যাচাই করে সরাসরি আপনার ইমেইল অ্যাপে aurkoprotyoy@gmail.com ঠিকানায় একটি সাজানো খসড়া খুলে যাবে—সেখান থেকে আপনি নিজেই পাঠিয়ে দিতে পারবেন।',
    },
    form: {
      nameLabel: { en: 'Your Name', bn: 'আপনার নাম' },
      namePlaceholder: { en: 'Write your name', bn: 'আপনার নাম লিখুন' },
      emailLabel: { en: 'Your Email', bn: 'আপনার ইমেইল' },
      emailPlaceholder: { en: 'you@example.com', bn: 'you@example.com' },
      subjectLabel: { en: 'Subject', bn: 'বিষয়' },
      subjectPlaceholder: {
        en: 'e.g. Question about Sundarbans, feedback, or collaboration',
        bn: 'যেমন: সুন্দরবন নিয়ে প্রশ্ন, ওয়েবসাইটের মতামত বা কোনো আইডিয়া',
      },
      messageLabel: { en: 'Message', bn: 'বার্তা' },
      messagePlaceholder: {
        en: 'Write whatever is on your mind—a destination question, correction, or a quick hello.',
        bn: 'মনে যা আছে সহজভাবে লিখুন—কোনো জায়গা নিয়ে প্রশ্ন, তথ্য সংশোধন বা এমনিই একটা শুভেচ্ছা।',
      },
      submitBtn: { en: 'Compose in Email App', bn: 'ইমেইল অ্যাপে খসড়া খুলুন' },
      readyTitle: {
        en: 'Ready to Send From Your Email App',
        bn: 'ইমেইল অ্যাপ থেকে পাঠানোর জন্য তৈরি',
      },
      readyBody: {
        en: 'No message has been sent automatically by this website. We opened a pre-filled draft for your email app—please press Send there, or use the buttons below if your browser did not open it.',
        bn: 'এই ওয়েবসাইট থেকে স্বয়ংক্রিয়ভাবে কোনো বার্তা পাঠানো হয়নি। আপনার ইমেইল অ্যাপের জন্য তথ্যগুলো সাজিয়ে একটি খসড়া খোলা হয়েছে—সেখান থেকে সেন্ড বাটনে চাপুন, আর অ্যাপ না খুললে নিচের বাটনগুলো ব্যবহার করুন।',
      },
      editBtn: { en: 'Edit Message', bn: 'বার্তা পরিবর্তন করুন' },
      errName: { en: 'Please enter your name.', bn: 'অনুগ্রহ করে আপনার নাম লিখুন।' },
      errEmail: {
        en: 'Please enter a valid email address.',
        bn: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।',
      },
      errSubject: { en: 'Please add a short subject.', bn: 'অনুগ্রহ করে একটি সংক্ষিপ্ত বিষয় লিখুন।' },
      errMessage: {
        en: 'Please write a short message before continuing.',
        bn: 'অনুগ্রহ করে অন্তত কয়েক লাইনের একটি বার্তা লিখুন।',
      },
    },
    sidebarProfileTitle: { en: 'About the Founder', bn: 'যাঁর কাছে লিখছেন' },
    sidebarProfileBody: {
      en: 'Protyoy Habib Aurko (Aurko) — originally from Gaibandha & Mahimaganj, Bangladesh, currently studying Computer Engineering Diploma at Parul University, Gujarat, India.',
      bn: 'প্রত্যয় হাবিব অর্ক (অর্ক) — শিকড় বাংলাদেশের গাইবান্ধা ও মহিমাগঞ্জে। বর্তমানে ভারতের গুজরাটের পারুল ইউনিভার্সিটিতে কম্পিউটার ইঞ্জিনিয়ারিং ডিপ্লোমায় পড়াশোনা করছেন।',
    },
    sidebarTipsTitle: { en: 'Good Things to Include', bn: 'কী কী লিখতে পারেন' },
    sidebarPoints: [
      {
        title: { en: 'Destination Questions', bn: 'গন্তব্যের প্রশ্ন' },
        desc: {
          en: 'Mention the place, rough month, and whether you prefer slower walking, culture, or photography.',
          bn: 'জায়গার নাম, সম্ভাব্য মাস আর আপনার ভ্রমণের ধরনটা জানিয়ে রাখলে আলোচনা করতে সুবিধা হবে।',
        },
      },
      {
        title: { en: 'Feedback & Corrections', bn: 'মতামত ও তথ্য সংশোধন' },
        desc: {
          en: 'Spotted a detail, Bangla phrase, or footage credit that could be improved? Please flag it.',
          bn: 'কোনো তথ্য, বাংলা বানান বা ভিডিও ক্রেডিটে ভুল চোখে পড়লে অবশ্যই জানিয়ে দেবেন।',
        },
      },
    ],
  },

  notFoundPage: {
    kicker: { en: '404 · Page Not Found', bn: '৪০৪ · পৃষ্ঠা পাওয়া যায়নি' },
    title: { en: 'This Path Is Not on the Map', bn: 'এই পথটি মানচিত্রে নেই' },
    body: {
      en: 'The link you opened does not match any page on AURKO. Head back to the homepage or browse the destination index.',
      bn: 'আপনি যে ঠিকানায় ঢুকতে চেয়েছেন তা অর্ক-তে নেই। হোমপেজে ফিরে যেতে পারেন অথবা গন্তব্যের তালিকা দেখে নিতে পারেন।',
    },
    homeCta: { en: 'Return Home', bn: 'হোমপেজে ফিরুন' },
    destCta: { en: 'Browse Destinations', bn: 'গন্তব্য দেখুন' },
  },

  map: {
    kicker: { en: 'Route Sketch', bn: 'রুট মানচিত্র' },
    title: {
      en: 'Getting From Your City to the Region',
      bn: 'আপনার শহর থেকে গন্তব্যের পথ',
    },
    gatewayLabel: { en: 'Starting Gateway', bn: 'যাত্রার শহর' },
    gatewayAria: { en: 'Select starting city', bn: 'যাত্রার শহর বেছে নিন' },
    svgAria: {
      en: 'Simplified schematic map linking departure hubs to AURKO destinations',
      bn: 'প্রধান শহরগুলোর সঙ্গে অর্ক-র গন্তব্যগুলোর সংযোগ মানচিত্র',
    },
    fromPrefix: { en: 'From', bn: 'থেকে' },
    fromSuffix: { en: 'route sketch', bn: 'যাত্রাপথের ধারণা' },
    openNotes: { en: 'Read full notes', bn: 'বিস্তারিত পড়ুন' },
    enquireBtn: { en: 'Note', bn: 'লিখুন' },
    hubs: {
      kolkata: { en: 'Kolkata', bn: 'কলকাতা' },
      dhaka: { en: 'Dhaka', bn: 'ঢাকা' },
      delhi: { en: 'New Delhi', bn: 'নতুন দিল্লি' },
      london: { en: 'London', bn: 'লন্ডন' },
    },
    mapNote: {
      en: 'Schematic orientation only — distances are not to exact cartographic scale.',
      bn: 'এটি কেবল দিকনির্দেশের নকশা — প্রকৃত ভৌগোলিক স্কেলে আঁকা নয়।',
    },
    nodeSelectPrefix: { en: 'Select', bn: 'নির্বাচন করুন:' },
  },

  creditsModal: {
    title: { en: 'Hero Video Credits & Licences', bn: 'হিরো ভিডিও সূত্র ও লাইসেন্স' },
    intro: {
      en: 'Every clip playing in the homepage hero is served locally from a Pexels-licensed video file. No standard-licence YouTube videos are embedded or downloaded. Items marked pending should be double-checked on the source page before public launch.',
      bn: 'হোমপেজের হিরো অংশে চলা প্রতিটি ভিডিও পেক্সেলস লাইসেন্সপ্রাপ্ত ফাইল থেকে সরাসরি লোড হয়। কোনো স্ট্যান্ডার্ড-লাইসেন্স ইউটিউব ভিডিও ব্যবহার করা হয়নি। যেসব ক্রেডিটে “যাচাই বাকি” লেখা আছে, তা প্রকাশের আগে মূল পৃষ্ঠা থেকে মিলিয়ে নেওয়া প্রয়োজন।',
    },
    creatorLabel: { en: 'Creator', bn: 'নির্মাতা' },
    licenseLabel: { en: 'Licence', bn: 'লাইসেন্স' },
    sourceLabel: { en: 'Source Page', bn: 'মূল উৎস' },
    pendingFlag: { en: 'Needs verification', bn: 'যাচাই বাকি' },
    verifiedFlag: { en: 'Verified', bn: 'যাচাইকৃত' },
  },

  footer: {
    tagline: {
      en: 'A personal travel brand and bilingual journal created by Aurko—exploring Bangladesh, India, and quieter places beyond.',
      bn: 'অর্কের তৈরি একটি ব্যক্তিগত ভ্রমণ উদ্যোগ ও দ্বিভাষিক জার্নাল—বাংলাদেশ, ভারত আর বাইরের কিছু শান্ত গন্তব্যের খোঁজে।',
    },
    navigation: { en: 'Pages', bn: 'পাতাগুলো' },
    contactHeading: { en: 'Contact', bn: 'যোগাযোগ' },
    contactNote: {
      en: 'For travel questions, feedback, or project conversations:',
      bn: 'ভ্রমণ-প্রশ্ন, মতামত বা যেকোনো আলোচনায় সরাসরি লিখুন:',
    },
    creditsNote: {
      en: 'Personal travel project · No live bookings or unverified social links',
      bn: 'ব্যক্তিগত ভ্রমণ উদ্যোগ · কোনো লাইভ বুকিং বা অযাচাইকৃত সোশ্যাল লিংক নেই',
    },
    languageLabel: { en: 'Language', bn: 'ভাষা' },
    disclaimer: {
      en: 'Personal project by Protyoy Habib Aurko',
      bn: 'প্রত্যয় হাবিব অর্কের ব্যক্তিগত উদ্যোগ',
    },
    copyright: {
      en: '© 2026 AURKO · Protyoy Habib Aurko. All rights reserved.',
      bn: '© ২০২৬ অর্ক · প্রত্যয় হাবিব অর্ক। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
} as const;

export function t(obj: { en: string; bn: string }, lang: Language): string {
  return obj[lang];
}
