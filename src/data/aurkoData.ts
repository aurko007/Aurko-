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
      en: 'Sundarbans & the Khulna Delta',
      bn: 'সুন্দরবন ও খুলনা অঞ্চলের নদীপথ',
    },
    subtitle: {
      en: 'Tidal mangrove creeks where boats move strictly with the moon and rising water',
      bn: 'জোয়ার-ভাটার শাসনে চলা ম্যানগ্রোভ খাঁড়ি আর কাঠের নৌকার ধীর যাত্রা',
    },
    country: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    bestSeason: { en: 'November – February', bn: 'নভেম্বর – ফেব্রুয়ারি' },
    idealDuration: { en: '3 – 5 Days', bn: '৩ – ৫ দিন' },
    pace: { en: 'Slow Water Travel', bn: 'ধীরগতির জলভ্রমণ' },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.webp',
    plateVariant: 'sundarbans',
    accentColor: '#2DB84D',
    coordinates: '21°56′N 89°10′E',
    summary: {
      en: 'South of Khulna and Mongla, wide muddy channels narrow into tunnels of golpata, sundari, and gewa trees. Travel here is lived on deck: watching tidal marks shift up knotted roots, waking early for quiet skiff outings, and listening to water lap against timber planks after dusk.',
      bn: 'খুলনা আর মংলার দক্ষিণে চওড়া ঘোলা নদীগুলো ক্রমে সরু হয়ে ঢুকে পড়ে গোলপাতা, সুন্দরী আর গেওয়া গাছের ভেতরে। এখানে ভ্রমণের মানেই ডেকের ওপর বসে থাকা—শ্বাসমূলে জোয়ারের দাগ ওঠানামা দেখা, ভোরবেলা ছোট নৌকায় নিঃশব্দ খাঁড়িতে ঢোকা, আর সন্ধ্যার পর কাঠের তক্তায় জলের শব্দ শোনা।',
    },
    editorialNote: {
      en: 'A tiger sighting is rare and never guaranteed. The real reward is the estuary itself—herons, spotted deer grazing at Kotka, monitor lizards sunning on mudbanks, and how quickly city habits fade once phone signal disappears.',
      bn: 'বাঘের দেখা পাওয়া বিরল, তার কোনো নিশ্চয়তাও থাকে না। আসল পাওয়া হলো এই মোহনাটুকু—কটকার ঘাসে চিতল হরিণ, কাদার পাড়ে রোদ পোহানো গোসাপ, আর মোবাইলের নেটওয়ার্ক চলে যাওয়ার পর শহুরে তাড়া কীভাবে মিলিয়ে যায় তা টের পাওয়া।',
    },
    considerations: {
      en: 'Entry requires forest department permits and an armed forest guard arranged through licensed operators out of Khulna or Mongla. Mobile signal drops quickly beyond Harbaria. Winter mornings on the water feel genuinely damp and chilly—pack light woollens.',
      bn: 'প্রবেশের জন্য বন বিভাগের অনুমতি ও রক্ষী বাধ্যতামূলক, যা সাধারণত খুলনা বা মংলার অনুমোদিত নৌযান পরিচালকেরা ব্যবস্থা করেন। হাড়বাড়িয়ার পরে নেটওয়ার্ক প্রায় থাকে না। শীতের ভোরে নদীর বাতাস বেশ ঠান্ডা থাকে—হালকা গরম কাপড় রাখা জরুরি।',
    },
    transportOptions: {
      en: 'Fly or take a train/bus from Dhaka to Jashore or Khulna, then continue by road to Mongla or Khulna boat terminals where multi-day licensed vessels depart.',
      bn: 'ঢাকা থেকে বিমানে যশোর কিংবা ট্রেন বা বাসে খুলনা পৌঁছানো যায়। এরপর সড়কপথে মংলা বা খুলনার লঞ্চঘাট থেকে অনুমোদিত নৌযানে সুন্দরবন যাত্রা শুরু হয়।',
    },
    responsibleTourism: {
      en: 'Carry all single-use plastic back to Khulna, keep voices low inside narrow creeks so wildlife is not stressed, and choose operators who follow speed limits and waste-disposal rules.',
      bn: 'সব প্লাস্টিক ও বর্জ্য শহরে ফিরিয়ে আনুন, সরু খাঁড়িতে জোরে কথা বলা বা গান বাজানো থেকে বিরত থাকুন এবং পরিবেশবান্ধব ও অনুমোদিত নৌযান বেছে নিন।',
    },
    visitorInfo: {
      en: 'Editorial guidance: always verify current Bangladesh Forest Department permit fees and seasonal rules directly with your licensed boat operator before travel.',
      bn: 'সাধারণ পরামর্শ: ভ্রমণের আগে বন বিভাগের হালনাগাদ অনুমতি-ফি ও মৌসুমি নিয়মাবলি সরাসরি অনুমোদিত পরিচালকের কাছ থেকে নিশ্চিত করে নিন।',
    },
    highlights: [
      {
        en: 'Rowing quietly into narrow creeks at high tide around Kotka or Kochikhali',
        bn: 'জোয়ারের সময় কটকা বা কচিখালীর সরু খাঁড়িতে বৈঠা বেয়ে ঢোকা',
      },
      {
        en: 'Walking the short timber boardwalks near Harbaria to see pneumatophores up close',
        bn: 'হাড়বাড়িয়ার কাঠের পথে হেঁটে ম্যানগ্রোভের শ্বাসমূল আর বনের মাটি কাছ থেকে দেখা',
      },
      {
        en: 'Fresh river fish, lentil dal, and hot tea cooked simply in a boat galley',
        bn: 'নৌকার রান্নাঘরে সাধারণভাবে রান্না করা তাজা মাছ, ডাল আর গরম চা',
      },
    ],
  },
  {
    id: 'udaipur-mewar',
    slug: 'udaipur-mewar',
    region: 'india',
    regionLabel: { en: 'India', bn: 'ভারত' },
    title: {
      en: 'Udaipur & the Aravalli Hills',
      bn: 'উদয়পুর ও আরাবল্লি পাহাড়',
    },
    subtitle: {
      en: 'Lime-plastered lanes, mirror lakes, and stone courtyards built to hold cool shade',
      bn: 'চুনকামের সরু গলি, শান্ত হ্রদ আর ছায়া ধরে রাখার জন্য তৈরি পাথুরে উঠোন',
    },
    country: { en: 'India', bn: 'ভারত' },
    bestSeason: { en: 'October – March', bn: 'অক্টোবর – মার্চ' },
    idealDuration: { en: '4 – 6 Days', bn: '৪ – ৬ দিন' },
    pace: { en: 'Walking & Architecture', bn: 'হাঁটাচলা ও স্থাপত্য' },
    image: '/src/assets/images/dest_rajasthan_palace_1797350424752.webp',
    plateVariant: 'udaipur',
    accentColor: '#FFB52E',
    coordinates: '24°35′N 73°42′E',
    summary: {
      en: 'Framed by low Aravalli ridges, Udaipur feels softer than Rajasthan’s desert forts. Mornings begin along stone ghats where neighbours wash steps and feed pigeons while Lake Pichola reflects pale sandstone domes before the wind ruffles it.',
      bn: 'আরাবল্লির নিচু পাহাড়ে ঘেরা উদয়পুরকে রাজস্থানের মরু-দুর্গের শহরগুলোর চেয়ে অনেক কোমল মনে হয়। পাথুরে ঘাটে সকাল শুরু হয় প্রতিদিনের ছন্দে—বাতাস ওঠার আগেই স্থির পিছোলা হ্রদে ফুটে ওঠে ফিকে বেলেপাথরের গম্বুজ আর ঘাটের ছায়া।',
    },
    editorialNote: {
      en: 'The old city is tight and loud around midday; give yourself an afternoon outside town in the surrounding Aravalli villages or near Fateh Sagar when the heat settles.',
      bn: 'দুপুরের দিকে পুরোনো শহর বেশ জমজমাট আর কোলাহলপূর্ণ থাকে; একটা বিকেল শহরের বাইরে আরাবল্লির গ্রামাঞ্চলে বা ফতেহ সাগরের শান্ত পাড়ে কাটালে ভালো ভারসাম্য তৈরি হয়।',
    },
    considerations: {
      en: 'Old-town lanes near Gangaur Ghat and Jagdish Chowk are largely unsuitable for large cars—plan for short walks or auto-rickshaws. Summers (April–June) turn fiercely hot. Winter evenings by the lake drop cooler than daytime temperatures suggest.',
      bn: 'গণগৌর ঘাট আর জগদীশ চকের আশপাশের গলি বড় গাড়ির জন্য উপযুক্ত নয়—হাঁটা বা অটোই সহজ উপায়। এপ্রিল থেকে জুন ভীষণ গরম পড়ে। শীতকালে দিনে রোদ থাকলেও সন্ধ্যার পর হ্রদের ধারে বেশ ঠান্ডা নামে।',
    },
    transportOptions: {
      en: 'Maharana Pratap Airport (UDR) connects directly with Delhi, Mumbai, and several Indian hubs. Udaipur City railway station also offers regular overnight trains from Jaipur, Delhi, and Ahmedabad.',
      bn: 'দিল্লি, মুম্বাইসহ ভারতের বড় শহরগুলো থেকে উদয়পুর (UDR) বিমানবন্দরে সরাসরি ফ্লাইট আছে। জয়পুর, দিল্লি ও আহমেদাবাদ থেকে নিয়মিত রাতের ট্রেনও চলে।',
    },
    responsibleTourism: {
      en: 'Avoid feeding wildlife along the ghats, carry a refillable bottle instead of buying disposable plastic, and support local artisans directly in family studios rather than resellers.',
      bn: 'ঘাটে অহেতুক খাবার ছড়িয়ে পরিবেশ নোংরা করবেন না, পুনর্ব্যবহারযোগ্য জলের বোতল সঙ্গে রাখুন এবং মধ্যস্বত্বভোগীর বদলে সরাসরি কারিগরদের কাছ থেকে কাজ কিনুন।',
    },
    visitorInfo: {
      en: 'Editorial guidance: check current palace museum entry timings ahead of visit, especially during public festivals when old-city streets close to traffic.',
      bn: 'সাধারণ পরামর্শ: উৎসবের দিনগুলোতে পুরোনো শহরে যানবাহন নিয়ন্ত্রিত থাকে—তাই জাদুঘর ও প্রাসাদ খোলার সময় আগে থেকে জেনে নেওয়া ভালো।',
    },
    highlights: [
      {
        en: 'Walking along Ambrai and Gangaur ghats right after sunrise before shops open',
        bn: 'দোকানপাট খোলার আগে একদম ভোরে আম্ব্রাই ও গণগৌর ঘাটে হাঁটা',
      },
      {
        en: 'Studying traditional miniature brushwork in family workshops around the old quarter',
        bn: 'পুরোনো শহরের কারিগর পাড়ায় বসে সূক্ষ্ম ক্ষুদ্রচিত্রের কাজ কাছ থেকে দেখা',
      },
      {
        en: 'Driving out to the monsoon-green hills and stone walls of Kumbhalgarh or Ranakpur',
        bn: 'শহর ছেড়ে কুম্ভলগড়ের পাথুরে প্রাচীর বা রণকপুরের পাহাড়ি রাস্তায় একটি দিন কাটানো',
      },
    ],
  },
  {
    id: 'kyoto-uji',
    slug: 'kyoto-uji',
    region: 'international',
    regionLabel: { en: 'International', bn: 'আন্তর্জাতিক' },
    title: {
      en: 'Kyoto & the Uji Tea River',
      bn: 'কিয়োটো ও উজি নদীর চা-জনপদ',
    },
    subtitle: {
      en: 'Quiet wooden neighbourhoods, moss gardens, and roasted green tea south of the city',
      bn: 'কাঠের শান্ত পাড়া, শ্যাওলা-ঢাকা উদ্যান আর শহরের দক্ষিণে ভাজা সবুজ চায়ের গন্ধ',
    },
    country: { en: 'Japan', bn: 'জাপান' },
    bestSeason: { en: 'Late March – April & November', bn: 'মার্চের শেষ – এপ্রিল ও নভেম্বর' },
    idealDuration: { en: '6 – 8 Days', bn: '৬ – ৮ দিন' },
    pace: { en: 'Early Mornings & Transit', bn: 'ভোরের হাঁটা ও রেলভ্রমণ' },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.webp',
    plateVariant: 'kyoto',
    accentColor: '#F20D16',
    coordinates: '35°00′N 135°46′E',
    summary: {
      en: 'Famous sights in Kyoto fill quickly after nine in the morning, yet the city changes completely two blocks away from the main bus stops. Half an hour south by local train, Uji sits beside a brisk clear river where small shops still roast hojicha leaves over heat.',
      bn: 'সকাল নয়টার পর কিয়োটোর চেনা মন্দিরগুলো ভিড়ে ভরে যায়, কিন্তু বড় বাসস্টপ থেকে দুটো গলি ভেতরে ঢুকলেই শহরের চেহারা একেবারে পাল্টে যায়। লোকাল ট্রেনে আধঘণ্টা দক্ষিণে উজি শহর—স্বচ্ছ নদীর ধারে ছোট দোকানগুলোতে আজও কাঠকয়লার আঁচে ভাজা হয় হোজিচা পাতা।',
    },
    editorialNote: {
      en: 'Skip cramming six temples into one afternoon. Pick one garden at opening time, spend midday resting or eating soba, and wander a residential canal path toward dusk.',
      bn: 'এক বিকেলে ছয়টা মন্দির দেখার তাড়া না রাখাই ভালো। সকালে খোলার সঙ্গে সঙ্গে একটি বাগান দেখে, দুপুরে আরাম করে নুডলস খেয়ে, বিকেলে পাড়ার খালের ধার দিয়ে হাঁটা অনেক বেশি আনন্দ দেয়।',
    },
    considerations: {
      en: 'Peak cherry blossom and autumn maple weeks bring heavy crowds and much higher lodging rates—shoulder weeks (early May or late November) are easier. Strict vegetarian or halal meals require advance checking since many broths use dashi (fish stock).',
      bn: 'চেরি ফুল আর শরতের লাল পাতার মৌসুমে ভিড় ও থাকার খরচ অনেক বেড়ে যায়—মে মাসের শুরু বা নভেম্বরের শেষ দিক তুলনামূলক আরামদায়ক। জাপানি অনেক ঝোলে মাছের স্টক ব্যবহৃত হয়, তাই নিরামিষ বা হালাল খাবারের জন্য আগে থেকে খোঁজ নেওয়া ভালো।',
    },
    transportOptions: {
      en: 'Arrive via Kansai International Airport (KIX) and take the Haruka express train directly to Kyoto Station, or travel from Tokyo on the Tokaido Shinkansen. Local trains (JR/Keihan) connect smoothly to Uji.',
      bn: 'কানসাই বিমানবন্দর (KIX) থেকে হারুকা এক্সপ্রেস ট্রেনে সরাসরি কিয়োটো স্টেশনে পৌঁছানো যায়; টোকিও থেকে শিনকানসেন বুলেট ট্রেনও চলে। উজি যেতে লোকাল ট্রেনই সবচেয়ে সহজ।',
    },
    responsibleTourism: {
      en: 'Respect photography bans in residential geisha quarters, avoid walking while eating on narrow alleys, and queue quietly at temple gates and bus stops.',
      bn: 'আবাসিক এলাকায় ছবি তোলার নিষেধাজ্ঞা মেনে চলুন, সরু গলিতে হাঁটতে হাঁটতে খাবার খাওয়া এড়িয়ে চলুন এবং মন্দির ও বাসস্টপে নীরবে লাইন ধরুন।',
    },
    visitorInfo: {
      en: 'Editorial guidance: an IC transit card (like ICOCA) simplifies buses and trains; carry small cash for traditional tea houses and older shrines.',
      bn: 'সাধারণ পরামর্শ: বাস ও ট্রেনের জন্য ট্রানজিট কার্ড রাখা খুব সুবিধার, তবে পুরোনো চায়ের দোকান বা মন্দিরের জন্য সঙ্গে কিছু নগদ ইয়েন রাখুন।',
    },
    highlights: [
      {
        en: 'Taking the local Keihan train to Uji for riverside walks and fresh matcha or hojicha',
        bn: 'কেইহান লোকাল ট্রেনে উজি গিয়ে নদীর পাড়ে হাঁটা ও টাটকা মাচা বা হোজিচা পান',
      },
      {
        en: 'Walking north along the Kamo River embankment early in the morning with locals',
        bn: 'ভোরবেলা স্থানীয় মানুষদের সঙ্গে কামো নদীর বাঁধ ধরে উত্তরে হাঁটা',
      },
      {
        en: 'Exploring small Kyoto side streets for ceramics, indigo cloth, and handmade paper',
        bn: 'কিয়োটোর ছোট গলিগুলোতে মৃৎশিল্প, নীল ছাপা কাপড় আর হাতে তৈরি কাগজ খোঁজা',
      },
    ],
  },
  {
    id: 'ladakh-nubra',
    slug: 'ladakh-nubra',
    region: 'india',
    regionLabel: { en: 'India', bn: 'ভারত' },
    title: {
      en: 'Ladakh & the Indus Valley',
      bn: 'লাদাখ ও সিন্ধু উপত্যকা',
    },
    subtitle: {
      en: 'High desert valleys, mud-brick villages, and crisp mountain light after summer rain',
      bn: 'উঁচু মরু-উপত্যকা, রোদে শুকানো মাটির গ্রাম আর স্বচ্ছ পাহাড়ি রোদ',
    },
    country: { en: 'India', bn: 'ভারত' },
    bestSeason: { en: 'June – September', bn: 'জুন – সেপ্টেম্বর' },
    idealDuration: { en: '7 – 9 Days', bn: '৭ – ৯ দিন' },
    pace: { en: 'Gradual Acclimatisation', bn: 'ধীরে উচ্চতায় মানিয়ে নেওয়া' },
    image: '/src/assets/images/trip_himalayan_expedition_1797350425096.webp',
    plateVariant: 'ladakh',
    accentColor: '#1199D5',
    coordinates: '34°09′N 77°34′E',
    summary: {
      en: 'Flying into Leh brings you straight to roughly 3,500 metres, where the air feels thin and sunlight sharpens every ridge line. Beyond the high passes, willow trees and apricot orchards cling tightly to glacial streams flowing into the Indus and Shyok rivers.',
      bn: 'লেহ বিমানবন্দরে নামলেই একলাফে প্রায় সাড়ে তিন হাজার মিটার উচ্চতা—বাতাস পাতলা, রোদ তীক্ষ্ণ। গিরিপথের ওপারে হিমবাহের জল ধরে সরু সবুজ রেখার মতো গড়ে উঠেছে উইলো গাছ আর খুবানি বাগানের গ্রামগুলো।',
    },
    editorialNote: {
      en: 'The smartest travel luxury in Ladakh is doing almost nothing for your first forty-eight hours. Sit in a sunlit garden, drink water, eat plain thukpa, and let your lungs catch up.',
      bn: 'লাদাখে সবচেয়ে বুদ্ধিমানের কাজ হলো প্রথম দুই দিন প্রায় কিছুই না করা। রোদ্দুরে বসে থাকুন, প্রচুর জল খান, সাধারণ থুকপা খান—শরীরকে সময় দিন বাতাসের সঙ্গে মানিয়ে নিতে।',
    },
    considerations: {
      en: 'Acute Mountain Sickness (AMS) is a real risk; never rush straight to Pangong Lake or Khardung La on day one. Non-local prepaid SIM cards typically do not work in Ladakh—postpaid connections from major Indian carriers are needed. Travel permits apply to certain border zones for domestic and foreign visitors.',
      bn: 'উচ্চতাজনিত অসুস্থতা (AMS) এখানে বাস্তব ঝুঁকি; প্রথম দিনেই প্যাংগং বা খারদুং লা-তে যাওয়া ঠিক নয়। সাধারণ প্রিপেইড সিম লাদাখে কাজ করে না—ভারতীয় পোস্টপেইড সংযোগ লাগে। সীমান্তবর্তী কিছু এলাকায় ভ্রমণের জন্য আলাদা অনুমতিপত্র নিতে হয়।',
    },
    transportOptions: {
      en: 'Direct morning flights connect Delhi with Kushok Bakula Rimpochee Airport (IXL) in Leh year-round (weather permitting). Seasonal highways from Manali and Srinagar open generally between late spring and autumn.',
      bn: 'দিল্লি থেকে লেহ (IXL) বিমানবন্দরে নিয়মিত সকালের ফ্লাইট চলে। মানালি ও শ্রীনগর থেকে সড়কপথ সাধারণত গ্রীষ্মের শেষ থেকে শরৎ পর্যন্ত খোলা থাকে।',
    },
    responsibleTourism: {
      en: 'Ladakh is a high-altitude cold desert with scarce water. Conserve shower water, refill bottles at local water stations instead of discarding plastic, and dress modestly inside monasteries.',
      bn: 'লাদাখ জলসংকটপূর্ণ শীতল মরুভূমি। তাই জল ব্যবহারে মিতব্যয়ী হন, প্লাস্টিক বোতল এড়িয়ে চলুন এবং মঠের ভেতরে শালীন পোশাক পরুন।',
    },
    visitorInfo: {
      en: 'Editorial guidance: consult a doctor about altitude precautions before flying in, carry warm layers even in summer evenings, and verify current inner-line permit requirements officially.',
      bn: 'সাধারণ পরামর্শ: উড়ানের আগে উচ্চতার ব্যাপারে চিকিৎসকের পরামর্শ নিন, গ্রীষ্মের সন্ধ্যার জন্যও গরম কাপড় রাখুন এবং অনুমতিপত্রের হালনাগাদ নিয়ম সরকারি সূত্র থেকে দেখে নিন।',
    },
    highlights: [
      {
        en: 'Two quiet acclimatisation nights in the lower Sham Valley around Alchi or Likir',
        bn: 'প্রথম দুই রাত কম উচ্চতার শ্যাম উপত্যকায় (আলচি বা লিকির) বিশ্রাম নিয়ে শুরু করা',
      },
      {
        en: 'Sitting quietly during early morning prayers at Thiksey Monastery',
        bn: 'ভোরের প্রার্থনার সময় থিকসে মঠের চত্বরে চুপ করে বসে থাকা',
      },
      {
        en: 'Watching afternoon clouds cast moving shadows over the high pastures toward Nubra',
        bn: 'নুব্রার পথে উঁচু ঢালে মেঘ আর রোদের ছায়া সরে যাওয়ার দৃশ্য দেখা',
      },
    ],
  },
  {
    id: 'sylhet-sreemangal',
    slug: 'sylhet-sreemangal',
    region: 'bangladesh',
    regionLabel: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    title: {
      en: 'Sreemangal & the Sylhet Hills',
      bn: 'শ্রীমঙ্গল ও সিলেটের চা-বাগান',
    },
    subtitle: {
      en: 'Rain-washed tea slopes, forest bird calls, and wide still haor wetlands',
      bn: 'বৃষ্টিভেজা চায়ের টিলা, লাউয়াছড়ার পাখির ডাক আর বিস্তীর্ণ হাওরের জল',
    },
    country: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    bestSeason: { en: 'September – February', bn: 'সেপ্টেম্বর – ফেব্রুয়ারি' },
    idealDuration: { en: '3 – 4 Days', bn: '৩ – ৪ দিন' },
    pace: { en: 'Quiet Weekend Retreat', bn: 'সহজ ও শান্ত বিরতি' },
    image: '/src/assets/images/dest_sylhet_tea_mist_1797351103950.webp',
    plateVariant: 'sylhet',
    accentColor: '#2DB84D',
    coordinates: '24°18′N 91°44′E',
    summary: {
      en: 'Northeast Bangladesh trades flat river plains for low rolling hills shaded by albizia trees and neat rows of tea bushes. Early fog lingers between ridges, while just a short drive west lies Baikka Beel, a quiet wetland sanctuary where winter migratory birds gather.',
      bn: 'বাংলাদেশের উত্তর-পূর্বাঞ্চলে সমতল মাঠের বদলে চোখে পড়ে ছায়াগাছে ঢাকা নিচু টিলা আর সারি সারি চা-বাগান। ভোরের কুয়াশা বেশ কিছুক্ষণ আটকে থাকে ঢালের ভাঁজে, আর অল্প দূরেই বাইক্কা বিল—শীতে যেখানে অজস্র পরিযায়ী পাখি এসে জমে।',
    },
    editorialNote: {
      en: 'Late monsoon (September) offers the deepest green hills and quietest trails, while December and January bring crisp morning air and active birdlife on the water.',
      bn: 'বর্ষার শেষের দিকে (সেপ্টেম্বর) পাহাড় থাকে সবচেয়ে সবুজ ও নির্জন; আর ডিসেম্বর-জানুয়ারিতে পাওয়া যায় শীতল ভোরের বাতাস ও বিলের জলে পাখির মেলা।',
    },
    considerations: {
      en: 'Trains from Dhaka to Sreemangal are comfortable when booked early, though road traffic out of Dhaka can add hours. In monsoon months, carry leech socks or closed shoes for Lawachara forest trails and stick to marked footpaths.',
      bn: 'ঢাকা থেকে শ্রীমঙ্গলের ট্রেন যাত্রা বেশ আরামদায়ক, তবে টিকিট আগে কাটা ভালো। বর্ষায় লাউয়াছড়া বনের পথে জোঁক থেকে বাঁচতে বন্ধ জুতো পরা ও নির্দিষ্ট পথ ধরে হাঁটা উচিত।',
    },
    transportOptions: {
      en: 'Direct intercity trains run daily from Dhaka (Kamalapur) and Chattogram to Sreemangal. You can also fly to Sylhet (ZYL) and drive roughly two hours south into the tea hills.',
      bn: 'ঢাকা ও চট্টগ্রাম থেকে শ্রীমঙ্গল পর্যন্ত প্রতিদিন আন্তঃনগর ট্রেন চলে। চাইলে বিমানে সিলেট (ZYL) নেমে প্রায় দুই ঘণ্টার সড়কপথে চা-বাগানে পৌঁছানো যায়।',
    },
    responsibleTourism: {
      en: 'Keep complete quiet inside Lawachara and Baikka Beel so birds and gibbons are not disturbed, never leave litter in tea gardens, and ask permission before photographing estate workers.',
      bn: 'লাউয়াছড়া ও বাইক্কা বিলে নীরবতা বজায় রাখুন, চা-বাগানে কোনো আবর্জনা ফেলবেন না এবং বাগানের শ্রমিকদের ছবি তোলার আগে অবশ্যই অনুমতি নিন।',
    },
    visitorInfo: {
      en: 'Editorial guidance: entry fees apply at Lawachara National Park and Baikka Beel sanctuary; verify local opening hours and boat availability upon arrival.',
      bn: 'সাধারণ পরামর্শ: লাউয়াছড়া উদ্যান ও বাইক্কা বিলে নির্ধারিত প্রবেশ ফি প্রযোজ্য; যাওয়ার আগে সময়সূচি ও নৌকার প্রাপ্যতা স্থানীয়ভাবে জেনে নিন।',
    },
    highlights: [
      {
        en: 'Dawn walk along marked trails in Lawachara National Park to listen for Hoolock gibbons',
        bn: 'ভোরবেলা লাউয়াছড়ার পথে হেঁটে উল্লুক আর বনের পাখির ডাক শোনা',
      },
      {
        en: 'Unhurried country-boat outing on Baikka Beel just before sunset',
        bn: 'সূর্যাস্তের আগে বাইক্কা বিলের শান্ত জলে ছোট নৌকায় ভেসে থাকা',
      },
      {
        en: 'Visiting local tea gardens and lemon orchards along the back roads of Sreemangal',
        bn: 'শ্রীমঙ্গলের ভেতরের রাস্তা ধরে চা-বাগান ও লেবুবন ঘুরে দেখা',
      },
    ],
  },
  {
    id: 'ravello-amalfi',
    slug: 'ravello-amalfi',
    region: 'international',
    regionLabel: { en: 'International', bn: 'আন্তর্জাতিক' },
    title: {
      en: 'Ravello & the Amalfi Hills',
      bn: 'রাভেলো ও আমালফির পাহাড়ি পথ',
    },
    subtitle: {
      en: 'High cliffside gardens, stone stairways through lemon groves, and open sea horizons',
      bn: 'সমুদ্রের ওপরে পাহাড়ি বাগান, লেবুবনের ভেতর পাথুরে সিঁড়ি আর নীল দিগন্ত',
    },
    country: { en: 'Italy', bn: 'ইতালি' },
    bestSeason: { en: 'May & September – October', bn: 'মে ও সেপ্টেম্বর – অক্টোবর' },
    idealDuration: { en: '4 – 6 Days', bn: '৪ – ৬ দিন' },
    pace: { en: 'Stairs & Coastal Views', bn: 'পাহাড়ি হাঁটা ও সাগরতট' },
    image: '/src/assets/images/dest_ravello_amalfi_1797351105520.webp',
    plateVariant: 'amalfi',
    accentColor: '#1199D5',
    coordinates: '40°39′N 14°36′E',
    summary: {
      en: 'Perched roughly 350 metres above the Tyrrhenian Sea, Ravello steps back from the busy coastal highway below. Up here the air smells of lemon blossom and stone walls shade narrow pedestrian lanes connecting small piazzas to panoramic garden terraces.',
      bn: 'তিরহেনিয়ান সাগরের প্রায় সাড়ে তিনশো মিটার ওপরে থাকায় রাভেলোয় নিচের ব্যস্ত উপকূলীয় রাস্তার কোলাহল পৌঁছায় না। এখানে বাতাসে লেবুফুলের গন্ধ ভাসে, আর পাথরের দেয়ালঘেরা হাঁটাচলার গলিগুলো ছোট চত্বর থেকে সরাসরি সাগরমুখী বাগানে নিয়ে যায়।',
    },
    editorialNote: {
      en: 'The downhill mule path from Ravello to Minori passes lemon pergolas and quiet hillside houses—bring water and good shoes, and take the ferry or bus back up.',
      bn: 'রাভেলো থেকে মিনোরি নামার পুরোনো পাথুরে পথটা লেবুবন আর পাহাড়ি বাড়ির পাশ দিয়ে গেছে—ভালো জুতো আর জল সঙ্গে রাখুন, ফেরার সময় নৌকা বা বাসে উঠুন।',
    },
    considerations: {
      en: 'Expect steep stone staircases everywhere—not ideal for travellers with limited mobility unless carefully planned around car drop-offs. July and August bring intense heat and heavy traffic along the coastal road below; May and late September are far kinder.',
      bn: 'সর্বত্রই উঁচু-নিচু পাথুরে সিঁড়ি—হাঁটতে অসুবিধা হলে গাড়ি চলাচলের পথ আগেই যাচাই করে নিতে হয়। জুলাই-আগস্টে প্রচণ্ড গরম আর নিচের রাস্তায় যানজট থাকে; মে আর সেপ্টেম্বরের শেষ দিক অনেক স্বস্তিদায়ক।',
    },
    transportOptions: {
      en: 'Fly into Naples (NAP), take a train to Salerno or Sorrento, then connect via coastal ferry (seasonal) or SITA bus up to Amalfi and Ravello.',
      bn: 'নেপলস (NAP) বিমানবন্দরে নেমে ট্রেনে সালের্নো বা সোরেন্তো যান; সেখান থেকে মৌসুমি ফেরি অথবা বাসে আমালফি হয়ে রাভেলো পৌঁছানো যায়।',
    },
    responsibleTourism: {
      en: 'Use public buses, ferries, and walking trails rather than private cars to ease congestion on the narrow cliff road, and stick to marked lemon-grove footpaths.',
      bn: 'সরু পাহাড়ি রাস্তায় যানজট কমাতে ব্যক্তিগত গাড়ির বদলে ফেরি, বাস ও হাঁটাপথ ব্যবহার করুন এবং নির্দিষ্ট পথ ছেড়ে বাগানে ঢুকবেন না।',
    },
    visitorInfo: {
      en: 'Editorial guidance: ferry schedules run mainly from spring through autumn and pause in rough seas; verify Villa Rufolo/Cimbrone garden hours ahead.',
      bn: 'সাধারণ পরামর্শ: ফেরি চলাচল মূলত বসন্ত থেকে শরৎ পর্যন্ত চলে এবং উত্তাল সাগরে বন্ধ থাকে; উদ্যানগুলোর সময়সূচি আগে থেকেই দেখে নিন।',
    },
    highlights: [
      {
        en: 'Morning visit to the cliffside gardens of Villa Cimbrone or Villa Rufolo before day-trippers arrive',
        bn: 'বেলার ভিড় নামার আগে ভিলা সিমব্রোন বা ভিলা রুফোলোর পাহাড়ি বাগানে সময় কাটানো',
      },
      {
        en: 'Walking the stepped hillside trail through lemon terraces down toward Minori',
        bn: 'লেবুবনের সিঁড়ি ভেঙে পাহাড়ি পথ ধরে মিনোরির দিকে নেমে যাওয়া',
      },
      {
        en: 'Taking a slow ferry between coastal towns instead of sitting in road traffic',
        bn: 'যানজটের সড়ক এড়িয়ে সমুদ্রপথে ফেরিতে এক শহর থেকে আরেক শহরে যাওয়া',
      },
    ],
  },
  {
    id: 'gujarat-stepwells',
    slug: 'gujarat-stepwells',
    region: 'india',
    regionLabel: { en: 'India', bn: 'ভারত' },
    title: {
      en: 'Gujarat Stepwells & Craft Villages',
      bn: 'গুজরাটের ধাপকূপ ও তাঁতের গ্রাম',
    },
    subtitle: {
      en: 'Subterranean carved water temples and working studios of block-printing and weaving',
      bn: 'মাটির নিচে খোদাই করা পাথুরে ধাপকূপ আর ব্লক-প্রিন্ট ও তাঁতের কর্মশালা',
    },
    country: { en: 'India', bn: 'ভারত' },
    bestSeason: { en: 'November – February', bn: 'নভেম্বর – ফেব্রুয়ারি' },
    idealDuration: { en: '5 – 7 Days', bn: '৫ – ৭ দিন' },
    pace: { en: 'Road Journey & Craft', bn: 'সড়কভ্রমণ ও কারুশিল্প' },
    image: '/src/assets/images/dest_gujarat_heritage_1797428243347.webp',
    plateVariant: 'udaipur',
    accentColor: '#F20D16',
    coordinates: '23°51′N 72°06′E',
    summary: {
      en: 'Step down into Rani ki Vav in Patan or the Sun Temple tank at Modhera and the temperature drops noticeably as carved sandstone galleries open below ground level. Further west across Kutch, weaving and natural-dye traditions like Ajrakh and Bhujodi remain everyday livelihoods rather than museum displays.',
      bn: 'পাটনের রানী কি ভাভ বা মোধেরার সূর্যমন্দিরের কুণ্ডে নামলে মাটির নিচের ঠান্ডা বাতাস আর খোদাই করা পাথরের স্তম্ভ এক অন্য জগতে নিয়ে যায়। আরও পশ্চিমে কচ্ছের দিকে গেলে আজরাক ব্লক-প্রিন্ট আর ভুজোদির তাঁত কোনো জাদুঘরের বস্তু নয়—মানুষের প্রতিদিনের জীবিকা।',
    },
    editorialNote: {
      en: 'Arrive at stepwells by eight or nine in the morning when slanted light reaches the lower carvings and the courtyards are calm enough to hear pigeons echo off stone.',
      bn: 'সকাল আটটা-নয়টার মধ্যে ধাপকূপে পৌঁছালে তির্যক রোদ নিচের খোদাইয়ে গিয়ে পড়ে, আর চত্বরের নীরবতায় পাথরের দেওয়ালে পায়রার ডাক প্রতিধ্বনিত হয়।',
    },
    considerations: {
      en: 'Distances across Patan, Modhera, and Kutch add up quickly—expect 3–5 hour drives between hubs. Confirm workshop visits ahead of time so artisans are actually working rather than busy with market days. Carry modest clothes and sun protection for open stone courtyards.',
      bn: 'পাটন, মোধেরা আর কচ্ছের দূরত্ব বেশ বেশি—এক জায়গা থেকে আরেক জায়গায় গাড়িতে ৩ থেকে ৫ ঘণ্টা লেগে যায়। শিল্পীদের কর্মশালায় যাওয়ার আগে সময় জেনে নেওয়া ভালো। খোলা চত্বরের রোদের জন্য হালকা সুতির পোশাক ও ছাতা/টুপি রাখা জরুরি।',
    },
    transportOptions: {
      en: 'Ahmedabad (AMD) is the main gateway for Patan and Modhera (2–3 hours by road). For Kutch craft villages, fly to Bhuj (BHJ) or take an overnight train from Ahmedabad or Mumbai.',
      bn: 'পাটন ও মোধেরার জন্য আহমেদাবাদ (AMD) প্রধান বিমানবন্দর (সড়কপথে ২–৩ ঘণ্টা)। কচ্ছের কারিগর গ্রামে যেতে ভুজ (BHJ) বিমানবন্দর বা রাতের ট্রেন ব্যবহার করা সহজ।',
    },
    responsibleTourism: {
      en: 'Buy textiles straight from cooperative or family looms, ask before photographing carving interiors or artisans at work, and do not touch delicate sandstone sculptures at Rani ki Vav.',
      bn: 'সরাসরি তাঁতশিল্পী বা সমবায়ের কাছ থেকে কাপড় কিনুন, কারিগরদের কাজের ছবি তোলার আগে অনুমতি নিন এবং রানী কি ভাভের খোদাই করা পাথরে হাত দেবেন না।',
    },
    visitorInfo: {
      en: 'Editorial guidance: note that Gujarat observes alcohol prohibition statewide (special permits apply for visitors). Check Archaeological Survey of India ticket rules online before visiting major stepwells.',
      bn: 'সাধারণ পরামর্শ: গুজরাটে মদ্যপান আইনত নিষিদ্ধ। প্রধান ধাপকূপ ও মন্দির দর্শনের আগে এএসআই-এর (ASI) টিকিট ও সময়সূচি অনলাইনে যাচাই করে নিন।',
    },
    highlights: [
      {
        en: 'Morning architectural walk through Rani ki Vav and the carved tank at Modhera',
        bn: 'সকালে রানী কি ভাভ আর মোধেরার সূর্যকুণ্ডের জ্যামিতিক স্থাপত্য ঘুরে দেখা',
      },
      {
        en: 'Unrushed afternoons with natural-dye Ajrakh printers and handloom weavers in Kutch',
        bn: 'কচ্ছের আজরাক ছাপা ও তাঁতশিল্পীদের বাড়িতে বসে কাজের ধাপগুলো দেখা',
      },
      {
        en: 'Evening tea watching dust turn gold across the flat scrubland edges of the Rann',
        bn: 'বিকেলে রণের সমতল প্রান্তরে রোদ নরম হয়ে আসার দৃশ্য দেখতে দেখতে চা খাওয়া',
      },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'following-the-tide-sundarbans',
    kicker: { en: 'Field Notes · Bangladesh', bn: 'মাঠের নোট · বাংলাদেশ' },
    title: {
      en: 'Living by the Tide in the Sundarbans',
      bn: 'সুন্দরবনে ঘড়ি নয়, জোয়ারের হিসাব',
    },
    excerpt: {
      en: 'In the world’s largest mangrove forest, the moon decides which creek opens and when it is time to turn back.',
      bn: 'বিশ্বের বৃহত্তম ম্যানগ্রোভ বনে কোন খাঁড়ি কখন খোলা থাকবে তা ঘড়ি নয়, ঠিক করে চাঁদ আর জোয়ার।',
    },
    author: { en: 'AURKO Editorial', bn: 'অর্ক সম্পাদকীয়' },
    publishedDate: { en: 'Field Essay · Revised 2026', bn: 'মাঠের লেখা · ২০২৬ সংস্করণ' },
    readTime: { en: '5 min read', bn: '৫ মিনিটের পাঠ' },
    location: { en: 'Khulna & Kotka, Bangladesh', bn: 'খুলনা ও কটকা, বাংলাদেশ' },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.webp',
    plateVariant: 'sundarbans',
    pullQuote: {
      en: 'The forest rises and falls twice a day, erasing footprints from mudbanks before the next morning arrives.',
      bn: 'দিনে দুবার বন ডোবে আর জাগে; পরদিন সকাল আসার আগেই কাদার পাড় থেকে মুছে যায় সব পায়ের ছাপ।',
    },
    marginNote: {
      en: 'Practical note: Winter fog commonly delays early morning skiff launches until after 06:30. Build slack into boat schedules.',
      bn: 'বাস্তব তথ্য: শীতের ঘন কুয়াশায় অনেক সময় সকাল সাড়ে ছয়টার আগে ছোট নৌকা ছাড়া যায় না। সময়সূচিতে তাই খানিকটা ফাঁকা রাখা ভালো।',
    },
    body: {
      en: [
        'Anyone arriving in Khulna from a busy city brings along a rigid sense of time: boarding at nine, lunch at one, watchtower at four. The Sundarbans quietly rearranges all of it by the first evening. Here the river moves on a roughly six-hour rhythm of rising and falling brackish water, and every decision on deck follows that pulse.',
        'At low tide, wide chocolate-brown banks emerge along the channels, bristling with pencil-like breathing roots that push straight up through oxygen-poor silt. Kingfishers wait low over shrinking puddles while spotted deer step carefully out from the tree line. Six hours later, the same bank lies completely underwater, leaving only tangled roots and golpata fronds brushing the passing hull.',
        'Travellers sometimes worry about whether they will see a tiger. Experienced forest guides rarely promise it—sightings depend largely on luck and quietness. What almost everyone remembers years later is simpler: drinking hot tea on the roof deck in pale winter fog, listening to oars lift cleanly out of the water, and noticing how vast a river delta feels without a single road in sight.',
      ],
      bn: [
        'ব্যস্ত শহর থেকে খুলনায় নামার সময় আমাদের সবার সঙ্গেই থাকে ঘড়ি-বাঁধা অভ্যাস—নয়টায় ওঠা, একটায় খাওয়া, চারটায় ওয়াচটাওয়ার। প্রথম সন্ধ্যার মধ্যেই সুন্দরবন সেই হিসাবটা নরম হাতে বদলে দেয়। এখানে নদী চলে প্রায় ছয় ঘণ্টার জোয়ার-ভাটার ছন্দে, আর নৌকার প্রতিটি সিদ্ধান্ত সেই ছন্দ মেনেই হয়।',
        'ভাটার সময় চওড়া খয়েরি কাদার পাড় জেগে ওঠে—অক্সিজেনহীন মাটি ভেদ করে সোজা দাঁড়িয়ে থাকা শ্বাসমূলের জঙ্গল তখন স্পষ্ট দেখা যায়। নিচু ডালে বসে থাকে মাছরাঙা, আর গাছের আড়াল থেকে সাবধানে বেরিয়ে আসে চিতল হরিণ। ছয় ঘণ্টা পরেই সেই পাড় জলে ডুবে যায়; তখন নৌকার গা ঘেঁষে সরে যায় শুধু গোলপাতার ডাল আর জালের মতো শিকড়।',
        'ভ্রমণে এসে অনেকেই ভাবেন—বাঘ দেখা যাবে কি না। অভিজ্ঞ গাইডরা কখনো তার কথা দেন না; সেটা পুরোপুরি ভাগ্য আর নীরবতার ব্যাপার। কিন্তু বছরের পর বছর যেটা মনে থেকে যায় তা অনেক সহজ: শীতের ফিকে কুয়াশায় নৌকার ছাদে বসে গরম চা, জলে বৈঠার মৃদু শব্দ, আর একটাও পাকা রাস্তা না থাকা বিশাল বদ্বীপের অদ্ভুত নৈঃশব্দ্য।',
      ],
    },
  },
  {
    id: 'sandstone-still-water-udaipur',
    kicker: { en: 'Architecture · Rajasthan', bn: 'স্থাপত্য · রাজস্থান' },
    title: {
      en: 'Shade, Lime & Water in Old Udaipur',
      bn: 'পুরোনো উদয়পুরে ছায়া, চুনকাম আর জলের স্থাপত্য',
    },
    excerpt: {
      en: 'Why traditional Mewar houses stay cool through fierce afternoons without relying on glass towers or harsh concrete.',
      bn: 'কাচের বহুতল বা ভারী কংক্রিট ছাড়াই মেওয়ারের পুরোনো বাড়িগুলো কীভাবে প্রখর দুপুরেও শীতল থাকে।',
    },
    author: { en: 'AURKO Editorial', bn: 'অর্ক সম্পাদকীয়' },
    publishedDate: { en: 'Architecture Note · Revised 2026', bn: 'স্থাপত্য নোট · ২০২৬ সংস্করণ' },
    readTime: { en: '4 min read', bn: '৪ মিনিটের পাঠ' },
    location: { en: 'Udaipur, Rajasthan', bn: 'উদয়পুর, রাজস্থান' },
    image: '/src/assets/images/dest_rajasthan_palace_1797350424752.webp',
    plateVariant: 'udaipur',
    pullQuote: {
      en: 'Good desert architecture rarely shuts out light; it breaks it across carved screens until only cool brightness remains.',
      bn: 'মরু অঞ্চলের ভালো স্থাপত্য আলোকে আটকায় না; বরং খোদাই করা জালির ভেতর দিয়ে ভেঙে নরম করে ঘরের ভেতরে আনে।',
    },
    marginNote: {
      en: 'Material note: Traditional araish lime plaster combines slaked lime, marble dust, and stone burnishing to reflect heat and stay breathable.',
      bn: 'উপাদান নোট: পুরোনো আরাইশ চুন-পলেস্তারা মার্বেলের গুঁড়ো ও চুন দিয়ে তৈরি হয়, যা রোদের তাপ ফিরিয়ে দেয় এবং দেয়ালকে স্নিগ্ধ রাখে।',
    },
    body: {
      en: [
        'Walk around Lake Pichola around seven in the morning, and the stonework still holds the cool air from overnight. In Udaipur, architecture and water were never planned separately: steps lead straight down into the lake so breeze drifting over the surface slips directly through narrow alleys and shaded courtyards.',
        'Look closely at older havelis and you notice how thoughtfully they handle heat. Deep projecting eaves keep noon sun off bedroom walls, perforated stone screens let air pass while blocking glare, and thick lime-plastered masonry absorbs daytime warmth slowly before releasing it after dusk.',
        'When choosing where to stay or eat in the old quarter, modest restored courtyards often feel far more peaceful than sprawling lakeside resorts. Step back one lane from the busy waterfront, sit beside a stone arch with morning chai, and the whole pace of the city softens.',
      ],
      bn: [
        'সকাল সাতটার দিকে পিছোলা হ্রদের ধারে হাঁটলে পাথরের গায়ে তখনও রাতের ঠান্ডা লেগে থাকে। উদয়পুরে স্থাপত্য আর জলকে কখনো আলাদা করে ভাবা হয়নি: সিঁড়িগুলো সরাসরি জলে নেমে গেছে, যাতে জলের ওপর দিয়ে আসা বাতাস সরু গলি পেরিয়ে বাড়ির ভেতরের উঠোনে ঢুকতে পারে।',
        'পুরোনো হাভেলিগুলোর দিকে মন দিয়ে তাকালে বোঝা যায় গরম সামলানোর কৌশলটা কত সহজ। চওড়া ছাজা দুপুরের কড়া রোদ আটকায়, পাথরের জালি বাতাস ঢুকতে দিয়েও চোখে লাগা রোদ কমিয়ে দেয়, আর মোটা চুন-সুরকির দেয়াল দিনের তাপ ধীরে টেনে সন্ধ্যার পর ছাড়ে।',
        'পুরোনো শহরে থাকার বা খাওয়ার জায়গা বাছার সময় বড়সড় রিসোর্টের চেয়ে ছোট, সাদামাটা সংস্কার করা উঠোন-বাড়িগুলো অনেক বেশি শান্ত মনে হয়। ব্যস্ত ঘাট থেকে একটা গলি ভেতরে ঢুকে পাথরের খিলানের পাশে বসে সকালের চা খেলেই শহরের ছন্দটা ধরা পড়ে।',
      ],
    },
  },
  {
    id: 'tea-smoke-and-cedar-kyoto',
    kicker: { en: 'Place Essay · Japan', bn: 'ভ্রমণকথা · জাপান' },
    title: {
      en: 'From Sylhet to Uji: Notes on Mist and Tea',
      bn: 'সিলেট থেকে উজি: কুয়াশা আর চায়ের চেনা সম্পর্ক',
    },
    excerpt: {
      en: 'A quiet half-hour train south of Kyoto reveals how tea towns everywhere share a fondness for early mornings and slow rivers.',
      bn: 'কিয়োটো থেকে আধঘণ্টার ট্রেন পথে উজি শহরে গিয়ে মনে হয়—পৃথিবীর সব চায়ের জনপদই ভোর আর নদীর খুব কাছাকাছি থাকে।',
    },
    author: { en: 'AURKO Editorial', bn: 'অর্ক সম্পাদকীয়' },
    publishedDate: { en: 'Travel Essay · Revised 2026', bn: 'ভ্রমণকথা · ২০২৬ সংস্করণ' },
    readTime: { en: '5 min read', bn: '৫ মিনিটের পাঠ' },
    location: { en: 'Kyoto & Uji, Japan', bn: 'কিয়োটো ও উজি, জাপান' },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.webp',
    plateVariant: 'kyoto',
    pullQuote: {
      en: 'Step one train stop past the crowds and tea smells warmer, bridges feel wider, and nobody hurries.',
      bn: 'ভিড়ের স্টেশনটা ছেড়ে আর একটা স্টপ এগোলেই চায়ের গন্ধটা গাঢ় হয়, সেতুটা চওড়া মনে হয়, কারও আর তাড়া থাকে না।',
    },
    marginNote: {
      en: 'Transit note: Local trains on the Keihan line reach Uji from central Kyoto without needing reserved seats or complicated transfers.',
      bn: 'যাতায়াত নোট: কিয়োটো থেকে কেইহান লোকাল ট্রেনে কোনো আগাম আসন সংরক্ষণ ছাড়াই সহজে উজি পৌঁছানো যায়।',
    },
    body: {
      en: [
        'If you grew up anywhere between Kolkata’s morning roadside stalls and Sylhet’s rain-soaked hills, tea is less a beverage than a way of marking the hour. Arriving in Uji, just south of Kyoto, carries a quiet echo of that same habit—only expressed in cedarwood shopfronts, low bridges, and the warm nutty smell of roasted green leaves drifting into cool air.',
        'The Uji River runs clear and fast along the town edge, wide enough that morning clouds sit gently between forested slopes on both sides. Long before mid-day visitors appear, older residents walk dogs along the stone path and small family shops slide open their wooden shutters.',
        'What keeps Kyoto rewarding—even during busy seasons—is remembering that you do not owe every landmark a photograph. Spending two unhurried hours beside a teacup in Uji teaches far more about local rhythm than rushing between crowded gates.',
      ],
      bn: [
        'কলকাতার সকালের চায়ের দোকান বা সিলেটের বৃষ্টিভেজা টিলার আশপাশে যাঁদের বেড়ে ওঠা, তাঁদের কাছে চা শুধু পানীয় নয়—সময় মাপার একটা সহজ উপায়। কিয়োটোর দক্ষিণে উজি শহরে নামলেও সেই চেনা অনুভূতিটা হঠাৎ ফিরে আসে; শুধু এখানে পটভূমিতে থাকে কাঠের দোকান, নিচু সেতু আর ঠান্ডা বাতাসে ভেসে আসা ভাজা সবুজ চা-পাতার গন্ধ।',
        'শহরের ধার ঘেঁষে উজি নদীটা বেশ চওড়া ও স্বচ্ছ। দুই পাড়ের সবুজ পাহাড়ের মাঝখানে সকালের মেঘ আলতো করে জমে থাকে। দুপুরের ভিড় নামার অনেক আগেই স্থানীয় মানুষেরা পাথুরে পথে হাঁটতে বেরোন, আর পারিবারিক চায়ের দোকানগুলো একে একে কাঠের ঝাঁপি খোলে।',
        'ভিড়ের মৌসুমেও কিয়োটো ভালো লাগার আসল রহস্য হলো—প্রতিটা দর্শনীয় জায়গায় ছবি তোলার দায় মাথায় না নেওয়া। উজিতে এক কাপ চায়ের পাশে নিঃশব্দে দুটো ঘণ্টা বসে থাকলে শহরের মানুষ আর ছন্দটা অনেক বেশি কাছে আসে।',
      ],
    },
  },
  {
    id: 'field-notes-desk-archive',
    kicker: { en: 'Notebook · How We Write', bn: 'নোটবুক · আমাদের লেখার ধরন' },
    title: {
      en: 'Why We Leave Out Prices and Promises',
      bn: 'কেন আমরা ভাড়া আর নিশ্চিত প্রতিশ্রুতি লিখি না',
    },
    excerpt: {
      en: 'What changes in travel writing when you stop trying to sell a package and start sharing honest context instead.',
      bn: 'প্যাকেজ বিক্রির তাড়া বাদ দিয়ে যখন শুধু জায়গার আসল কথাটুকু লেখা হয়, তখন ভ্রমণকাহিনি কেমন বদলে যায়।',
    },
    author: { en: 'AURKO Editorial', bn: 'অর্ক সম্পাদকীয়' },
    publishedDate: { en: 'Editorial Note · 2026', bn: 'সম্পাদকীয় · ২০২৬' },
    readTime: { en: '4 min read', bn: '৪ মিনিটের পাঠ' },
    location: { en: 'AURKO Notebook', bn: 'অর্ক নোটবুক' },
    image: '/src/assets/images/journal_editorial_desk_1797350427410.webp',
    plateVariant: 'sylhet',
    pullQuote: {
      en: 'A reliable travel note tells you what is actually hard about a place—not only what photographs well.',
      bn: 'ভালো ভ্রমণ-নোট শুধু কোন কোণে ছবি সুন্দর ওঠে তা বলে না; জায়গাটার আসল ঝক্কিটাও আগে থেকেই জানিয়ে দেয়।',
    },
    marginNote: {
      en: 'Editorial policy: Details awaiting verification—including creator credits or live trip dates—are marked clearly instead of guessed.',
      bn: 'নীতিমালা: ভিডিও নির্মাতার নাম বা ভবিষ্যৎ ভ্রমণের তারিখের মতো অনিশ্চিত তথ্য অনুমান করে না লিখে স্পষ্টভাবে চিহ্নিত রাখা হয়।',
    },
    body: {
      en: [
        'Travel websites are crowded with urgent countdown banners, glossy stock adjectives, and fabricated "starting from" numbers that vanish the moment you actually inquire. They encourage rushing into choices before you even know whether a place fits the season you have free.',
        'At AURKO, we prefer keeping things plain. If a mountain pass triggers altitude sickness on day one, we say so. If monsoon trails bring leeches or winter fog delays boat departures, that belongs right next to the scenic description—not hidden in tiny fine print.',
        'The same rule applies to our Bangla edition. Rather than translating English marketing phrases word for word, every page in Bangla is drafted naturally from the ground up, keeping familiar river, season, and travel vocabulary intact.',
      ],
      bn: [
        'ভ্রমণের ওয়েবসাইটগুলো আজকাল ভরে থাকে তাড়াহুড়োর বিজ্ঞাপন, চকচকে বিশেষণ আর এমন সব “শুরু মাত্র...” ভাড়ায় যা বাস্তবে খোঁজ নিতে গেলেই উধাও হয়ে যায়। ফলে জায়গাটা আপনার সময়ের সঙ্গে আদৌ মানাবে কি না, তা বোঝার আগেই সিদ্ধান্ত নিতে চাপ তৈরি হয়।',
        'অর্ক-তে আমরা বিষয়টা সহজ রাখতে চাই। প্রথম দিনেই উঁচু গিরিপথে উঠলে যদি শরীর খারাপ হওয়ার ভয় থাকে, সেটা স্পষ্ট করে বলা জরুরি। বর্ষার বনে জোঁক থাকে বা শীতের কুয়াশায় নৌকা ছাড়তে দেরি হয়—এই তথ্যগুলোও ছবির ঠিক পাশেই থাকা দরকার।',
        'একই নিয়ম বাংলা সংস্করণেও মানা হয়। ইংরেজি বাক্যের শব্দে শব্দে তর্জমা না করে, বাংলায় যেভাবে আমরা নদী, ঋতু আর পথচলার কথা বলি—ঠিক সেই সহজ ভাষাতেই প্রতিটি পাতা লেখা হয়েছে।',
      ],
    },
  },
];

