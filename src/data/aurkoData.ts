import {
  Destination,
  FlightCorridor,
  HostedTrip,
  JournalArticle,
  StayProperty,
} from '../types/travel';

export const DESTINATIONS: Destination[] = [
  {
    id: 'sundarbans-padma',
    slug: 'sundarbans-padma',
    region: 'bangladesh',
    regionLabel: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    title: {
      en: 'Sundarbans & Padma Riverlands',
      bn: 'সুন্দরবন ও পদ্মা অববাহিকা',
    },
    subtitle: {
      en: 'Tidal mangrove corridors aboard bespoke teakwood vessels',
      bn: 'কাঠের ঐতিহ্যবাহী বজরায় জোয়ার-ভাটার ম্যানগ্রোভ অভিযান',
    },
    country: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    bestSeason: { en: 'November – February', bn: 'নভেম্বর – ফেব্রুয়ারি' },
    idealDuration: { en: '5 – 6 Days', bn: '৫ – ৬ দিন' },
    pace: { en: 'Unhurried River Drift', bn: 'ধীরস্থির জলযাত্রা' },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.jpg',
    plateVariant: 'sundarbans',
    accentColor: '#1D5B4C',
    coordinates: '21°56′N 89°10′E',
    summary: {
      en: 'Glide past sunlit Nypa palms and mist-veiled creeks at dawn aboard small private river craft guided by local forest naturalists.',
      bn: 'ভোরের কুয়াশায় গোলপাতার বন ও নির্জন খাঁড়ির ভেতর দিয়ে স্থানীয় প্রকৃতিবিদদের সাথে ব্যক্তিগত নৌযানে নীরব জলভ্রমণ।',
    },
    editorialNote: {
      en: 'Anchored quietly off Kotka and Kochikhali, mornings begin with single-estate Sylheti tea on deck as kingfishers trace the tidal banks.',
      bn: 'কটকা ও কচিখালীর শান্ত জলে নোঙর ফেলে সিলেটি চায়ের উষ্ণতায় ভোর শুরু হয়, যখন মাছরাঙা পাখিরা নদীর তীর ছুঁয়ে উড়ে যায়।',
    },
    highlights: [
      { en: 'Dawn skiff excursions into quiet freshwater creeks', bn: 'ভোরে ছোট ডিঙি নৌকায় নির্জন খাঁড়ি ভ্রমণ' },
      { en: 'Private deck dining celebrating coastal Bengali cuisine', bn: 'নৌকার ডেকে উপকূলীয় বাংলার ঐতিহ্যবাহী আহার' },
      { en: 'Conversations with estuarine conservationists', bn: 'নদী ও বন সংরক্ষকদের সাথে নিবিড় আলাপচারিতা' },
    ],
  },
  {
    id: 'udaipur-mewar',
    slug: 'udaipur-mewar',
    region: 'india',
    regionLabel: { en: 'India', bn: 'ভারত' },
    title: {
      en: 'Udaipur & Mewar Highlands',
      bn: 'উদয়পুর ও মেওয়ার পর্বতমালা',
    },
    subtitle: {
      en: 'Sandstone courtyards, mirror lakes, and living miniature ateliers',
      bn: 'বেলেপাথরের অলিন্দ, শান্ত হ্রদ ও চিত্রকলার প্রাচীন স্টুডিও',
    },
    country: { en: 'India', bn: 'ভারত' },
    bestSeason: { en: 'October – March', bn: 'অক্টোবর – মার্চ' },
    idealDuration: { en: '5 – 7 Days', bn: '৫ – ৭ দিন' },
    pace: { en: 'Architectural & Cultural', bn: 'স্থাপত্য ও সংস্কৃতি' },
    image: '/src/assets/images/dest_rajasthan_palace_1797350424752.jpg',
    plateVariant: 'udaipur',
    accentColor: '#C49A45',
    coordinates: '24°35′N 73°42′E',
    summary: {
      en: 'Beyond the postcard lakefront lies a slower Mewar of restored havelis, Aravalli leopard hills, and multi-generational pigment painters.',
      bn: 'পরিচিত হ্রদের দৃশ্যপট ছাড়িয়েও মেওয়ারে রয়েছে সংরক্ষিত হাভেলি, আরাবল্লি পাহাড় এবং বংশপরম্পরায় টিকে থাকা ক্ষুদ্রচিত্র শিল্পীদের কর্মশালা।',
    },
    editorialNote: {
      en: 'We pair two lakeside heritage suites with three days in the quiet Deogarh and Jawai countryside for balance.',
      bn: 'হ্রদতীরের ঐতিহ্যবাহী প্রাসাদে অবস্থানের সাথে দেওগড় ও জাওয়াইয়ের নির্জন গ্রামাঞ্চলে তিন দিনের প্রশান্ত অধ্যায় যুক্ত করা হয়।',
    },
    highlights: [
      { en: 'Early morning private boat crossing on Lake Pichola', bn: 'পিছোলা হ্রদে সূর্যোদয়ের নির্জন নৌযাত্রা' },
      { en: 'Private studio visit with stone-pigment miniature artists', bn: 'প্রাকৃতিক রঙে আঁকা ক্ষুদ্রচিত্র শিল্পীদের সাথে সাক্ষাৎ' },
      { en: 'Sunset walk across restored stepwells of Mewar', bn: 'মেওয়ারের প্রাচীন ধাপকূপের পাশে গোধূলি ভ্রমণ' },
    ],
  },
  {
    id: 'kyoto-uji',
    slug: 'kyoto-uji',
    region: 'international',
    regionLabel: { en: 'International', bn: 'আন্তর্জাতিক' },
    title: {
      en: 'Kyoto & Uji Tea Valleys',
      bn: 'কিয়োটো ও উজি চা উপত্যকা',
    },
    subtitle: {
      en: 'Timber machiya houses, moss temples, and centuries-old tea kilns',
      bn: 'কাঠের ঐতিহ্যবাহী গৃহ, শ্যাওলা-ঢাকা বাগান ও শতাব্দী প্রাচীন চা-বাগিচা',
    },
    country: { en: 'Japan', bn: 'জাপান' },
    bestSeason: { en: 'April & November', bn: 'এপ্রিল ও নভেম্বর' },
    idealDuration: { en: '7 – 9 Days', bn: '৭ – ৯ দিন' },
    pace: { en: 'Contemplative Craft', bn: 'ধ্যানমগ্ন কারুশিল্প' },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.jpg',
    plateVariant: 'kyoto',
    accentColor: '#C85A32',
    coordinates: '35°00′N 135°46′E',
    summary: {
      en: 'Step away from crowded bamboo avenues into private garden temples, cedar-scented ryokans, and riverine tea farms south of Kyoto.',
      bn: 'ভিড় এড়িয়ে কিয়োটোর নিভৃত বাগান-মন্দির, দেবদারু কাঠের রিওকান এবং উজি নদীর তীরবর্তী প্রাচীন চা-বাগানের প্রশান্তি।',
    },
    editorialNote: {
      en: 'Specially calibrated for Indian and Bangladeshi travellers seeking vegetarian kaiseki options and unhurried morning schedules.',
      bn: 'দক্ষিণ এশীয় ভ্রমণকারীদের জন্য নিরামিষ কাইসেকি আহার ও ধীরস্থির সকালের সময়সূচির বিশেষ ব্যবস্থা।',
    },
    highlights: [
      { en: 'Private dawn access to a 16th-century Zen moss garden', bn: 'ষোড়শ শতাব্দীর জেন উদ্যানের নির্জন প্রাতঃভ্রমণ' },
      { en: 'Tencha and gyokuro harvest tasting in Uji', bn: 'উজি উপত্যকায় ঐতিহ্যবাহী চা আস্বাদন' },
      { en: 'Curated ceramic and washi paper studio introductions', bn: 'মৃৎশিল্প ও হস্তনির্মিত কাগজ শিল্পীদের স্টুডিও পরিদর্শন' },
    ],
  },
  {
    id: 'ladakh-nubra',
    slug: 'ladakh-nubra',
    region: 'india',
    regionLabel: { en: 'India', bn: 'ভারত' },
    title: {
      en: 'Ladakh & Indus High Valleys',
      bn: 'লাদাখ ও সিন্ধু উচ্চ উপত্যকা',
    },
    subtitle: {
      en: 'High-altitude monasteries, apricot orchards, and obsidian night skies',
      bn: 'উচ্চগিরির মঠ, খুবানি বাগান ও তারাভরা রাত্রির আকাশ',
    },
    country: { en: 'India', bn: 'ভারত' },
    bestSeason: { en: 'June – September', bn: 'জুন – সেপ্টেম্বর' },
    idealDuration: { en: '7 – 8 Days', bn: '৭ – ৮ দিন' },
    pace: { en: 'Gradual Acclimatisation', bn: 'ধীর অভিযোজন' },
    image: '/src/assets/images/trip_himalayan_expedition_1797350425096.jpg',
    plateVariant: 'ladakh',
    accentColor: '#284673',
    coordinates: '34°09′N 77°34′E',
    summary: {
      en: 'Designed around gentle elevation pacing, staying in sunlit rammed-earth lodges along the Indus and Shayok river confluences.',
      bn: 'উচ্চতার সাথে শরীরকে ধীরভাবে মানিয়ে নেওয়ার ছন্দে সাজানো, সিন্ধু ও শায়ক নদীর তীরের মাটির তৈরি উষ্ণ লজে অবস্থান।',
    },
    editorialNote: {
      en: 'We prioritize lower-altitude Sham Valley lodges for the first three nights before ascending toward Nubra and Pangong.',
      bn: 'নুব্রা ও প্যাংগং যাত্রার আগে প্রথম তিন রাত কম উচ্চতার শ্যাম উপত্যকায় বিশ্রামের পরিকল্পনা রাখা হয়।',
    },
    highlights: [
      { en: 'Morning prayers at Thiksey and Alchi monastic murals', bn: 'থিকসে মঠের প্রাতঃপ্রার্থনা ও আলচির প্রাচীন দেয়ালচিত্র দর্শন' },
      { en: 'Guided dark-sky astronomy evening at 3,500 metres', bn: '৩,৫০০ মিটার উচ্চতায় রাতের আকাশ ও নক্ষত্র পর্যবেক্ষণ' },
      { en: 'Farm-table Ladakhi barley & sea-buckthorn dining', bn: 'স্থানীয় যব ও সি-বাকথর্ন সমৃদ্ধ পাহাড়ি আহার' },
    ],
  },
  {
    id: 'sylhet-sreemangal',
    slug: 'sylhet-sreemangal',
    region: 'bangladesh',
    regionLabel: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    title: {
      en: 'Sylhet & Sreemangal Tea Hills',
      bn: 'সিলেট ও শ্রীমঙ্গল চা-অরণ্য',
    },
    subtitle: {
      en: 'Monsoon mist, rolling emerald tea slopes, and tranquil haor wetlands',
      bn: 'বর্ষার মেঘ, সবুজ চা-বাগানের ঢাল এবং বিস্তীর্ণ হাওরের জলরাশি',
    },
    country: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    bestSeason: { en: 'September – February', bn: 'সেপ্টেম্বর – ফেব্রুয়ারি' },
    idealDuration: { en: '4 – 5 Days', bn: '৪ – ৫ দিন' },
    pace: { en: 'Sanctuary Retreat', bn: 'নির্জন অবকাশ' },
    image: '/src/assets/images/dest_sylhet_tea_mist_1797351103950.jpg',
    plateVariant: 'sylhet',
    accentColor: '#1D5B4C',
    coordinates: '24°18′N 91°44′E',
    summary: {
      en: 'A sanctuary of quiet veranda mornings above rain-washed tea slopes, Lawachara forest trails, and migratory bird wetlands.',
      bn: 'বৃষ্টিভেজা চা-বাগানের বারান্দায় শান্ত সকাল, লাউয়াছড়ার অরণ্য পথ এবং পাখিদের অভয়ারণ্য বাইক্কা বিলের নৈঃশব্দ্য।',
    },
    editorialNote: {
      en: 'Ideal as a restorative weekend or combined with Dhaka heritage walks for international visitors discovering eastern Bengal.',
      bn: 'সংক্ষিপ্ত প্রশান্ত অবকাশ কিংবা ঢাকার ঐতিহ্য-ভ্রমণের সাথে যুক্ত করে পূর্ব বাংলাকে জানার জন্য অনন্য।',
    },
    highlights: [
      { en: 'Heritage planter bungalow stays amidst private tea estates', bn: 'ঐতিহ্যবাহী চা-বাগানের বাংলোয় নিরিবিলি অবস্থান' },
      { en: 'Guided dawn canopy walk in Lawachara National Park', bn: 'ভোরের আলোয় লাউয়াছড়া বনে গাইডেড পদযাত্রা' },
      { en: 'Slow wooden boat drift across Baikka Beel wetlands', bn: 'বাইক্কা বিলের শান্ত জলে পাখি পর্যবেক্ষণ ও নৌভ্রমণ' },
    ],
  },
  {
    id: 'ravello-amalfi',
    slug: 'ravello-amalfi',
    region: 'international',
    regionLabel: { en: 'International', bn: 'আন্তর্জাতিক' },
    title: {
      en: 'Ravello & Amalfi Cliffside',
      bn: 'রাভেলো ও আমালফি উপকূল',
    },
    subtitle: {
      en: 'High cliff gardens, limestone paths, and chamber music terraces',
      bn: 'পাহাড়চূড়ার উদ্যান, চুনাপাথরের পায়ে হাঁটা পথ ও সুরের বারান্দা',
    },
    country: { en: 'Italy', bn: 'ইতালি' },
    bestSeason: { en: 'May & September – October', bn: 'মে ও সেপ্টেম্বর – অক্টোবর' },
    idealDuration: { en: '6 Days', bn: '৬ দিন' },
    pace: { en: 'Coastal Reverie', bn: 'উপকূলীয় প্রশান্তি' },
    image: '/src/assets/images/dest_ravello_amalfi_1797351105520.jpg',
    plateVariant: 'amalfi',
    accentColor: '#284673',
    coordinates: '40°39′N 14°36′E',
    summary: {
      en: 'Perched 350 metres above the Tyrrhenian sea, Ravello swaps coastal traffic for medieval gardens, lemon groves, and quiet terraces.',
      bn: 'তিরহেনিয়ান সাগরের ৩৫০ মিটার উঁচুতে অবস্থিত রাভেলোয় কোলাহলের বদলে রয়েছে মধ্যযুগীয় বাগান, লেবু বীথি ও শান্ত সমুদ্র-বারান্দা।',
    },
    editorialNote: {
      en: 'We schedule shoulder-month stays in May and late September when the coastal trails are uncrowded and light is softest.',
      bn: 'কোলাহল এড়াতে ও কোমল সূর্যালোক উপভোগ করতে মে কিংবা সেপ্টেম্বরের শেষভাগে এই ভ্রমণটি সবচেয়ে উপযুক্ত।',
    },
    highlights: [
      { en: 'Private limestone walking route from Ravello to Minori', bn: 'রাভেলো থেকে মিনোরি পর্যন্ত লেবু-বাগানের পায়ে হাঁটা পথ' },
      { en: 'Day sail aboard a wooden gozzo along quiet sea coves', bn: 'কাঠের ঐতিহ্যবাহী নৌযানে উপকূলীয় গুহা দর্শন' },
      { en: 'Evening chamber recital overlooking Villa Cimbrone cliffs', bn: 'ভিলা সিমব্রোনের পাহাড়ি বাগানে সন্ধ্যার ধ্রুপদী সংগীত' },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'following-the-tide-sundarbans',
    kicker: { en: 'Field Dispatch · Bengal', bn: 'মাঠপর্যায়ের নোট · বাংলা' },
    title: {
      en: 'Following the Tide: Dawn Along the Sundarbans',
      bn: 'জোয়ারের অনুসারী: সুন্দরবনের ভোরের আখ্যান',
    },
    excerpt: {
      en: 'Why the world’s largest mangrove delta asks us to surrender fixed clocks and travel instead by lunar water.',
      bn: 'বিশ্বের বৃহত্তম ম্যানগ্রোভ বদ্বীপে ঘড়ির কাঁটা নয়, বরং চাঁদ ও জোয়ার-ভাটার ছন্দে ভ্রমণের অভিজ্ঞতা।',
    },
    author: { en: 'Rituparna Chatterjee', bn: 'ঋতুপর্ণা চ্যাটার্জি' },
    publishedDate: { en: 'November 2026', bn: 'নভেম্বর ২০২৬' },
    readTime: { en: '6 min read', bn: '৬ মিনিটের পাঠ' },
    location: { en: 'Khulna & Kotka, Bangladesh', bn: 'খুলনা ও কটকা, বাংলাদেশ' },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.jpg',
    plateVariant: 'sundarbans',
    pullQuote: {
      en: 'In the mangrove channels, silence is never empty; it is textured by oar-strokes, mudskippers, and shifting tides.',
      bn: 'বাদাবনের খাঁড়িতে নীরবতা কখনোই শূন্য নয়; বৈঠার ছলাৎ শব্দ, বাতাস আর জোয়ারের টানে তা জীবন্ত হয়ে থাকে।',
    },
    marginNote: {
      en: 'Note: Best observed between November and February when river mist clears shortly after 06:30 local time.',
      bn: 'নোট: নভেম্বর থেকে ফেব্রুয়ারির মধ্যে সকাল ৬:৩০-এর পর কুয়াশা কাটতে শুরু করলে এই দৃশ্য সবচেয়ে সুন্দরভাবে ধরা পড়ে।',
    },
    body: {
      en: [
        'At five-thirty in the morning, the Passur river holds the colour of hammered pewter. On the foredeck of our wooden boat, brass lanterns cast a small amber ring onto the railing while the crew unties lines without a spoken word. In the Sundarbans, sound travels cleanly across miles of brackish water, so conversation instinctively softens to match the water.',
        'Travellers arriving from Dhaka or Kolkata often carry urban urgency into their first afternoon—checking itineraries, asking for arrival times at the next watchtower. Yet by the second tide, the delta gently rewrites those habits. Whether you enter a narrow creek depends on the moon, not a printed schedule.',
        'At Kotka, we transfer into shallow wooden skiffs just as pale sunlight reaches the crowns of Sundari and Gewa trees. Above the waterline, white-bellied sea eagles survey the bend while estuarine crocodiles slip quietly off warm mudbanks. Nothing here performs for the camera; the luxury is simply being unhurried witness to a forest that breathes twice every twenty-four hours.',
      ],
      bn: [
        'ভোর সাড়ে পাঁচটায় পশুর নদীর জল থাকে ম্লান রুপালি রঙের। কাঠের বজরার সামনের ডেকে পিতলের লণ্ঠন তখন রেলিংয়ে মৃদু সোনালি আলো ছড়ায়, আর মাঝিমাল্লারা নিঃশব্দে নোঙর তোলেন। সুন্দরবনের নোনাজলের ওপর দিয়ে শব্দ বহুদূর পর্যন্ত ভেসে যায়, তাই মানুষের কথাবার্তাও আপনাআপনি সংযত হয়ে আসে।',
        'ঢাকা বা কলকাতা থেকে আসা ভ্রমণকারীরা প্রথম বিকেলে প্রায়ই শহরের তাড়াহুড়ো সঙ্গে করে নিয়ে আসেন—পরবর্তী গন্তব্যে কখন পৌঁছানো যাবে তার হিসাব কষেন। কিন্তু দ্বিতীয় জোয়ার আসতেই বদ্বীপ সেই অভ্যাস বদলে দেয়। কোন সরু খাঁড়িতে নৌকা ঢুকবে তা ঘড়ি নয়, নির্ধারণ করে চাঁদ ও জলের উচ্চতা।',
        'কটকার কাছে যখন আমরা ছোট ডিঙি নৌকায় উঠি, তখন সবেমাত্র সুন্দরী ও গেওয়া গাছের মাথায় সকালের নরম রোদ এসে পড়েছে। নদীর বাঁকে শঙ্খচিল উড়ে বেড়ায়, আর কাদার তীর থেকে নিঃশব্দে জলে নেমে যায় কুমির। এখানে কোনো আয়োজিত প্রদর্শনী নেই; প্রকৃত বিলাসিতা হলো দিনে দুবার শ্বাস নেওয়া এই অরণ্যকে ধীরস্থিরভাবে অনুভব করা।',
      ],
    },
  },
  {
    id: 'sandstone-still-water-udaipur',
    kicker: { en: 'Architecture · Rajasthan', bn: 'স্থাপত্য · রাজস্থান' },
    title: {
      en: 'Sandstone & Still Water: Quiet Architecture in Mewar',
      bn: 'বেলেপাথর ও স্থির জল: মেওয়ারের নীরব স্থাপত্য',
    },
    excerpt: {
      en: 'How lime-plastered jharokhas, deep courtyards, and stepped ghats turn harsh desert light into cool interior calm.',
      bn: 'চুন-সুরকির ঝরোখা, অভ্যন্তরীণ উঠোন ও পাথুরে ঘাট কীভাবে মরুভূমির প্রখর আলোকে শীতল প্রশান্তিতে রূপান্তরিত করে।',
    },
    author: { en: 'Devraj Rathore', bn: 'দেবরাজ রাঠোর' },
    publishedDate: { en: 'October 2026', bn: 'অক্টোবর ২০২৬' },
    readTime: { en: '5 min read', bn: '৫ মিনিটের পাঠ' },
    location: { en: 'Udaipur, India', bn: 'উদয়পুর, ভারত' },
    image: '/src/assets/images/dest_rajasthan_palace_1797350424752.jpg',
    plateVariant: 'udaipur',
    pullQuote: {
      en: 'Mewar stone does not fight the sun; it filters, bounces, and cools it across three layers of carved shadow.',
      bn: 'মেওয়ারের পাথর রোদের সাথে লড়াই করে না; বরং খোদাই করা ছায়ার স্তর দিয়ে তাকে শীতল আলোয় পরিণত করে।',
    },
    marginNote: {
      en: 'Architectural focus: Araish lime plaster polished with marble dust and agate stones keeps interiors naturally cool.',
      bn: 'স্থাপত্য তথ্য: মার্বেল গুঁড়ো ও চুন দিয়ে তৈরি আলাইশ পলেস্তারা ঘরের ভেতর প্রাকৃতিকভাবেই শীতল রাখে।',
    },
    body: {
      en: [
        'Stand beneath a cusped sandstone colonnade overlooking Lake Pichola at 06:45, and you understand why Mewar builders treated water as an architectural material equal to marble. Before the afternoon breeze rises, the lake doubles every dome and lantern, turning the horizon into a still mirror.',
        'True luxury in Udaipur rarely announces itself in chandeliered lobbies. Instead, it lives in small restored family havelis tucked behind brass-studded wooden doors—places where lime-washed walls stay cool through midday and breakfast arrives on hand-beaten thalis beside courtyard frangipani trees.',
        'During our hosted architectural walks, guests spend time not with souvenir markets, but with master stone-carvers and pigment grinders whose families have maintained these lakeside terraces for six generations.',
      ],
      bn: [
        'সকাল পৌনে সাতটায় পিছোলা হ্রদের দিকে মুখ করা বেলেপাথরের খিলানের নিচে দাঁড়ালে বোঝা যায় কেন মেওয়ারের স্থপতিরা জলকে মার্বেলের মতোই গুরুত্বপূর্ণ উপাদান হিসেবে দেখতেন। দুপুরের বাতাস ওঠার আগে স্থির হ্রদে প্রতিটি গম্বুজ ও স্তম্ভের প্রতিবিম্ব ভেসে ওঠে।',
        'উদয়পুরের প্রকৃত আভিজাত্য বড় ঝাড়বাতিতে নয়, বরং পিতলের কারুকাজ করা কাঠের দরজার আড়ালে লুকিয়ে থাকা পুনরুদ্ধার করা পারিবারিক হাভেলিগুলোতে। সেখানে চুন-সুরকির দেয়াল দুপুরেও শীতল থাকে, আর উঠোনের কাঠগোলাপ গাছের নিচে পরিবেশিত হয় সকালের প্রাতরাশ।',
        'আমাদের স্থাপত্যভিত্তিক ভ্রমণে অতিথিরা ব্যস্ত বাজারের বদলে সময় কাটান পাথর খোদাইকারী ও প্রাকৃতিক রঙ প্রস্তুতকারক শিল্পীদের সাথে, যাঁদের পরিবার প্রজন্মের পর প্রজন্ম এই প্রাসাদ ও ঘাটগুলোর যত্ন নিয়ে চলেছেন।',
      ],
    },
  },
  {
    id: 'tea-smoke-and-cedar-kyoto',
    kicker: { en: 'Craft & Memory · Japan', bn: 'কারুশিল্প · জাপান' },
    title: {
      en: 'Tea Smoke & Cedar: Three Mornings in Uji and Kyoto',
      bn: 'চায়ের ধোঁয়া ও দেবদারু: উজি ও কিয়োটোর তিনটি সকাল',
    },
    excerpt: {
      en: 'Tracing parallels between Bengali tea culture and Kyoto’s quiet temple gardens during late autumn mist.',
      bn: 'শরতের কুয়াশায় কিয়োটোর মন্দির উদ্যান এবং বাংলার চা-সংস্কৃতির মাঝে সূক্ষ্ম মিলগুলোর সন্ধান।',
    },
    author: { en: 'Malabika Sen', bn: 'মালবিকা সেন' },
    publishedDate: { en: 'September 2026', bn: 'সেপ্টেম্বর ২০২৬' },
    readTime: { en: '7 min read', bn: '৭ মিনিটের পাঠ' },
    location: { en: 'Kyoto & Uji, Japan', bn: 'কিয়োটো ও উজি, জাপান' },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.jpg',
    plateVariant: 'kyoto',
    pullQuote: {
      en: 'Both Darjeeling and Uji understand that mist is not an interruption to the view—it is half the flavour.',
      bn: 'দার্জিলিং আর উজি—উভয় স্থানই জানে যে কুয়াশা দৃশ্যের বাধা নয়, বরং চায়ের আসল স্বাদের অর্ধেকটাই তাতে লুকিয়ে থাকে।',
    },
    marginNote: {
      en: 'Curator’s tip: Travel by local Keihan rail from Kyoto Demachiyanagi to Uji before 08:00 for empty riverside walks.',
      bn: 'টিপস: সকাল ৮টার আগে কেইহান রেলে উজি পৌঁছালে নদীর ধারের নির্জন পথ একান্তে উপভোগ করা যায়।',
    },
    body: {
      en: [
        'For travellers raised between Kolkata’s morning tea stalls and Sylhet’s misty slopes, arriving in Uji feels surprisingly familiar. Half an hour south of Kyoto, the Uji River runs brisk and clear beneath arched bridges while cedar-roofed tea merchants roast hojicha leaves in cast-iron drums, filling stone alleys with warm toasted fragrance.',
        'At AURKO, we build Kyoto itineraries around what happens before nine in the morning and after five in the evening—when tour coaches depart and temple gardens return to moss, gravel rakes, and dripping eaves.',
        'Staying in a seven-room timber sanctuary rather than a skyscraper hotel lets you hear rain on hinoki cypress beams and step directly into quiet neighbourhood lanes.',
      ],
      bn: [
        'কলকাতার সকালের চায়ের আড্ডা আর সিলেটের কুয়াশাচ্ছন্ন পাহাড়ের স্মৃতি নিয়ে উজিতে পৌঁছলে এক অদ্ভুত চেনা অনুভূতি হয়। কিয়োটো থেকে আধঘণ্টা দক্ষিণে উজি নদীর স্বচ্ছ স্রোত বয়ে চলেছে, আর পাথুরে গলিতে কাঠের ছাউনি দেওয়া পুরোনো চায়ের দোকানে ভাজা পাতার উষ্ণ সুবাস ভেসে বেড়ায়।',
        'অর্ক-তে আমরা কিয়োটোর ভ্রমণসূচি সাজাই সকাল নয়টার আগে এবং বিকেল পাঁচটার পরের সময়কে কেন্দ্র করে—যখন পর্যটকদের কোলাহল থেমে যায় এবং মন্দিরের বাগান ফিরে পায় শ্যাওলা আর পাথরের নৈঃশব্দ্য।',
        'বড় বহুতল হোটেলের বদলে সাতটি কক্ষের কাঠের ঐতিহ্যবাহী আবাসে থাকলে হিনোকি কাঠের চালে বৃষ্টির শব্দ শোনা যায় এবং সরাসরি পাড়ার শান্ত গলিতে বেরিয়ে আসা যায়।',
      ],
    },
  },
  {
    id: 'field-notes-desk-archive',
    kicker: { en: 'Curator Notes · Atelier', bn: 'কিউরেটর নোট · স্টুডিও' },
    title: {
      en: 'The Slow Notebook: How We Scout Every Route',
      bn: 'ধীরগতির নোটবুক: যেভাবে আমরা প্রতিটি পথ নির্বাচন করি',
    },
    excerpt: {
      en: 'Why paper maps, off-season conversations, and small family-run kitchens guide AURKO far better than algorithms.',
      bn: 'অ্যালগরিদমের বদলে কাগজের মানচিত্র, অফ-সিজনের আলাপ ও পারিবারিক হেঁশেল কেন আমাদের ভ্রমণ পথনির্দেশের মূল ভিত্তি।',
    },
    author: { en: 'Arjun & Nafisa Chowdhury', bn: 'অর্জুন ও নাফিসা চৌধুরী' },
    publishedDate: { en: 'August 2026', bn: 'আগস্ট ২০২৬' },
    readTime: { en: '4 min read', bn: '৪ মিনিটের পাঠ' },
    location: { en: 'Kolkata & Dhaka', bn: 'কলকাতা ও ঢাকা' },
    image: '/src/assets/images/journal_editorial_desk_1797350427410.jpg',
    plateVariant: 'sylhet',
    pullQuote: {
      en: 'A route is only worth recommending if we know the name of the boatman, the morning baker, and the hour the light changes.',
      bn: 'একটি ভ্রমণপথ তখনই সুপারিশযোগ্য হয়, যখন আমরা মাঝির নাম, ভোরের কারিগর এবং আলো বদলানোর সময়টুকু নিজ চোখে চিনি।',
    },
    marginNote: {
      en: 'From the AURKO archive: Every destination dossier is updated twice a year following monsoon and winter field visits.',
      bn: 'অর্ক আর্কাইভ থেকে: বর্ষা ও শীতকালীন মাঠপর্যায়ের সফরের পর বছরে দুবার প্রতিটি গন্তব্যের তথ্য হালনাগাদ করা হয়।',
    },
    body: {
      en: [
        'Every destination on AURKO begins not on a spreadsheet, but in a linen-bound field notebook filled during shoulder-season journeys. We travel when monsoon clouds still linger over Sylhet or just before tourist lodges open in Ladakh, because that is when hosts have time to speak honestly about how their place works.',
        'We note practical realities that brochures skip: which side of a valley loses sunlight by four in the afternoon, which flight connection out of Dhaka or Kolkata leaves uncomfortable midnight layovers, and which heritage guesthouse still cooks seasonal greens from its own kitchen garden.',
        'When you write to our travel desk, you are speaking directly with the people who walked those paths and kept those notes.',
      ],
      bn: [
        'অর্ক-র প্রতিটি গন্তব্যের সূচনা হয় না কোনো ডিজিটাল তালিকা থেকে, বরং অফ-সিজন সফরে লেখা লিনেন-বাঁধাই নোটবুক থেকে। সিলেটে বর্ষার শেষ মেঘ থাকতেই কিংবা লাদাখে পর্যটকদের ভিড় শুরুর আগেই আমরা ভ্রমণ করি, কারণ তখন স্থানীয় আতিথেয়তাদাতারা মনের কথা বলার অবসর পান।',
        'সাধারণ ব্রোশিওরে যে বাস্তব তথ্যগুলো বাদ পড়ে, আমরা সেগুলোই লিপিবদ্ধ করি—পাহাড়ের কোন দিকে বিকেল চারটায় ছায়া নামে, ঢাকা বা কলকাতা থেকে কোন ফ্লাইট সংযোগটি ক্লান্তিকর, কিংবা কোন অতিথিবাড়ি নিজেদের বাগানের মৌসুমী শাকসবজি দিয়ে রান্না করে।',
        'আমাদের ভ্রমণ ডেস্কে লিখলে আপনি সরাসরি সেই মানুষগুলোর সাথেই কথা বলবেন, যাঁরা নিজেরা এই পথ হেঁটেছেন।',
      ],
    },
  },
];

export const STAY_PROPERTIES: StayProperty[] = [
  {
    id: 'jagat-courtyard-udaipur',
    name: { en: 'Rathore Bagh Lake House', bn: 'রাঠোর বাগ লেক হাউস' },
    location: { en: 'Lake Pichola, Udaipur, India', bn: 'পিছোলা হ্রদ, উদয়পুর, ভারত' },
    region: 'india',
    architecturalStyle: { en: '18th-Century Restored Haveli', bn: 'অষ্টাদশ শতাব্দীর পুনরুদ্ধারকৃত হাভেলি' },
    seasonality: { en: 'October – March', bn: 'অক্টোবর – মার্চ' },
    suiteCount: { en: '14 Courtyard Suites', bn: '১৪টি উঠোন-সংলগ্ন স্যুইট' },
    image: '/src/assets/images/dest_rajasthan_palace_1797350424752.jpg',
    plateVariant: 'udaipur',
    description: {
      en: 'An intimate sandstone residence set directly on the quieter western bank of Lake Pichola, featuring carved jharokha alcoves and sunset dining terraces.',
      bn: 'পিছোলা হ্রদের শান্ত পশ্চিম তীরে অবস্থিত বেলেপাথরের নিভৃত আবাস, যেখানে খোদাই করা ঝরোখা ও সূর্যাস্তের বারান্দা রয়েছে।',
    },
    curationNote: {
      en: 'Best suited for couples or multi-generational families seeking private lake crossings without large hotel crowds.',
      bn: 'বড় হোটেলের ভিড় ছাড়া একান্তে হ্রদ ভ্রমণ ও পারিবারিক অবকাশের জন্য আদর্শ।',
    },
  },
  {
    id: 'morn-vessel-sundarbans',
    name: { en: 'The Shonar Tori River Vessel', bn: 'সোনার তরী রিভার ভেসেল' },
    location: { en: 'Khulna & Sundarbans, Bangladesh', bn: 'খুলনা ও সুন্দরবন, বাংলাদেশ' },
    region: 'bangladesh',
    architecturalStyle: { en: 'Handcrafted Teak Expedition Craft', bn: 'হস্তনির্মিত সেগুন কাঠের বজরা' },
    seasonality: { en: 'November – February', bn: 'নভেম্বর – ফেব্রুয়ারি' },
    suiteCount: { en: '5 Private Cabins', bn: '৫টি ব্যক্তিগত কেবিন' },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.jpg',
    plateVariant: 'sundarbans',
    description: {
      en: 'Built by traditional Bengal boatwrights with silent shallow-draft cruising, wrap-around cane verandas, and an onboard naturalist library.',
      bn: 'বাংলার ঐতিহ্যবাহী কারিগরদের হাতে তৈরি শান্ত ইঞ্জিনচালিত কাঠের বজরা, চারপাশে বেতের বারান্দা ও প্রকৃতিবিষয়ক গ্রন্থাগারসহ।',
    },
    curationNote: {
      en: 'Available for full private charters or small-group winter hosted departures.',
      bn: 'সম্পূর্ণ ব্যক্তিগত ভাড়া কিংবা শীতকালীন সীমিত আসনের হোস্টেড সফরের জন্য উপযুক্ত।',
    },
  },
  {
    id: 'kamo-timber-kyoto',
    name: { en: 'Kamo Koto Timber Ryokan', bn: 'কামো কোতো টিম্বার রিওকান' },
    location: { en: 'Higashiyama Ward, Kyoto, Japan', bn: 'হিগাশিয়ামা, কিয়োটো, জাপান' },
    region: 'international',
    architecturalStyle: { en: 'Cedar & Washi Machiya Sanctuary', bn: 'দেবদারু ও ওয়াশি কাগজের মাচিয়া আবাস' },
    seasonality: { en: 'Year-Round · Peak Apr & Nov', bn: 'সারা বছর · সেরা এপ্রিল ও নভেম্বর' },
    suiteCount: { en: '7 Garden Pavilions', bn: '৭টি বাগান-সংলগ্ন প্যাভিলিয়ন' },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.jpg',
    plateVariant: 'kyoto',
    description: {
      en: 'Tucked along a stone canal away from main avenues, each suite opens onto a private moss courtyard with soaking tubs carved from hinoki wood.',
      bn: 'মূল সড়ক থেকে দূরে পাথুরে খালের পাশে অবস্থিত, প্রতিটি কক্ষের সাথে রয়েছে ব্যক্তিগত শ্যাওলা উদ্যান ও হিনোকি কাঠের স্নানাগার।',
    },
    curationNote: {
      en: 'Kitchen accommodates vegetarian and pescatarian kaiseki menus with 72 hours advance notice.',
      bn: 'আগে থেকে জানালে নিরামিষ ও মাছভিত্তিক বিশেষ কাইসেকি খাবারের সুব্যবস্থা রয়েছে।',
    },
  },
  {
    id: 'indus-stone-ladakh',
    name: { en: 'Stok Ridge Earth Lodge', bn: 'স্টক রিজ আর্থ লজ' },
    location: { en: 'Indus Valley, Ladakh, India', bn: 'সিন্ধু উপত্যকা, লাদাখ, ভারত' },
    region: 'india',
    architecturalStyle: { en: 'Passive-Solar Rammed Earth', bn: 'সৌর-উষ্ণ মাটির স্থাপত্য' },
    seasonality: { en: 'May – October', bn: 'মে – অক্টোবর' },
    suiteCount: { en: '9 Mountain Suites', bn: '৯টি পর্বতমুখী স্যুইট' },
    image: '/src/assets/images/trip_himalayan_expedition_1797350425096.jpg',
    plateVariant: 'ladakh',
    description: {
      en: 'Constructed using local sun-dried mud bricks and poplar timber, offering uninterrupted views across the Stok Kangri massif and Indus river bend.',
      bn: 'স্থানীয় মাটির ইট ও পপলার কাঠে নির্মিত এই লজ থেকে স্টক কাংরি শৃঙ্গ ও সিন্ধু নদীর বাঁকের অবারিত দৃশ্য দেখা যায়।',
    },
    curationNote: {
      en: 'Equipped with quiet medical-grade oxygen enrichment on request for comfortable high-altitude sleep.',
      bn: 'উচ্চতায় আরামদায়ক ঘুমের জন্য অনুরোধে অক্সিজেন সহায়তার সুব্যবস্থা রয়েছে।',
    },
  },
  {
    id: 'sreemangal-tea-bungalow',
    name: { en: 'Burra Sahib Tea Bungalow', bn: 'বড় সাহেব টি বাংলো' },
    location: { en: 'Sreemangal, Sylhet Division, Bangladesh', bn: 'শ্রীমঙ্গল, সিলেট বিভাগ, বাংলাদেশ' },
    region: 'bangladesh',
    architecturalStyle: { en: '1930s Heritage Estate Veranda', bn: '১৯৩০-এর দশকের ঐতিহ্যবাহী চা-বাংলো' },
    seasonality: { en: 'September – March', bn: 'সেপ্টেম্বর – মার্চ' },
    suiteCount: { en: '4 Estate Rooms', bn: '৪টি এস্টেট কক্ষ' },
    image: '/src/assets/images/dest_sylhet_tea_mist_1797351103950.jpg',
    plateVariant: 'sylhet',
    description: {
      en: 'Set on a secluded knoll surrounded by shaded tea bushes, featuring deep cane-furnished verandas, monsoon reading rooms, and estate-grown tea.',
      bn: 'ছায়াঘেরা চা-বাগানের টিলার ওপর অবস্থিত, প্রশস্ত বেতের বারান্দা, বর্ষার পাঠকক্ষ ও বাগানের নিজস্ব তাজা চা-পাতার আতিথেয়তা।',
    },
    curationNote: {
      en: 'Only steps from quiet morning walking loops before reaching Lawachara forest.',
      bn: 'লাউয়াছড়া বনের প্রাতঃভ্রমণের আগে চা-বাগানের শান্ত পথে হাঁটার জন্য অনন্য।',
    },
  },
  {
    id: 'cimbrone-terrace-ravello',
    name: { en: 'Casa delle Terrazze', bn: 'কাসা দেলে তেরাজ্জে' },
    location: { en: 'Ravello, Amalfi Coast, Italy', bn: 'রাভেলো, আমালফি উপকূল, ইতালি' },
    region: 'international',
    architecturalStyle: { en: 'Vaulted Limestone Cliff Villa', bn: 'চুনাপাথরের খিলানযুক্ত পাহাড়ি ভিলা' },
    seasonality: { en: 'May – October', bn: 'মে – অক্টোবর' },
    suiteCount: { en: '11 Sea-View Rooms', bn: '১১টি সমুদ্রমুখী কক্ষ' },
    image: '/src/assets/images/dest_ravello_amalfi_1797351105520.jpg',
    plateVariant: 'amalfi',
    description: {
      en: 'A former 17th-century residence perched quietly above terraced lemon groves with hand-painted Vietri tilework and infinity stone terraces.',
      bn: 'সপ্তদশ শতাব্দীর ঐতিহাসিক বাসভবন, যা লেবু বাগানের ওপর হাতে আঁকা টাইলস ও সমুদ্রমুখী পাথরের বারান্দা নিয়ে দাঁড়িয়ে আছে।',
    },
    curationNote: {
      en: 'Includes private car transfers from Naples Centrale or Naples Capodichino airport.',
      bn: 'নেপলস স্টেশন বা বিমানবন্দর থেকে ব্যক্তিগত গাড়ি ও চালকের সুবিধা যুক্ত।',
    },
  },
];

export const FLIGHT_CORRIDORS: FlightCorridor[] = [
  {
    id: 'dac-ccu-tokyo',
    corridorName: {
      en: 'Bengal & East India to Japan',
      bn: 'বাংলা ও পূর্ব ভারত থেকে জাপান',
    },
    originHubs: 'DAC · CCU → HND / KIX',
    destinationCode: 'KIX',
    destinationCity: { en: 'Kyoto via Kansai or Haneda', bn: 'কিয়োটো (কানসাই বা হানেদা হয়ে)' },
    typicalRouting: {
      en: 'Single-connection via Bangkok, Singapore, or Hong Kong; onward Haruka Express or Shinkansen directly into Kyoto Station.',
      bn: 'ব্যাংকক, সিঙ্গাপুর বা হংকং হয়ে এক স্টপ সংযোগ; এরপর সরাসরি কিয়োটো স্টেশন পর্যন্ত হারুকা এক্সপ্রেস বা বুলেট ট্রেন।',
    },
    seasonalWindow: {
      en: 'Reserve 5–6 months ahead for April sakura or November autumn foliage.',
      bn: 'এপ্রিলের চেরি ব্লসম বা নভেম্বরের শরতের জন্য ৫–৬ মাস আগে পরিকল্পনা করা উত্তম।',
    },
    advisoryNote: {
      en: 'We favour daytime arrivals into Kansai (KIX) or Haneda (HND) so guests reach Kyoto before dusk without late-night baggage transfers.',
      bn: 'রাতের ক্লান্তিকর যাতায়াত এড়াতে আমরা সন্ধ্যার আগেই কিয়োটো পৌঁছানোর উপযোগী দিনের বেলার ফ্লাইট সংযোগের পরামর্শ দিই।',
    },
    cabinGuidance: {
      en: 'Daytime Eastbound · 11–14h total transit',
      bn: 'দিনের পূর্বমুখী যাত্রা · ১১–১৪ ঘণ্টা মোট সময়',
    },
  },
  {
    id: 'del-bom-naples',
    corridorName: {
      en: 'South Asia to Southern Italy',
      bn: 'দক্ষিণ এশিয়া থেকে দক্ষিণ ইতালি',
    },
    originHubs: 'DEL · BOM · DAC → FCO / NAP',
    destinationCode: 'NAP',
    destinationCity: { en: 'Ravello via Rome or Naples', bn: 'রাভেলো (রোম বা নেপলস হয়ে)' },
    typicalRouting: {
      en: 'One-stop widebody corridors via Doha, Dubai, or Zurich into Rome Fiumicino (FCO) or Naples (NAP), followed by private coastal chauffeur.',
      bn: 'দোহা, দুবাই বা জুরিখ হয়ে রোম বা নেপলস বিমানবন্দর; এরপর ব্যক্তিগত গাড়িতে উপকূলীয় পথে রাভেলো।',
    },
    seasonalWindow: {
      en: 'Mid-May to June and September to mid-October offer mild breezes and smoother coastal road access.',
      bn: 'মে মাসের মাঝামাঝি থেকে জুন এবং সেপ্টেম্বর থেকে অক্টোবরের মাঝামাঝি সময় সবচেয়ে আরামদায়ক।',
    },
    advisoryNote: {
      en: 'Arriving into Rome early morning allows a leisurely Frecciarossa high-speed rail ride to Naples before climbing to Ravello.',
      bn: 'সকালে রোম পৌঁছালে দ্রুতগতির ট্রেনে নেপলস হয়ে সহজেই পাহাড়ি পথে রাভেলো যাওয়া যায়।',
    },
    cabinGuidance: {
      en: 'Overnight Westbound · 12–15h total transit',
      bn: 'রাতের পশ্চিমমুখী যাত্রা · ১২–১৫ ঘণ্টা মোট সময়',
    },
  },
  {
    id: 'dac-ccu-udaipur',
    corridorName: {
      en: 'Dhaka & Kolkata to Mewar',
      bn: 'ঢাকা ও কলকাতা থেকে মেওয়ার',
    },
    originHubs: 'DAC · CCU → DEL / BOM → UDR',
    destinationCode: 'UDR',
    destinationCity: { en: 'Udaipur Maharana Pratap Airport', bn: 'উদয়পুর বিমানবন্দর' },
    typicalRouting: {
      en: 'Seamless morning flights from Kolkata (direct or via Delhi/Mumbai) into Udaipur; Dhaka guests connect effortlessly via Kolkata or Delhi.',
      bn: 'কলকাতা থেকে সরাসরি বা দিল্লি-মুম্বাই হয়ে উদয়পুর; ঢাকা থেকে কলকাতা বা দিল্লি হয়ে সহজ সংযোগ।',
    },
    seasonalWindow: {
      en: 'October through early March for crisp lake mornings.',
      bn: 'অক্টোবর থেকে মার্চের শুরু পর্যন্ত মনোরম শীতল আবহাওয়া।',
    },
    advisoryNote: {
      en: 'We build generous 3-hour minimum buffers for international-to-domestic terminal transfers in Delhi or Mumbai.',
      bn: 'দিল্লি বা মুম্বাইয়ে আন্তর্জাতিক থেকে অভ্যন্তরীণ টার্মিনালে স্থানান্তরের জন্য আমরা কমপক্ষে ৩ ঘণ্টার নিরাপদ বিরতি রাখি।',
    },
    cabinGuidance: {
      en: 'Regional Domestic & Cross-Border · 4–7h',
      bn: 'আঞ্চলিক ও সীমান্তপারের রুট · ৪–৭ ঘণ্টা',
    },
  },
  {
    id: 'international-to-bengal',
    corridorName: {
      en: 'International Arrivals to Bengal',
      bn: 'আন্তর্জাতিক থেকে বাংলা বদ্বীপ',
    },
    originHubs: 'LHR · SIN · DXB → DAC / CCU',
    destinationCode: 'DAC',
    destinationCity: { en: 'Dhaka & Kolkata Gateways', bn: 'ঢাকা ও কলকাতা প্রবেশদ্বার' },
    typicalRouting: {
      en: 'Into Dhaka (DAC) for private charter flights or executive road/river transfer toward Khulna and Sylhet; or Kolkata (CCU) for West Bengal & Himalayan gateways.',
      bn: 'সিলেট ও সুন্দরবনের জন্য ঢাকা হয়ে যাত্রা, এবং দার্জিলিং বা লাদাখ সংযোগের জন্য কলকাতা প্রবেশদ্বার।',
    },
    seasonalWindow: {
      en: 'November to February for dry delta skies and migratory rivers.',
      bn: 'নভেম্বর থেকে ফেব্রুয়ারি শুষ্ক আকাশ ও শান্ত নদীর জন্য সেরা সময়।',
    },
    advisoryNote: {
      en: 'AURKO coordinates airport fast-track arrival assistance and domestic charters to Sylhet (ZYL) or Jashore (JSR) for Sundarbans boarding.',
      bn: 'অর্ক বিমানবন্দরে দ্রুত ইমিগ্রেশন সহায়তা এবং সিলেট বা যশোরের অভ্যন্তরীণ ফ্লাইট সমন্বয়ের পরামর্শ দেয়।',
    },
    cabinGuidance: {
      en: 'Long-haul Inbound + Domestic Hop',
      bn: 'দীর্ঘ দূরত্বের ফ্লাইট ও অভ্যন্তরীণ সংযোগ',
    },
  },
];

export const HOSTED_TRIPS: HostedTrip[] = [
  {
    id: 'ladakh-autumn-hosted',
    title: {
      en: 'Autumn in Ladakh: Monasteries & High Passes',
      bn: 'শরতের লাদাখ: মঠ ও গিরিপথ অভিযান',
    },
    season: { en: 'September 2027 · 8 Days', bn: 'সেপ্টেম্বর ২০২৭ · ৮ দিন' },
    duration: { en: '8 Days / 7 Nights', bn: '৮ দিন / ৭ রাত' },
    groupSize: { en: 'Limited to 10 Guests', bn: 'সর্বোচ্চ ১০ জন অতিথি' },
    region: 'india',
    leadHost: { en: 'Tsering Dorje & Malabika Sen', bn: 'শেরিং দর্জি ও মালবিকা সেন' },
    hostRole: {
      en: 'Himalayan Conservationist & Architectural Historian',
      bn: 'হিমালয় সংরক্ষক ও স্থাপত্য ইতিহাসবিদ',
    },
    image: '/src/assets/images/trip_himalayan_expedition_1797350425096.jpg',
    plateVariant: 'ladakh',
    overview: {
      en: 'When summer crowds recede and apricot leaves turn copper along the Indus, join a small group tracing 11th-century murals, astronomer observatories, and rammed-earth hospitality.',
      bn: 'গ্রীষ্মের ভিড় কমে এলে ও সিন্ধু তীরের খুবানি পাতা তামাটে রঙ ধরলে, একাদশ শতাব্দীর প্রাচীন দেয়ালচিত্র, নক্ষত্রবীক্ষণ ও মাটির স্থাপত্যের সন্ধানে ছোট দলের সফর।',
    },
    inclusions: [
      { en: 'Rammed-earth lodge stays in Sham Valley, Leh & Nubra', bn: 'শ্যাম উপত্যকা, লেহ ও নুব্রায় মাটির লজে অবস্থান' },
      { en: 'Curated private scholar talks at Alchi & Thiksey', bn: 'আলচি ও থিকসে মঠে বিশেষজ্ঞদের সাথে আলাপ' },
      { en: '4x4 overland fleet with dedicated medical oxygen support', bn: 'অক্সিজেন সহায়তাসহ ৪x৪ বিশেষ গাড়ির ব্যবস্থা' },
      { en: 'All seasonal farm-to-table meals & tea pauses', bn: 'মৌসুমী স্থানীয় আহার ও চা বিরতি' },
    ],
    itinerary: [
      {
        day: { en: 'Days 01 – 02', bn: 'দিন ০১ – ০২' },
        title: { en: 'Slow Arrival in Sham Valley (3,100m)', bn: 'শ্যাম উপত্যকায় ধীর অভিযোজন (৩,১০০ মি.)' },
        detail: {
          en: 'Gentle riverside walks among willow groves and afternoon acclimatisation tea overlooking the Indus.',
          bn: 'উইলো বনের ধারে শান্ত হাঁটাহাঁটি ও সিন্ধু নদের তীরে বিকেলের চা।',
        },
      },
      {
        day: { en: 'Days 03 – 04', bn: 'দিন ০৩ – ০৪' },
        title: { en: 'Alchi Murals & Leh Heritage', bn: 'আলচির দেয়ালচিত্র ও লেহ ঐতিহ্য' },
        detail: {
          en: 'Private historian-led viewing of thousand-year-old frescoes followed by restored old-town Leh courtyard dining.',
          bn: 'হাজার বছরের পুরোনো দেয়ালচিত্র দর্শন এবং পুরোনো লেহ শহরের সংরক্ষিত আঙিনায় নৈশভোজ।',
        },
      },
      {
        day: { en: 'Days 05 – 06', bn: 'দিন ০৫ – ০৬' },
        title: { en: 'Over Khardung La to Nubra Dunes', bn: 'খারদুং লা পেরিয়ে নুব্রা উপত্যকা' },
        detail: {
          en: 'Morning pass crossing into Diskit and Sumur orchards, ending with an astronomer-guided dark-sky evening.',
          bn: 'সকালে গিরিপথ পেরিয়ে ডিস্কিট ও সুমুর বাগানে ভ্রমণ এবং রাতে তারাভরা আকাশ দর্শন।',
        },
      },
      {
        day: { en: 'Days 07 – 08', bn: 'দিন ০৭ – ০৮' },
        title: { en: 'Dawn Chants at Thiksey & Farewell', bn: 'থিকসে মঠে ভোরের প্রার্থনা ও বিদায়' },
        detail: {
          en: 'Attend sunrise monastic assembly and final afternoon garden lunch before morning departures.',
          bn: 'সূর্যোদয়ের প্রার্থনায় অংশগ্রহণ ও শেষ দিনের উদ্যান মধ্যাহ্নভোজ।',
        },
      },
    ],
  },
  {
    id: 'sundarbans-winter-drift',
    title: {
      en: 'Winter Drift: Bengal Rivers & Sundarbans',
      bn: 'শীতের জলযাত্রা: বাংলার নদী ও সুন্দরবন',
    },
    season: { en: 'December 2026 · 6 Days', bn: 'ডিসেম্বর ২০২৬ · ৬ দিন' },
    duration: { en: '6 Days / 5 Nights', bn: '৬ দিন / ৫ রাত' },
    groupSize: { en: 'Limited to 8 Guests', bn: 'সর্বোচ্চ ৮ জন অতিথি' },
    region: 'bangladesh',
    leadHost: { en: 'Tariq Anwar & Rituparna Chatterjee', bn: 'তারিক আনোয়ার ও ঋতুপর্ণা চ্যাটার্জি' },
    hostRole: {
      en: 'Estuarine Naturalist & Cultural Essayist',
      bn: 'মোহনা প্রকৃতিবিদ ও সাংস্কৃতিক প্রাবন্ধিক',
    },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.jpg',
    plateVariant: 'sundarbans',
    overview: {
      en: 'Board a custom five-cabin wooden river vessel from Khulna for five unhurried nights exploring mangrove sanctuaries, honey-gatherer folklore, and coastal culinary heritage.',
      bn: 'খুলনা থেকে পাঁচ কেবিনের বিশেষ কাঠের বজরায় চড়ে ম্যানগ্রোভ অভয়ারণ্য, মৌয়ালদের লোককথা ও উপকূলীয় রন্ধন-ঐতিহ্যের পাঁচ রাত্রির শান্ত সফর।',
    },
    inclusions: [
      { en: 'Private river vessel charter with 5 en-suite teak cabins', bn: '৫টি নিজস্ব বাথরুমযুক্ত সেগুন কাঠের কেবিন' },
      { en: 'Guided dawn skiff rides into permitted forest creeks', bn: 'ভোরে অনুমোদিত খাঁড়িগুলোতে গাইডেড ডিঙি ভ্রমণ' },
      { en: 'Onboard river-history evenings & documentary photography notes', bn: 'নৌযানে নদী-ইতিহাস আড্ডা ও আলোকচিত্র নির্দেশনা' },
      { en: 'Transfers from Jashore Airport (JSR) & Dhaka coordination', bn: 'যশোর বিমানবন্দর থেকে অভ্যর্থনা ও ঢাকা সমন্বয়' },
    ],
    itinerary: [
      {
        day: { en: 'Day 01', bn: 'দিন ০১' },
        title: { en: 'Embarkation at Rupsha River', bn: 'রূপসা নদী থেকে যাত্রা শুরু' },
        detail: {
          en: 'Welcome tea on deck as the boat sails south past riverine brickworks and emerald betel-nut groves.',
          bn: 'নৌকার ডেকে স্বাগত চা এবং দক্ষিণে সুপারি ও নারকেল বাগানের পাশ দিয়ে যাত্রা।',
        },
      },
      {
        day: { en: 'Days 02 – 03', bn: 'দিন ০২ – ০৩' },
        title: { en: 'Harbaria & Kotka Tidal Creeks', bn: 'হাড়বাড়িয়া ও কটকার জোয়ার খাঁড়ি' },
        detail: {
          en: 'Silent skiff exploration through narrow mangrove canopies and forest grassland walks at sunrise.',
          bn: 'সূর্যোদয়ের সময় ঘন ম্যানগ্রোভ খাঁড়িতে ডিঙি ভ্রমণ ও বনের তৃণভূমিতে পদচারণা।',
        },
      },
      {
        day: { en: 'Days 04 – 05', bn: 'দিন ০৪ – ০৫' },
        title: { en: 'Kochikhali Estuary & Dublar Char Horizon', bn: 'কচিখালী মোহনা ও দুবলার চরের দিগন্ত' },
        detail: {
          en: 'Observe coastal fishing traditions and enjoy lantern-lit evening music on the upper deck.',
          bn: 'উপকূলীয় জেলেদের জীবনধারা পর্যবেক্ষণ এবং ওপরের ডেকে লণ্ঠনের আলোয় সন্ধ্যার সংগীত।',
        },
      },
      {
        day: { en: 'Day 06', bn: 'দিন ০৬' },
        title: { en: 'Return to Khulna & Onward Transfers', bn: 'খুলনায় প্রত্যাবর্তন ও বিদায়' },
        detail: {
          en: 'Final river breakfast before private car transfer to Jashore Airport.',
          bn: 'নদীতে শেষ প্রাতরাশের পর যশোর বিমানবন্দরে ব্যক্তিগত গাড়িতে পৌঁছে দেওয়া।',
        },
      },
    ],
  },
  {
    id: 'kyoto-spring-craft-trail',
    title: {
      en: 'Spring Canopy: Kyoto, Nara & Uji Craft Trail',
      bn: 'বসন্তের ছায়া: কিয়োটো, নারা ও উজি কারুশিল্প যাত্রা',
    },
    season: { en: 'April 2027 · 9 Days', bn: 'এপ্রিল ২০২৭ · ৯ দিন' },
    duration: { en: '9 Days / 8 Nights', bn: '৯ দিন / ৮ রাত' },
    groupSize: { en: 'Limited to 10 Guests', bn: 'সর্বোচ্চ ১০ জন অতিথি' },
    region: 'international',
    leadHost: { en: 'Kenji Takahashi & Ananya Roy', bn: 'কেনজি তাকাহাশি ও অনন্যা রায়' },
    hostRole: {
      en: 'Woodblock Archivist & Cross-Cultural Curator',
      bn: 'উডব্লক গবেষক ও সাংস্কৃতিক কিউরেটর',
    },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.jpg',
    plateVariant: 'kyoto',
    overview: {
      en: 'Designed thoughtfully for South Asian and international guests—pairing late-blossom gardens, centuries-old tea farms in Uji, and serene timber craftsmanship.',
      bn: 'বসন্তের শেষ ফুল, উজির শতাব্দী প্রাচীন চা-বাগিচা এবং কাঠের কারুশিল্পকে ঘিরে দক্ষিণ এশীয় ও আন্তর্জাতিক ভ্রমণকারীদের জন্য বিশেষায়িত যাত্রা।',
    },
    inclusions: [
      { en: '8 nights in boutique timber machiya & ryokan suites', bn: '৮ রাত ঐতিহ্যবাহী মাচিয়া ও রিওকান আবাসে অবস্থান' },
      { en: 'Private artisan visits across Uji, Nara & Kyoto', bn: 'উজি, নারা ও কিয়োটোর শিল্পীদের স্টুডিওতে একান্ত প্রবেশ' },
      { en: 'Curated seasonal dining including vegetarian kaiseki', bn: 'নিরামিষ কাইসেকিসহ মৌসুমী আহারের ব্যবস্থা' },
      { en: 'Bilingual cultural hosting & seamless rail transfers', bn: 'দোভাষী সহায়তা ও নির্বিঘ্ন রেল ভ্রমণ' },
    ],
    itinerary: [
      {
        day: { en: 'Days 01 – 03', bn: 'দিন ০১ – ০৩' },
        title: { en: 'Higashiyama Lanes & Dawn Moss Gardens', bn: 'হিগাশিয়ামার গলি ও ভোরের শ্যাওলা বাগান' },
        detail: {
          en: 'Early private access to garden pavilions and evening introduction to Kyoto’s textile weaving quarter.',
          bn: 'ভোরে নির্জন উদ্যান দর্শন ও সন্ধ্যায় কিয়োটোর বয়নশিল্প অঞ্চল পরিদর্শন।',
        },
      },
      {
        day: { en: 'Days 04 – 06', bn: 'দিন ০৪ – ০৬' },
        title: { en: 'Uji Tea Kilns & Nara Cedar Forests', bn: 'উজি চা-বাগান ও নারার দেবদারু অরণ্য' },
        detail: {
          en: 'Spend unhurried days with fourth-generation tea masters and forest temple woodcarvers.',
          bn: 'চতুর্থ প্রজন্মের চা কারিগর ও অরণ্য-মন্দিরের কাঠখোদাই শিল্পীদের সাথে নিবিড় সময়।',
        },
      },
      {
        day: { en: 'Days 07 – 09', bn: 'দিন ০৭ – ০৯' },
        title: { en: 'Arashiyama Bamboo Quiet & Farewell Kaiseki', bn: 'আরশিয়ামার নির্জন বাঁশবন ও বিদায় ভোজ' },
        detail: {
          en: 'Sunrise walk above the Katsura River and closing dinner hosted in a 19th-century garden villa.',
          bn: 'কাৎসুরা নদীর তীরে সূর্যোদয়ের হাঁটা ও উনবিংশ শতাব্দীর ভিলায় বিদায় নৈশভোজ।',
        },
      },
    ],
  },
];
