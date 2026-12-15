import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Navigation } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Destination, Language } from '../types/travel';
import { DESTINATIONS } from '../data/aurkoData';
import { t } from '../data/translations';

interface InteractiveJourneyMapProps {
  lang: Language;
  onSelectDestination: (dest: Destination) => void;
  onCurateRoute: (title: string) => void;
}

type OriginHubId = 'kolkata' | 'dhaka' | 'delhi' | 'london';

interface OriginHub {
  id: OriginHubId;
  code: string;
  label: { en: string; bn: string };
  x: number;
  y: number;
}

const ORIGIN_HUBS: OriginHub[] = [
  { id: 'kolkata', code: 'CCU', label: { en: 'Kolkata', bn: 'কলকাতা' }, x: 642, y: 266 },
  { id: 'dhaka', code: 'DAC', label: { en: 'Dhaka', bn: 'ঢাকা' }, x: 662, y: 256 },
  { id: 'delhi', code: 'DEL', label: { en: 'New Delhi', bn: 'নতুন দিল্লি' }, x: 575, y: 212 },
  { id: 'london', code: 'LHR', label: { en: 'London', bn: 'লন্ডন' }, x: 188, y: 120 },
];

const DEST_COORDS: Record<string, { x: number; y: number; transitNote: { en: string; bn: string } }> = {
  'sundarbans-padma': {
    x: 668,
    y: 282,
    transitNote: {
      en: 'Domestic hop to Jashore or executive overland transfer to Khulna boarding pier.',
      bn: 'যশোরে সংক্ষিপ্ত ফ্লাইট অথবা খুলনা ঘাট পর্যন্ত ব্যক্তিগত গাড়ির আরামদায়ক যাত্রা।',
    },
  },
  'sylhet-sreemangal': {
    x: 682,
    y: 244,
    transitNote: {
      en: 'Short flight into Sylhet Osmani (ZYL) followed by scenic tea-valley drive.',
      bn: 'সিলেট ওসমানী বিমানবন্দরে সংক্ষিপ্ত ফ্লাইট এবং চা-বাগানের ভেতর দিয়ে সড়কপথ।',
    },
  },
  'udaipur-mewar': {
    x: 552,
    y: 254,
    transitNote: {
      en: 'Direct morning connection via Delhi or Mumbai into Maharana Pratap Airport (UDR).',
      bn: 'দিল্লি বা মুম্বাই হয়ে উদয়পুর বিমানবন্দরে সকালের আরামদায়ক সংযোগ।',
    },
  },
  'ladakh-nubra': {
    x: 582,
    y: 174,
    transitNote: {
      en: 'Clear-sky morning Himalayan approach into Leh (IXL) with gentle valley descent.',
      bn: 'সকালের স্বচ্ছ আকাশে হিমালয় পেরিয়ে লেহ বিমানবন্দরে অবতরণ ও শ্যাম উপত্যকায় বিশ্রাম।',
    },
  },
  'kyoto-uji': {
    x: 882,
    y: 198,
    transitNote: {
      en: 'One-stop widebody arrival into Kansai (KIX) and direct Haruka express to Kyoto.',
      bn: 'কানসাই বিমানবন্দরে ওয়াইডবডি আগমন এবং হারুকা এক্সপ্রেসে সরাসরি কিয়োটো।',
    },
  },
  'ravello-amalfi': {
    x: 266,
    y: 178,
    transitNote: {
      en: 'Widebody corridor into Rome or Naples followed by private cliffside coastal transfer.',
      bn: 'রোম বা নেপলসে অবতরণের পর ব্যক্তিগত গাড়িতে উপকূলীয় পাহাড়ি পথে রাভেলো।',
    },
  },
};