export const STAY_PROPERTIES: StayProperty[] = [
  {
    id: 'haveli-courtyard-style',
    name: { en: 'Restored Lakefront Haveli Style', bn: 'সংস্কার করা হ্রদতীরের হাভেলি ধরন' },
    location: { en: 'Old City · Udaipur, India', bn: 'পুরোনো শহর · উদয়পুর, ভারত' },
    region: 'india',
    architecturalStyle: { en: 'Lime-plastered Sandstone Courtyard', bn: 'চুন-সুরকি ও বেলেপাথরের উঠোন' },
    seasonality: { en: 'October – March', bn: 'অক্টোবর – মার্চ' },
    scaleNote: { en: 'Small family-scale (8–18 rooms)', bn: 'ছোট পরিসর (সাধারণত ৮–১৮ কক্ষ)' },
    image: '/src/assets/images/dest_rajasthan_palace_1797350424752.webp',
    plateVariant: 'udaipur',
    description: {
      en: 'Look for smaller heritage guesthouses tucked inside old-town lanes with carved window alcoves, shaded inner courtyards, and rooftop views facing west toward Lake Pichola.',
      bn: 'পুরোনো শহরের গলির ভেতর ছোট পরিসরের সংরক্ষিত হাভেলি খুঁজুন—যেখানে খোদাই করা ঝরোখা, ছায়াঘেরা উঠোন আর ছাদ থেকে পিছোলা হ্রদের পশ্চিমমুখী দৃশ্য মেলে।',
    },
    planningNote: {
      en: 'Confirm whether vehicle drop-off stops outside the lane and ask about quiet upper-floor rooms away from evening street music.',
      bn: 'গাড়ি কতদূর পর্যন্ত ঢোকে এবং সন্ধ্যার কোলাহল এড়াতে ওপরের তলার নিরিবিলি কক্ষ পাওয়া যাবে কি না আগে জেনে নিন।',
    },
  },
  {
    id: 'wooden-river-vessel-style',
    name: { en: 'Timber River Cruiser Style', bn: 'কাঠের ঐতিহ্যবাহী নৌযান ধরন' },
    location: { en: 'Khulna & Mongla · Bangladesh', bn: 'খুলনা ও মংলা · বাংলাদেশ' },
    region: 'bangladesh',
    architecturalStyle: { en: 'Shallow-draft Wooden Hull', bn: 'অগভীর জলে চলার উপযোগী কাঠের বজরা' },
    seasonality: { en: 'November – February', bn: 'নভেম্বর – ফেব্রুয়ারি' },
    scaleNote: { en: 'Small multi-cabin vessel', bn: 'কয়েক কেবিনের ছোট নৌযান' },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.webp',
    plateVariant: 'sundarbans',
    description: {
      en: 'Multi-day Sundarbans journeys rely on wooden tourist vessels built with open upper observation decks, mosquito-netted cabins, and smaller rowing dinghies towed behind for narrow creek excursions.',
      bn: 'কয়েক দিনের সুন্দরবন ভ্রমণের জন্য উপযোগী হলো খোলা ছাদ-ডেক, মশারিযুক্ত কেবিন আর সরু খাঁড়িতে ঢোকার মতো ছোট ডিঙি নৌকা সঙ্গে রাখা কাঠের নৌযান।',
    },
    planningNote: {
      en: 'Verify valid forest permits, life jackets, freshwater supply, and whether generator noise pauses overnight during anchorage.',
      bn: 'বন বিভাগের বৈধ অনুমতি, লাইফ জ্যাকেট, পর্যাপ্ত পানীয় জল এবং রাতে নোঙর করার পর জেনারেটর বন্ধ থাকে কি না নিশ্চিত হয়ে নিন।',
    },
  },
  {
    id: 'machiya-timber-style',
    name: { en: 'Cedar Machiya & Small Ryokan Style', bn: 'কাঠের মাচিয়া ও ছোট রিওকান ধরন' },
    location: { en: 'Residential Wards · Kyoto, Japan', bn: 'আবাসিক এলাকা · কিয়োটো, জাপান' },
    region: 'international',
    architecturalStyle: { en: 'Timber Frame & Sliding Shoji', bn: 'দেবদারু কাঠ ও স্লাইডিং দরজা' },
    seasonality: { en: 'Year-round · Peak Apr & Nov', bn: 'সারা বছর · ভিড় এপ্রিল ও নভেম্বর' },
    scaleNote: { en: 'Townhouse or 5–10 room inn', bn: 'ছোট বাড়ি বা ৫–১০ কক্ষের আবাস' },
    image: '/src/assets/images/dest_kyoto_sanctuary_1797350425575.webp',
    plateVariant: 'kyoto',
    description: {
      en: 'Staying in a modest renovated townhouse or family-run ryokan away from Kyoto Station lets you walk straight into quiet morning streets and hear rain gently on wooden eaves.',
      bn: 'কিয়োটো স্টেশনের ভিড় ছেড়ে পাড়ার ভেতর সংস্কার করা কাঠের বাড়ি বা ছোট রিওকানে থাকলে ভোরেই শান্ত গলিতে বেরিয়ে পড়া যায় আর চালে বৃষ্টির শব্দ শোনা যায়।',
    },
    planningNote: {
      en: 'Wooden walls carry sound easily; lighter sleepers may prefer rooms set back from busy lanes. Check stairs if carrying large suitcases.',
      bn: 'কাঠের দেয়ালে শব্দ সহজে ভেদ করে; বড় লাগেজ থাকলে সিঁড়ির সুবিধা আগেই যাচাই করে নেওয়া ভালো।',
    },
  },
  {
    id: 'earth-lodge-ladakh-style',
    name: { en: 'Rammed-Earth Valley Lodge Style', bn: 'মাটির ইটের উপত্যকা লজ ধরন' },
    location: { en: 'Sham & Indus Valleys · Ladakh, India', bn: 'শ্যাম ও সিন্ধু উপত্যকা · লাদাখ, ভারত' },
    region: 'india',
    architecturalStyle: { en: 'Sun-dried Mud Brick & Poplar Timber', bn: 'রোদে শুকানো মাটির ইট ও পপলার কাঠ' },
    seasonality: { en: 'May – October', bn: 'মে – অক্টোবর' },
    scaleNote: { en: 'Low-rise village lodge', bn: 'ছোট গ্রামীণ লজ' },
    image: '/src/assets/images/trip_himalayan_expedition_1797350425096.webp',
    plateVariant: 'ladakh',
    description: {
      en: 'Traditional Ladakhi architecture traps daytime solar warmth through thick earthen walls and large south-facing glass windows—far more comfortable than thin modern concrete blocks.',
      bn: 'লাদাখের পুরোনো নির্মাণশৈলীতে মোটা মাটির দেয়াল আর দক্ষিণমুখী বড় জানালার মাধ্যমে দিনের রোদ ঘরের ভেতর ধরে রাখা হয়—পাতলা কংক্রিটের ঘরের চেয়ে তা অনেক বেশি আরামদায়ক।',
    },
    planningNote: {
      en: 'Ask whether warm water runs on solar heating (best in late afternoon) and whether basic oxygen support is available on site.',
      bn: 'গরম জল সৌরশক্তিতে চলে কি না (বিকেলের দিকে ভালো পাওয়া যায়) এবং প্রয়োজনীয় অক্সিজেন সহায়তা আছে কি না জেনে রাখুন।',
    },
  },
  {
    id: 'tea-bungalow-style',
    name: { en: 'Tea-Estate Bungalow & Cottage Style', bn: 'চা-বাগানের বাংলো ও কটেজ ধরন' },
    location: { en: 'Sreemangal · Sylhet, Bangladesh', bn: 'শ্রীমঙ্গল · সিলেট, বাংলাদেশ' },
    region: 'bangladesh',
    architecturalStyle: { en: 'Wide Veranda Hill Bungalow', bn: 'চওড়া বারান্দাওয়ালা টিলা-বাংলো' },
    seasonality: { en: 'September – March', bn: 'সেপ্টেম্বর – মার্চ' },
    scaleNote: { en: 'Low-density garden retreat', bn: 'কম ঘনত্বের বাগান-আবাস' },
    image: '/src/assets/images/dest_sylhet_tea_mist_1797351103950.webp',
    plateVariant: 'sylhet',
    description: {
      en: 'The best stays around Sreemangal favour wide screened verandas overlooking rain trees and low tea ridges rather than tall urban hotel blocks.',
      bn: 'শ্রীমঙ্গলের সেরা থাকার জায়গাগুলো হলো উঁচু শহরের হোটেলের বদলে রেইনট্রি ও চায়ের টিলার দিকে মুখ করা প্রশস্ত বারান্দাযুক্ত বাংলো বা কটেজ।',
    },
    planningNote: {
      en: 'Mosquito coils or nets remain essential around dusk, especially during humid post-monsoon evenings.',
      bn: 'বিশেষ করে বর্ষা-পরবর্তী সন্ধ্যার আর্দ্র আবহাওয়ায় মশারি বা মশা তাড়ানোর ব্যবস্থা থাকা জরুরি।',
    },
  },
  {
    id: 'cliffside-villa-style',
    name: { en: 'Limestone Terrace Villa Style', bn: 'চুনাপাথরের পাহাড়ি ভিলা ধরন' },
    location: { en: 'Ravello · Amalfi Coast, Italy', bn: 'রাভেলো · আমালফি উপকূল, ইতালি' },
    region: 'international',
    architecturalStyle: { en: 'Vaulted Stone & Ceramic Tile', bn: 'খিলানযুক্ত পাথর ও সিরামিক টাইলস' },
    seasonality: { en: 'May – October', bn: 'মে – অক্টোবর' },
    scaleNote: { en: 'Small hillside property', bn: 'পাহাড়চূড়ার ছোট আবাস' },
    image: '/src/assets/images/dest_ravello_amalfi_1797351105520.webp',
    plateVariant: 'amalfi',
    description: {
      en: 'Smaller stone properties sitting above the main village square offer breezy lemon-terrace mornings and wide views down toward the bay without coastal road noise.',
      bn: 'মূল চত্বরের ওপরে থাকা ছোট পাথুরে বাড়িগুলোতে নিচের সড়কের শব্দ ছাড়াই লেবুবনের বাতাস আর সাগরের বিস্তৃত দৃশ্য পাওয়া যায়।',
    },
    planningNote: {
      en: 'Always ask how many steps separate the nearest road drop-off from reception before packing heavy wheeled bags.',
      bn: 'ভারী চাকাযুক্ত স্যুটকেস নেওয়ার আগে গাড়ি থামার জায়গা থেকে কক্ষ পর্যন্ত কয়টি সিঁড়ি আছে তা জেনে নেওয়া ভালো।',
    },
  },
];

export const FLIGHT_CORRIDORS: FlightCorridor[] = [
  {
    id: 'dac-ccu-tokyo',
    corridorName: {
      en: 'Bengal & East India → Kyoto',
      bn: 'বাংলা ও পূর্ব ভারত → কিয়োটো',
    },
    originHubs: 'DAC · CCU → KIX / HND',
    destinationCode: 'KIX',
    destinationCity: { en: 'Kyoto via Kansai or Haneda', bn: 'কিয়োটো (কানসাই বা হানেদা হয়ে)' },
    typicalRouting: {
      en: 'One-stop flights commonly route through Bangkok, Singapore, Kuala Lumpur, or Hong Kong; onward Haruka Express or Shinkansen connects directly into Kyoto Station.',
      bn: 'সাধারণত ব্যাংকক, সিঙ্গাপুর, কুয়ালালামপুর বা হংকং হয়ে এক স্টপ ফ্লাইট; এরপর হারুকা এক্সপ্রেস বা শিনকানসেন ট্রেনে সরাসরি কিয়োটো স্টেশন।',
    },
    seasonalWindow: {
      en: 'Cherry blossom (late March–April) and autumn foliage (November) sell out early; verify visa lead times well ahead.',
      bn: 'চেরি ফুল (মার্চের শেষ–এপ্রিল) ও শরতের লাল পাতার (নভেম্বর) সময় টিকিট দ্রুত ফুরিয়ে যায়; ভিসার সময় আগে হিসাব করে নিন।',
    },
    advisoryNote: {
      en: 'Arriving into Kansai (KIX) during daylight hours avoids late-night luggage transfers between rail lines after a long flight.',
      bn: 'দীর্ঘ ফ্লাইটের পর রাতের ট্রেন বদলের ঝক্কি এড়াতে দিনের বেলায় কানসাই (KIX) বিমানবন্দরে পৌঁছানো সহজ।',
    },
    transitNote: {
      en: 'Typical 1-stop eastbound transit · Check live carrier schedules',
      bn: 'সাধারণত ১ স্টপ যাত্রা · বিমানসংস্থার হালনাগাদ সময়সূচি দেখুন',
    },
  },
  {
    id: 'del-bom-naples',
    corridorName: {
      en: 'South Asia → Amalfi / Ravello',
      bn: 'দক্ষিণ এশিয়া → আমালফি ও রাভেলো',
    },
    originHubs: 'DEL · BOM · DAC → FCO / NAP',
    destinationCode: 'NAP',
    destinationCity: { en: 'Ravello via Rome or Naples', bn: 'রাভেলো (রোম বা নেপলস হয়ে)' },
    typicalRouting: {
      en: 'One-stop flights via Doha, Dubai, Abu Dhabi, or European hubs into Rome (FCO) or Naples (NAP). From Rome, high-speed trains reach Naples quickly before the hillside road climb.',
      bn: 'দোহা, দুবাই, আবুধাবি বা ইউরোপের হাব হয়ে রোম (FCO) বা নেপলস (NAP)। রোম থেকে দ্রুতগতির ট্রেনে নেপলস হয়ে পাহাড়ি সড়কে রাভেলো।',
    },
    seasonalWindow: {
      en: 'May–June and September–mid October generally offer comfortable walking weather and calmer coastal ferries.',
      bn: 'মে–জুন ও সেপ্টেম্বর থেকে অক্টোবরের মাঝামাঝি সময় হাঁটাচলা ও ফেরি যাত্রার জন্য বেশি আরামদায়ক।',
    },
    advisoryNote: {
      en: 'Packing a single manageable soft-sided bag makes train boarding and Ravello’s stone stairs noticeably easier.',
      bn: 'ট্রেনে ওঠা এবং রাভেলোর সিঁড়ি দিয়ে হাঁটার জন্য একটি মাঝারি নরম ব্যাগ নেওয়া অনেক বেশি সুবিধাজনক।',
    },
    transitNote: {
      en: 'Typical overnight westbound transit · Verify Schengen visa timelines',
      bn: 'সাধারণত রাতের ফ্লাইট · শেনজেন ভিসার সময় আগে থেকে যাচাই করুন',
    },
  },
  {
    id: 'dac-ccu-udaipur',
    corridorName: {
      en: 'Dhaka & Kolkata → Udaipur',
      bn: 'ঢাকা ও কলকাতা → উদয়পুর',
    },
    originHubs: 'DAC · CCU → DEL / BOM → UDR',
    destinationCode: 'UDR',
    destinationCity: { en: 'Udaipur Airport (UDR)', bn: 'উদয়পুর বিমানবন্দর (UDR)' },
    typicalRouting: {
      en: 'Kolkata offers domestic flights into Udaipur (direct seasonally or via Delhi/Mumbai). Travellers from Dhaka generally connect via Kolkata or Delhi.',
      bn: 'কলকাতা থেকে দিল্লি বা মুম্বাই হয়ে (মৌসুম ভেদে সরাসরি) উদয়পুর যাওয়া যায়। ঢাকা থেকে সাধারণত কলকাতা বা দিল্লি হয়ে সংযোগ।',
    },
    seasonalWindow: {
      en: 'October through early March offers pleasant afternoons and crisp mornings.',
      bn: 'অক্টোবর থেকে মার্চের শুরু পর্যন্ত আরামদায়ক দুপুর ও শীতল সকাল পাওয়া যায়।',
    },
    advisoryNote: {
      en: 'Leave generous buffers when switching between international and domestic terminals in Delhi or Mumbai to avoid rushed immigration.',
      bn: 'দিল্লি বা মুম্বাইয়ে আন্তর্জাতিক ও অভ্যন্তরীণ টার্মিনাল বদলের জন্য হাতে যথেষ্ট সময় রাখা জরুরি।',
    },
    transitNote: {
      en: 'Regional domestic or cross-border connection · Check baggage through-rules',
      bn: 'আঞ্চলিক সংযোগ · ব্যাগেজ ট্রান্সফারের নিয়ম আগে জেনে নিন',
    },
  },
  {
    id: 'international-to-bengal',
    corridorName: {
      en: 'International Hubs → Bengal Delta',
      bn: 'আন্তর্জাতিক শহর → বাংলা বদ্বীপ',
    },
    originHubs: 'LHR · SIN · DXB → DAC / CCU',
    destinationCode: 'DAC',
    destinationCity: { en: 'Dhaka (DAC) & Kolkata (CCU)', bn: 'ঢাকা (DAC) ও কলকাতা (CCU)' },
    typicalRouting: {
      en: 'Arrive into Dhaka (DAC) for onward domestic hops toward Sylhet (ZYL) or Jashore (JSR) for Khulna/Sundarbans; arrive into Kolkata (CCU) for West Bengal and eastern Himalayan gateways.',
      bn: 'সিলেট বা যশোর/খুলনা হয়ে সুন্দরবনের জন্য ঢাকা (DAC); আর পশ্চিমবঙ্গ ও পূর্ব হিমালয়ের পথে যাওয়ার জন্য কলকাতা (CCU)।',
    },
    seasonalWindow: {
      en: 'November to February brings drier air and clearer skies; factor winter morning fog into domestic flight times.',
      bn: 'নভেম্বর থেকে ফেব্রুয়ারি শুষ্ক আকাশ থাকে; তবে শীতের ভোরে কুয়াশার কারণে অভ্যন্তরীণ ফ্লাইটে দেরি হতে পারে।',
    },
    advisoryNote: {
      en: 'Avoid booking tight same-day connections out of Dhaka or Kolkata during December–January dense fog mornings.',
      bn: 'ডিসেম্বর–জানুয়ারির ঘন কুয়াশার সকালে একই দিনে খুব কম বিরতির অভ্যন্তরীণ ফ্লাইট না রাখাই নিরাপদ।',
    },
    transitNote: {
      en: 'Long-haul arrival + domestic connection · Verify visa & fog delays',
      bn: 'দীর্ঘ ফ্লাইট ও অভ্যন্তরীণ সংযোগ · ভিসা ও কুয়াশার ঝুঁকি মাথায় রাখুন',
    },
  },
];