export const InteractiveJourneyMap: React.FC<InteractiveJourneyMapProps> = ({
  lang,
  onSelectDestination,
  onCurateRoute,
}) => {
  const [originId, setOriginId] = useState<OriginHubId>('kolkata');
  const [activeDestId, setActiveDestId] = useState<string>('sundarbans-padma');
  const prefersReduced = useReducedMotion();

  const origin = ORIGIN_HUBS.find((h) => h.id === originId) ?? ORIGIN_HUBS[0];
  const activeDest = DESTINATIONS.find((d) => d.id === activeDestId) ?? DESTINATIONS[0];
  const destPoint = DEST_COORDS[activeDest.id] ?? DEST_COORDS['sundarbans-padma'];

  const curvePath = useMemo(() => {
    const dx = destPoint.x - origin.x;
    const dy = destPoint.y - origin.y;
    const dist = Math.hypot(dx, dy);
    const arcLift = Math.max(36, Math.min(130, dist * 0.28));
    const cx = (origin.x + destPoint.x) / 2;
    const cy = (origin.y + destPoint.y) / 2 - arcLift;
    return `M ${origin.x} ${origin.y} Q ${cx} ${cy} ${destPoint.x} ${destPoint.y}`;
  }, [origin.x, origin.y, destPoint.x, destPoint.y]);

  return (
    <section className="bg-[#0B192C] text-[#FBF8F3] border-y border-[#C49A45]/20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-20 md:py-28 space-y-12">
        {/* Header & Origin Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#FBF8F3]/12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C49A45] font-medium">
              {lang === 'en' ? 'Interactive Route Cartography' : 'ইন্টারেক্টিভ ভ্রমণ মানচিত্র'}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FBF8F3] leading-[1.08]">
              {lang === 'en'
                ? 'Trace Corridors Across Continents & Deltas'
                : 'মহাদেশ ও নদী-বদ্বীপ জুড়ে আপনার ভ্রমণপথ দেখুন'}
            </h2>
          </div>

          <div className="space-y-2">
            <span className="block text-[11px] tracking-[0.16em] uppercase text-[#FBF8F3]/55">
              {lang === 'en' ? 'Select Departure Gateway' : 'যাত্রার শহর নির্বাচন করুন'}
            </span>
            <div
              role="group"
              aria-label="Departure Gateway"
              className="inline-flex flex-wrap items-center gap-1.5 bg-[#11223A] p-1 border border-[#FBF8F3]/15"
            >
              {ORIGIN_HUBS.map((hub) => {
                const active = hub.id === originId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setOriginId(hub.id)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C49A45] text-[#0B192C]'
                        : 'text-[#FBF8F3]/75 hover:text-[#FBF8F3]'
                    }`}
                  >
                    {t(hub.label, lang)} ({hub.code})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cartographic Canvas + Editorial Vignette */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* SVG Map Canvas */}
          <div className="lg:col-span-8 relative bg-[#081322] border border-[#FBF8F3]/12 p-3 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#FBF8F3]/50 pb-3">
              <span className="inline-flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-[#C49A45]" />
                <span>
                  {origin.code} → {t(activeDest.title, lang)}
                </span>
              </span>
              <span className="tabular-nums hidden sm:inline">{activeDest.coordinates}</span>
            </div>

            <div className="relative w-full aspect-[16/9] min-h-[250px]">
              <svg
                viewBox="0 0 1000 440"
                className="w-full h-full"
                role="img"
                aria-label="AURKO Interactive Travel Route Map"
              >
                <defs>
                  <radialGradient id="aurkoGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C49A45" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#081322" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle Graticule Lines */}
                {[88, 176, 264, 352].map((yPos) => (
                  <line
                    key={`lat-${yPos}`}
                    x1="20"
                    y1={yPos}
                    x2="980"
                    y2={yPos}
                    stroke="#FBF8F3"
                    strokeOpacity="0.06"
                    strokeDasharray="3 6"
                  />
                ))}
                {[160, 320, 480, 640, 800].map((xPos) => (
                  <line
                    key={`lon-${xPos}`}
                    x1={xPos}
                    y1="20"
                    x2={xPos}
                    y2="420"
                    stroke="#FBF8F3"
                    strokeOpacity="0.06"
                    strokeDasharray="3 6"
                  />
                ))}

                {/* Stylized Continental Silhouettes (Europe, South Asia, East Asia) */}
                {/* Europe / Mediterranean */}
                <path
                  d="M 155 128 C 175 104, 222 98, 255 112 C 282 124, 305 148, 286 176 C 266 196, 240 194, 226 178 C 204 176, 178 164, 155 128 Z"
                  fill="#122742"
                  stroke="#E7DFD1"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
                {/* Indian Subcontinent & Bengal Delta */}
                <path
                  d="M 520 176 C 555 148, 610 156, 650 186 C 692 204, 712 246, 690 278 C 668 292, 646 286, 628 318 C 608 352, 588 370, 574 344 C 556 306, 534 268, 514 236 C 504 214, 506 190, 520 176 Z"
                  fill="#152E4D"
                  stroke="#C49A45"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                {/* Japanese Archipelago */}
                <path
                  d="M 862 152 C 884 150, 904 166, 902 192 C 896 218, 874 232, 858 222 C 852 202, 856 176, 862 152 Z"
                  fill="#122742"
                  stroke="#E7DFD1"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />

                {/* Soft Ambient Glow Around Active Destination */}
                <circle cx={destPoint.x} cy={destPoint.y} r="58" fill="url(#aurkoGlow)" />

                {/* Inactive faint arcs for context */}
                {DESTINATIONS.map((dest) => {
                  const pt = DEST_COORDS[dest.id];
                  if (!pt || dest.id === activeDest.id) return null;
                  const lift = Math.max(30, Math.min(110, Math.hypot(pt.x - origin.x, pt.y - origin.y) * 0.25));
                  const pathD = `M ${origin.x} ${origin.y} Q ${(origin.x + pt.x) / 2} ${(origin.y + pt.y) / 2 - lift} ${pt.x} ${pt.y}`;
                  return (
                    <path
                      key={`bg-${dest.id}`}
                      d={pathD}
                      fill="none"
                      stroke="#FBF8F3"
                      strokeOpacity="0.12"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />
                  );
                })}

                {/* Active Animated Great-Circle Route Arc */}
                <motion.path
                  key={`${origin.id}-${activeDest.id}`}
                  d={curvePath}
                  fill="none"
                  stroke="#C49A45"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Origin Hub Pin */}
                <g transform={`translate(${origin.x}, ${origin.y})`}>
                  <circle r="6" fill="#FBF8F3" />
                  <circle r="11" fill="none" stroke="#FBF8F3" strokeOpacity="0.35" />
                  <text
                    x="0"
                    y="-15"
                    textAnchor="middle"
                    className="fill-[#FBF8F3] text-[11px] font-medium tracking-widest uppercase"
                  >
                    {origin.code}
                  </text>
                </g>

                {/* Interactive Destination Nodes */}
                {DESTINATIONS.map((dest) => {
                  const pt = DEST_COORDS[dest.id];
                  if (!pt) return null;
                  const isActive = dest.id === activeDest.id;
                  return (
                    <g
                      key={dest.id}
                      transform={`translate(${pt.x}, ${pt.y})`}
                      onClick={() => setActiveDestId(dest.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDestId(dest.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${t(dest.title, lang)}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle r="18" fill="transparent" />
                      {isActive && (
                        <circle
                          r="13"
                          fill="none"
                          stroke={dest.accentColor}
                          strokeWidth="1.5"
                          strokeOpacity="0.85"
                        />
                      )}
                      <circle
                        r={isActive ? 6.5 : 4.5}
                        fill={isActive ? '#C49A45' : '#E7DFD1'}
                        stroke="#081322"
                        strokeWidth="1.5"
                      />
                      <text
                        x={dest.id === 'sylhet-sreemangal' ? 12 : 0}
                        y={dest.id === 'sundarbans-padma' ? 20 : -13}
                        textAnchor={dest.id === 'sylhet-sreemangal' ? 'start' : 'middle'}
                        className={`text-[11px] transition-opacity ${
                          isActive
                            ? 'fill-[#C49A45] font-semibold'
                            : 'fill-[#FBF8F3]/75 hover:fill-[#FBF8F3]'
                        }`}
                      >
                        {t(dest.country, lang) === 'Japan'
                          ? lang === 'en'
                            ? 'Kyoto'
                            : 'কিয়োটো'
                          : t(dest.country, lang) === 'Italy'
                          ? lang === 'en'
                            ? 'Ravello'
                            : 'রাভেলো'
                          : t(dest.title, lang).split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Destination Selector Strip beneath Map */}
            <div className="pt-4 border-t border-[#FBF8F3]/10 flex flex-wrap gap-2">
              {DESTINATIONS.map((dest) => {
                const isActive = dest.id === activeDest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => setActiveDestId(dest.id)}
                    className={`px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#C49A45] text-[#0B192C] font-medium'
                        : 'text-[#FBF8F3]/70 hover:text-[#FBF8F3] border border-[#FBF8F3]/15'
                    }`}
                  >
                    {t(dest.title, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Route Editorial Preview */}
          <div className="lg:col-span-4 bg-[#11223A] border border-[#FBF8F3]/12 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#081322]">
                {activeDest.image && (
                  <motion.img
                    key={activeDest.image}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0.5, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45 }}
                    src={activeDest.image}
                    alt={t(activeDest.title, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#11223A] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.15em] uppercase text-[#FBF8F3]/85">
                  <span>{t(activeDest.regionLabel, lang)}</span>
                  <span className="tabular-nums">{t(activeDest.idealDuration, lang)}</span>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF8F3]">
                  {t(activeDest.title, lang)}
                </h3>
                <p className="text-sm text-[#FBF8F3]/75 leading-relaxed">
                  {t(activeDest.summary, lang)}
                </p>

                <div className="pt-3 border-t border-[#FBF8F3]/12 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#C49A45]">
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? `From ${t(origin.label, lang)} (${origin.code})`
                        : `${t(origin.label, lang)} (${origin.code}) থেকে যাত্রা`}
                    </span>
                  </div>
                  <p className="text-xs text-[#FBF8F3]/70 leading-relaxed">
                    {t(destPoint.transitNote, lang)}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:px-7 pt-0 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectDestination(activeDest)}
                className="flex-1 py-3 px-4 bg-[#C49A45] text-[#0B192C] text-xs font-medium hover:bg-[#D5AE5D] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'en' ? 'Open Dossier' : 'বিস্তারিত দেখুন'}
              </button>
              <button
                type="button"
                onClick={() => onCurateRoute(t(activeDest.title, lang))}
                className="py-3 px-4 border border-[#FBF8F3]/25 text-[#FBF8F3] text-xs font-medium hover:border-[#C49A45] hover:text-[#C49A45] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <span>{lang === 'en' ? 'Enquire' : 'পরামর্শ'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