export const HOSTED_TRIPS: HostedTrip[] = [
  {
    id: 'ladakh-autumn-hosted',
    title: {
      en: 'Ladakh in Slow Autumn',
      bn: 'ধীরগতির শরতে লাদাখ',
    },
    season: { en: 'Sample Concept · Autumn Window (Sep)', bn: 'নমুনা সূচি · সম্ভাব্য সময় সেপ্টেম্বর' },
    duration: { en: '8 Days / 7 Nights', bn: '৮ দিন / ৭ রাত' },
    groupFormat: { en: 'Concept: Small Group (Unconfirmed)', bn: 'ধারণা: ছোট দল (চূড়ান্ত নয়)' },
    statusNote: {
      en: 'Sample outline only — dates and pricing are not yet published.',
      bn: 'এটি কেবল একটি নমুনা পরিকল্পনা — তারিখ ও খরচ এখনো ঘোষিত নয়।',
    },
    region: 'india',
    hostApproach: {
      en: 'Built around gradual acclimatisation and morning monastery visits rather than long rushing drives.',
      bn: 'দ্রুত দৌড়ঝাঁপের বদলে ধীরে উচ্চতার সঙ্গে মানিয়ে নেওয়া ও সকালের শান্ত মঠ-দর্শনকে গুরুত্ব দিয়ে সাজানো।',
    },
    image: '/src/assets/images/hosted_mountain_sunrise_camp_1797428241031.webp',
    plateVariant: 'ladakh',
    overview: {
      en: 'As summer crowds thin and poplar leaves turn yellow along the Indus, this sample week spends its first nights low in Sham Valley before crossing toward Leh and Nubra.',
      bn: 'গ্রীষ্মের ভিড় কমে এসে যখন সিন্ধু তীরের পপলার পাতা হলুদ হতে শুরু করে, তখন প্রথম কয়েক রাত কম উচ্চতার শ্যাম উপত্যকায় কাটিয়ে লেহ ও নুব্রার দিকে যাওয়ার একটি নমুনা সূচি।',
    },
    inclusions: [
      { en: 'Low-rise earthen lodge accommodation (planned)', bn: 'মাটির ইটের ছোট লজে থাকার পরিকল্পনা' },
      { en: 'Overland vehicle support with acclimatisation pacing', bn: 'ধীর অভিযোজনের উপযোগী গাড়ি ও চালক' },
      { en: 'Basic local meals and warm tea breaks on route', bn: 'স্থানীয় খাবার ও পথের চা বিরতি' },
    ],
    exclusions: [
      { en: 'Airfare into/out of Leh (IXL) and travel insurance', bn: 'লেহ (IXL) যাওয়া-আসার বিমানভাড়া ও ভ্রমণ বীমা' },
      { en: 'Personal mountain gear, tips, and unscheduled expenses', bn: 'ব্যক্তিগত শীতপোশাক ও আনুষঙ্গিক খরচ' },
    ],
    practicalNotes: {
      en: 'Requires comfort with thin air above 3,000m and cool night temperatures. Consult a doctor beforehand if you have respiratory or heart conditions.',
      bn: '৩,০০০ মিটারের ওপরে পাতলা বাতাস ও রাতের ঠান্ডার জন্য প্রস্তুত থাকা দরকার। শ্বাসকষ্ট বা হৃদরোগ থাকলে আগে চিকিৎসকের পরামর্শ নিন।',
    },
    itinerary: [
      {
        day: { en: 'Days 01 – 02', bn: 'দিন ০১ – ০২' },
        title: { en: 'Arrive Leh & Rest in Sham Valley', bn: 'লেহ অবতরণ ও শ্যাম উপত্যকায় বিশ্রাম' },
        detail: {
          en: 'Descend directly to lower elevation (~3,100m) for gentle village walks and hydration.',
          bn: 'অবতরণের পরপরই কম উচ্চতায় (~৩,১০০ মি.) নেমে বিশ্রাম ও হালকা হাঁটা।',
        },
      },
      {
        day: { en: 'Days 03 – 04', bn: 'দিন ০৩ – ০৪' },
        title: { en: 'Alchi, Likir & Leh Old Town', bn: 'আলচি, লিকির ও পুরোনো লেহ' },
        detail: {
          en: 'Quiet study of older earthen monasteries and unhurried time around Leh’s back lanes.',
          bn: 'পুরোনো মঠগুলোর স্থাপত্য দেখা ও লেহ শহরের ভেতরের গলিতে শান্ত বিকেল।',
        },
      },
      {
        day: { en: 'Days 05 – 06', bn: 'দিন ০৫ – ০৬' },
        title: { en: 'Pass Crossing Toward Nubra', bn: 'গিরিপথ পেরিয়ে নুব্রার দিকে' },
        detail: {
          en: 'Early start over high mountain switchbacks into orchard villages beside the Shyok River.',
          bn: 'ভোরে রওনা দিয়ে শায়ক নদীর তীরের বাগানঘেরা গ্রামগুলোতে পৌঁছানো।',
        },
      },
      {
        day: { en: 'Days 07 – 08', bn: 'দিন ০৭ – ০৮' },
        title: { en: 'Morning Return & Departure', bn: 'সকালের যাত্রা ও প্রত্যাবর্তন' },
        detail: {
          en: 'Sunrise monastery visit near Leh before buffer time ahead of morning flights.',
          bn: 'সকালের ফ্লাইটের আগে হাতে যথেষ্ট সময় রেখে লেহ-তে ফিরে আসা।',
        },
      },
    ],
  },
  {
    id: 'sundarbans-winter-drift',
    title: {
      en: 'Winter Water in the Sundarbans',
      bn: 'শীতের সুন্দরবন ও নদীভ্রমণ',
    },
    season: { en: 'Sample Concept · Winter Window (Nov–Feb)', bn: 'নমুনা সূচি · সম্ভাব্য সময় নভেম্বর–ফেব্রুয়ারি' },
    duration: { en: '5 Days / 4 Nights', bn: '৫ দিন / ৪ রাত' },
    groupFormat: { en: 'Concept: Small Boat Group (Unconfirmed)', bn: 'ধারণা: ছোট নৌযান দল (চূড়ান্ত নয়)' },
    statusNote: {
      en: 'Sample outline only — vessel charter and dates are not yet confirmed.',
      bn: 'এটি কেবল একটি নমুনা পরিকল্পনা — নৌযান ও তারিখ এখনো চূড়ান্ত নয়।',
    },
    region: 'bangladesh',
    hostApproach: {
      en: 'Flexible creek routes shaped around real tidal tables and forest department rules.',
      bn: 'প্রকৃত জোয়ার-ভাটার সময় ও বন বিভাগের নিয়ম মেনে নমনীয় জলপথ।',
    },
    image: '/src/assets/images/dest_sundarbans_bengal_1797350424511.webp',
    plateVariant: 'sundarbans',
    overview: {
      en: 'Starting from Khulna or Mongla, this sample route trades fast sightseeing for slow river mornings, silent rowing in permitted creeks, and simple freshly cooked delta meals.',
      bn: 'খুলনা বা মংলা থেকে শুরু করে দ্রুত ঘোরাঘুরির বদলে ভোরের কুয়াশা, অনুমোদিত খাঁড়িতে বৈঠা বেয়ে ঢোকা আর নৌকায় রান্না করা তাজা খাবার নিয়ে সাজানো একটি নমুনা সূচি।',
    },
    inclusions: [
      { en: 'Standard cabin berth on a licensed timber river boat (planned)', bn: 'অনুমোদিত কাঠের নৌযানে কেবিনে থাকার পরিকল্পনা' },
      { en: 'Forest entry permits, local guide & guard coordination', bn: 'বন বিভাগের অনুমতি, গাইড ও রক্ষীর সমন্বয়' },
      { en: 'All onboard meals, drinking water & evening tea', bn: 'নৌযানে তিন বেলার খাবার, পানীয় জল ও বিকেলের চা' },
    ],
    exclusions: [
      { en: 'Transport to Khulna/Mongla (flights, trains, or road cars)', bn: 'খুলনা বা মংলা পৌঁছানোর যাতায়াত খরচ' },
      { en: 'Personal camera fees levied by authorities & insurance', bn: 'ক্যামেরা ফি (যদি প্রযোজ্য হয়) ও ব্যক্তিগত বীমা' },
    ],
    practicalNotes: {
      en: 'Expect limited electricity hours overnight, basic cabin bathrooms, and almost zero mobile reception after entering deeper channels. Ideal for travellers who appreciate simplicity.',
      bn: 'রাতে বিদ্যুৎ সরবরাহ সীমিত থাকতে পারে, কেবিনের বাথরুম বেশ সাধারণ এবং গভীর খাঁড়িতে মোবাইল নেটওয়ার্ক থাকে না। সহজ পরিবেশ যাঁদের ভালো লাগে তাঁদের জন্য উপযোগী।',
    },
    itinerary: [
      {
        day: { en: 'Day 01', bn: 'দিন ০১' },
        title: { en: 'Boarding & Moving South', bn: 'নৌকায় ওঠা ও দক্ষিণের পথে যাত্রা' },
        detail: {
          en: 'Set off from the pier with afternoon tea as wide estuary banks slowly turn forested.',
          bn: 'দুপুরের পর ঘাট ছেড়ে ক্রমে ঘন হয়ে আসা বনভূমির দিকে যাত্রা শুরু।',
        },
      },
      {
        day: { en: 'Days 02 – 03', bn: 'দিন ০২ – ০৩' },
        title: { en: 'Harbaria & Kotka Creek Outings', bn: 'হাড়বাড়িয়া ও কটকার খাঁড়ি ভ্রমণ' },
        detail: {
          en: 'Small-boat rowing when tides allow, plus unhurried walks along permitted timber walkways.',
          bn: 'জোয়ারের সুবিধামতো ছোট নৌকায় খাঁড়ি দেখা ও অনুমোদিত কাঠের পথে হাঁটা।',
        },
      },
      {
        day: { en: 'Day 04', bn: 'দিন ০৪' },
        title: { en: 'Estuary Edge & Return Drift', bn: 'মোহনার পাড় ও ফেরার পথ' },
        detail: {
          en: 'Slow morning watch near coastal river bends before beginning the upriver return.',
          bn: 'সকালে নদীর বাঁক ও উপকূলীয় দৃশ্য দেখে ধীরে ধীরে উজানের পথে ফেরা।',
        },
      },
      {
        day: { en: 'Day 05', bn: 'দিন ০৫' },
        title: { en: 'Morning Arrival at Pier', bn: 'সকালে ঘাটে ফেরা ও বিদায়' },
        detail: {
          en: 'Breakfast on deck prior to disembarkation and onward overland travel.',
          bn: 'ডেকে শেষ সকালের নাস্তা সেরে ঘাটে নামা ও পরবর্তী যাত্রা।',
        },
      },
    ],
  },
  {
    id: 'kyoto-spring-craft-trail',
    title: {
      en: 'Kyoto & Uji on Foot',
      bn: 'পায়ে হেঁটে কিয়োটো ও উজি',
    },
    season: { en: 'Sample Concept · Spring or Late Autumn', bn: 'নমুনা সূচি · বসন্ত বা শরতের শেষ' },
    duration: { en: '7 Days / 6 Nights', bn: '৭ দিন / ৬ রাত' },
    groupFormat: { en: 'Concept: Small Group (Unconfirmed)', bn: 'ধারণা: ছোট দল (চূড়ান্ত নয়)' },
    statusNote: {
      en: 'Sample outline only — dates, partner studios, and fees are not confirmed.',
      bn: 'এটি কেবল একটি নমুনা পরিকল্পনা — তারিখ, কর্মশালা ও খরচ এখনো চূড়ান্ত নয়।',
    },
    region: 'international',
    hostApproach: {
      en: 'Public rail transit, early temple starts, and generous unscheduled walking hours.',
      bn: 'স্থানীয় রেল, খুব ভোরে বাগান দেখা আর নিজের মতো ঘুরে বেড়ানোর পর্যাপ্ত সময় রাখা।',
    },
    image: '/src/assets/images/explore_asia_kyoto_spring_1797428245258.webp',
    plateVariant: 'kyoto',
    overview: {
      en: 'Designed around everyday neighbourhoods rather than coach-bus loops—balancing quiet Kyoto side streets, a day along the Uji River, and time for textiles, paper, and local tea.',
      bn: 'বড় ট্যুর বাসের বদলে প্রতিদিনের পাড়ার ছন্দ ধরে সাজানো একটি সপ্তাহ—কিয়োটোর শান্ত গলি, উজি নদীর ধারে একটি পূর্ণ দিন আর কাপড়, কাগজ ও চায়ের সন্ধানে হাঁটা।',
    },
    inclusions: [
      { en: 'Neighbourhood inn / guesthouse lodging (planned)', bn: 'আবাসিক এলাকার ছোট হোটেলে/ইনে থাকার পরিকল্পনা' },
      { en: 'Local rail/IC transit guidance & morning walking routes', bn: 'স্থানীয় ট্রেন ও সকালের হাঁটার সহজ নির্দেশনা' },
    ],
    exclusions: [
      { en: 'International flights, Japan visa fees & travel insurance', bn: 'আন্তর্জাতিক বিমানভাড়া, ভিসা ফি ও ভ্রমণ বীমা' },
      { en: 'Most lunches, dinners, and personal purchases', bn: 'বেশিরভাগ দুপুর/রাতের খাবার ও ব্যক্তিগত কেনাকাটা' },
    ],
    practicalNotes: {
      en: 'Expect 10,000–16,000 walking steps daily on paved lanes and occasional temple steps. Vegetarian or halal dining requires planning ahead.',
      bn: 'প্রতিদিন প্রায় ১০ থেকে ১৬ হাজার কদম হাঁটার অভ্যাস থাকা ভালো। নিরামিষ বা হালাল খাবারের জন্য আগে থেকে তালিকা করে নেওয়া সুবিধাজনক।',
    },
    itinerary: [
      {
        day: { en: 'Days 01 – 02', bn: 'দিন ০১ – ০২' },
        title: { en: 'Settle In & Riverbank Walks', bn: 'পৌঁছানো ও নদীর পাড়ে হাঁটা' },
        detail: {
          en: 'Shake off flight fatigue along the Kamo River and explore local evening eateries.',
          bn: 'কামো নদীর ধারে হেঁটে ভ্রমণের ক্লান্তি কাটানো ও স্থানীয় খাবারের দোকান দেখা।',
        },
      },
      {
        day: { en: 'Days 03 – 04', bn: 'দিন ০৩ – ০৪' },
        title: { en: 'Early Gardens & Side-Street Craft', bn: 'ভোরের বাগান ও গলির কারুকাজ' },
        detail: {
          en: 'Reach quieter temples near opening time and reserve afternoons for ceramics and paper shops.',
          bn: 'ভোরে খোলার সময় শান্ত মন্দির দেখা ও বিকেলে মৃৎশিল্প আর কাগজের দোকান ঘোরা।',
        },
      },
      {
        day: { en: 'Day 05', bn: 'দিন ০৫' },
        title: { en: 'Day by Local Rail in Uji', bn: 'লোকাল ট্রেনে উজি শহরে একটি দিন' },
        detail: {
          en: 'Slow lunch beside the river, green-tea roasting lanes, and quiet cedar bridges.',
          bn: 'নদীর ধারে দুপুরের খাবার, ভাজা চায়ের গলি আর দেবদারু কাঠের শান্ত সেতু।',
        },
      },
      {
        day: { en: 'Days 06 – 07', bn: 'দিন ০৬ – ০৭' },
        title: { en: 'Unscheduled Morning & Departure', bn: 'নিজের মতো সকাল ও ফেরা' },
        detail: {
          en: 'Buffer day to revisit a favourite bakery or street before heading back to Kansai Airport.',
          bn: 'প্রিয় কোনো ক্যাফে বা গলিতে আবার ঢুঁ মেরে কানসাই বিমানবন্দরে ফেরা।',
        },
      },
    ],
  },
];
