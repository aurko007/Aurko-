import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Compass, Navigation } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Destination, Language, RegionKey } from '../types/travel';
import { DESTINATIONS } from '../data/aurkoData';
import { UI_COPY, t } from '../data/translations';
import { AurkoColorRule } from './AurkoMotifs';
import { EDITORIAL_EASE, EditorialReveal, useSafeReveal } from './MotionPrimitives';

interface InteractiveJourneyMapProps {
  lang: Language;
  onSelectDestination: (dest: Destination) => void;
  onCurateRoute: (title: string) => void;
}

type OriginHubId = 'kolkata' | 'dhaka' | 'delhi' | 'london';

const ORIGIN_HUBS: { id: OriginHubId; code: string; x: number; y: number }[] = [
  { id: 'kolkata', code: 'CCU', x: 642, y: 266 },
  { id: 'dhaka', code: 'DAC', x: 662, y: 256 },
  { id: 'delhi', code: 'DEL', x: 575, y: 212 },
  { id: 'london', code: 'LHR', x: 188, y: 120 },
];

const REGION_PIN_COLOR: Record<RegionKey, string> = {
  bangladesh: '#2DB84D',
  india: '#FFB52E',
  international: '#F20D16',
};

const DEST_COORDS: Record<
  string,
  { x: number; y: number; transitNote: { en: string; bn: string } }
> = {
  'sundarbans-padma': {
    x: 668,
    y: 282,
    transitNote: {
      en: 'Common approach: domestic flight to Jashore (JSR) or overland drive to Khulna/Mongla piers.',
      bn: 'সাধারণ পথ: যশোর বিমানবন্দরে ফ্লাইট অথবা সড়কপথে খুলনা/মংলা ঘাটে পৌঁছানো।',
    },
  },
  'sylhet-sreemangal': {
    x: 682,
    y: 244,
    transitNote: {
      en: 'Common approach: train from Dhaka to Sreemangal, or short flight to Sylhet (ZYL) plus road drive.',
      bn: 'সাধারণ পথ: ঢাকা থেকে ট্রেনে শ্রীমঙ্গল, অথবা সিলেট (ZYL) ফ্লাইটের পর সড়কপথ।',
    },
  },
  'udaipur-mewar': {
    x: 552,
    y: 254,
    transitNote: {
      en: 'Common approach: domestic connection into Maharana Pratap Airport (UDR) via Delhi or Mumbai.',
      bn: 'সাধারণ পথ: দিল্লি বা মুম্বাই হয়ে উদয়পুর বিমানবন্দরে (UDR) অভ্যন্তরীণ ফ্লাইট।',
    },
  },
  'gujarat-stepwells': {
    x: 534,
    y: 268,
    transitNote: {
      en: 'Common approach: fly into Ahmedabad (AMD) for Patan/Modhera, or Bhuj (BHJ) for Kutch.',
      bn: 'সাধারণ পথ: পাটন-মোধেরার জন্য আহমেদাবাদ (AMD) এবং কচ্ছের জন্য ভুজ (BHJ) বিমানবন্দর।',
    },
  },
  'ladakh-nubra': {
    x: 582,
    y: 174,
    transitNote: {
      en: 'Common approach: morning Himalayan flight into Leh (IXL) followed by immediate rest at lower altitude.',
      bn: 'সাধারণ পথ: সকালে লেহ (IXL) বিমানবন্দরে অবতরণ করে প্রথম দুই দিন কম উচ্চতায় বিশ্রাম।',
    },
  },
  'kyoto-uji': {
    x: 882,
    y: 198,
    transitNote: {
      en: 'Common approach: fly into Kansai (KIX) and ride the direct Haruka Express into Kyoto Station.',
      bn: 'সাধারণ পথ: কানসাই (KIX) বিমানবন্দর থেকে হারুকা এক্সপ্রেস ট্রেনে সরাসরি কিয়োটো।',
    },
  },
  'ravello-amalfi': {
    x: 266,
    y: 178,
    transitNote: {
      en: 'Common approach: fly into Rome (FCO) or Naples (NAP), then rail and coastal road up to Ravello.',
      bn: 'সাধারণ পথ: রোম (FCO) বা নেপলস (NAP) হয়ে ট্রেন ও পাহাড়ি সড়কে রাভেলো।',
    },
  },
};

const NODE_SHORT_LABELS: Record<string, { en: string; bn: string }> = {
  'sundarbans-padma': { en: 'Sundarbans', bn: 'সুন্দরবন' },
  'sylhet-sreemangal': { en: 'Sylhet', bn: 'সিলেট' },
  'udaipur-mewar': { en: 'Udaipur', bn: 'উদয়পুর' },
  'gujarat-stepwells': { en: 'Gujarat', bn: 'গুজরাট' },
  'ladakh-nubra': { en: 'Ladakh', bn: 'লাদাখ' },
  'kyoto-uji': { en: 'Kyoto', bn: 'কিয়োটো' },
  'ravello-amalfi': { en: 'Ravello', bn: 'রাভেলো' },
};

export const InteractiveJourneyMap: React.FC<InteractiveJourneyMapProps> = ({
  lang,
  onSelectDestination,
  onCurateRoute,
}) => {
  const [originId, setOriginId] = useState<OriginHubId>('kolkata');
  const [activeDestId, setActiveDestId] = useState<string>('sundarbans-padma');
  const prefersReduced = useReducedMotion();
  const mapCanvasRef = useRef<HTMLDivElement>(null);
  const mapVisible = useSafeReveal(mapCanvasRef, 0.01);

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
    <section className="bg-[#F5ECD7] text-[#111111] border-y border-[#111111]/12 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 md:py-22 space-y-8">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#111111]/12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <AurkoColorRule className="h-1 w-12" />
              <p className="text-xs font-semibold text-[#08658E]">
                {t(UI_COPY.map.kicker, lang)}
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#111111] leading-[1.08]">
              {t(UI_COPY.map.title, lang)}
            </h2>
          </div>

          <div className="space-y-2">
            <span className="block text-xs text-[#111111]/72 font-medium">
              {t(UI_COPY.map.gatewayLabel, lang)}
            </span>
            <div
              role="group"
              aria-label={t(UI_COPY.map.gatewayAria, lang)}
              className="inline-flex flex-wrap items-center gap-1 bg-[#FFF8E9] p-1 border border-[#111111]/14"
            >
              {ORIGIN_HUBS.map((hub) => {
                const active = hub.id === originId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setOriginId(hub.id)}
                    className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2 ${
                      active
                        ? 'bg-[#111111] text-[#FFF8E9]'
                        : 'text-[#111111]/78 hover:text-[#111111] hover:bg-[#F5ECD7]'
                    }`}
                  >
                    {t(UI_COPY.map.hubs[hub.id], lang)} ({hub.code})
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative bg-[#106B92] text-[#FFF8E9] border border-[#111111]/15 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 text-xs text-[#FFF8E9]/92 pb-3">
              <span className="inline-flex items-center gap-2 min-w-0 font-semibold">
                <Compass className="w-4 h-4 text-[#FFB52E] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {origin.code} → {t(activeDest.title, lang)}
                </span>
              </span>
              <span className="tabular-nums hidden sm:inline text-[#FFB52E] font-semibold shrink-0">
                {activeDest.coordinates}
              </span>
            </div>

            <div
              ref={mapCanvasRef}
              className="relative w-full aspect-[16/9] min-h-[240px] bg-[#0B5373] border border-[#FFF8E9]/14"
            >
              <svg
                viewBox="0 0 1000 440"
                className="w-full h-full"
                role="img"
                aria-label={t(UI_COPY.map.svgAria, lang)}
              >
                {[88, 176, 264, 352].map((yPos) => (
                  <line
                    key={`lat-${yPos}`}
                    x1="20"
                    y1={yPos}
                    x2="980"
                    y2={yPos}
                    stroke="#FFF8E9"
                    strokeOpacity="0.14"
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
                    stroke="#FFF8E9"
                    strokeOpacity="0.14"
                    strokeDasharray="3 6"
                  />
                ))}

                <motion.g
                  initial={false}
                  animate={mapVisible ? { opacity: 1 } : { opacity: 0.7 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                >
                  <path
                    d="M 155 128 C 175 104, 222 98, 255 112 C 282 124, 305 148, 286 176 C 266 196, 240 194, 226 178 C 204 176, 178 164, 155 128 Z"
                    fill="#2B997C"
                    stroke="#FFF8E9"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 516 176 C 555 146, 610 156, 650 186 C 694 204, 714 246, 692 278 C 668 294, 646 286, 628 318 C 608 352, 588 370, 574 344 C 556 306, 534 268, 514 236 C 502 214, 504 190, 516 176 Z"
                    fill="#2DB84D"
                    fillOpacity="0.9"
                    stroke="#FFF8E9"
                    strokeOpacity="0.82"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 538 178 Q 584 152 638 184"
                    fill="none"
                    stroke="#FFB52E"
                    strokeOpacity="0.82"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 862 152 C 884 150, 904 166, 902 192 C 896 218, 874 232, 858 222 C 852 202, 856 176, 862 152 Z"
                    fill="#2B997C"
                    stroke="#FFF8E9"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                </motion.g>

                {DESTINATIONS.map((dest) => {
                  const pt = DEST_COORDS[dest.id];
                  if (!pt || dest.id === activeDest.id) return null;
                  const lift = Math.max(
                    30,
                    Math.min(110, Math.hypot(pt.x - origin.x, pt.y - origin.y) * 0.25)
                  );
                  const pathD = `M ${origin.x} ${origin.y} Q ${(origin.x + pt.x) / 2} ${
                    (origin.y + pt.y) / 2 - lift
                  } ${pt.x} ${pt.y}`;
                  return (
                    <path
                      key={`bg-${dest.id}`}
                      d={pathD}
                      fill="none"
                      stroke="#FFF8E9"
                      strokeOpacity="0.28"
                      strokeWidth="1.2"
                      strokeDasharray="4 6"
                    />
                  );
                })}

                <motion.path
                  key={`${origin.id}-${activeDest.id}`}
                  d={curvePath}
                  fill="none"
                  stroke="#FFB52E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                />

                <g transform={`translate(${origin.x}, ${origin.y})`}>
                  <circle r="6" fill="#1199D5" stroke="#FFF8E9" strokeWidth="2" />
                  <circle r="12" fill="none" stroke="#FFF8E9" strokeOpacity="0.55" />
                  <text
                    x={origin.id === 'kolkata' ? -14 : 0}
                    y={origin.id === 'kolkata' ? 4 : -17}
                    textAnchor={origin.id === 'kolkata' ? 'end' : 'middle'}
                    className="fill-[#FFF8E9] text-[13px] font-bold tracking-wider"
                  >
                    {origin.code}
                  </text>
                </g>

                {DESTINATIONS.map((dest) => {
                  const pt = DEST_COORDS[dest.id];
                  if (!pt) return null;
                  const isActive = dest.id === activeDest.id;
                  const regionColor = REGION_PIN_COLOR[dest.region];
                  const labelX =
                    dest.id === 'sylhet-sreemangal'
                      ? 16
                      : dest.id === 'gujarat-stepwells'
                      ? -16
                      : 0;
                  const labelY =
                    dest.id === 'sundarbans-padma'
                      ? 24
                      : dest.id === 'gujarat-stepwells'
                      ? 12
                      : -16;
                  const anchor =
                    dest.id === 'sylhet-sreemangal'
                      ? 'start'
                      : dest.id === 'gujarat-stepwells'
                      ? 'end'
                      : 'middle';
                  const shortLabel = NODE_SHORT_LABELS[dest.id]?.[lang] ?? t(dest.title, lang);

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
                      aria-label={`${t(UI_COPY.map.nodeSelectPrefix, lang)} ${t(dest.title, lang)}`}
                      className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFB52E]"
                    >
                      <circle r="18" fill="transparent" />
                      {isActive ? (
                        <>
                          <circle r="13" fill="none" stroke="#FFB52E" strokeWidth="2" />
                          <circle r="8" fill="#F20D16" stroke="#FFF8E9" strokeWidth="2" />
                        </>
                      ) : (
                        <circle r={5.5} fill={regionColor} stroke="#FFF8E9" strokeWidth="1.5" />
                      )}
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={anchor}
                        className={`text-[13px] ${
                          isActive ? 'fill-[#FFB52E] font-bold' : 'fill-[#FFF8E9]/92'
                        }`}
                      >
                        {shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="pt-4 border-t border-[#FFF8E9]/16 space-y-2.5">
              <div className="flex flex-wrap gap-2">
                {DESTINATIONS.map((dest) => {
                  const isActive = dest.id === activeDest.id;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => setActiveDestId(dest.id)}
                      className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FFB52E] focus-visible:outline-offset-2 ${
                        isActive
                          ? 'bg-[#FFB52E] text-[#111111]'
                          : 'bg-[#084560] text-[#FFF8E9]/90 hover:text-white border border-[#FFF8E9]/20'
                      }`}
                    >
                      {NODE_SHORT_LABELS[dest.id]?.[lang] ?? t(dest.title, lang)}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#FFF8E9]/72">{t(UI_COPY.map.mapNote, lang)}</p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#FFF8E9] border border-[#111111]/14 flex flex-col justify-between overflow-hidden">
            <div>
              <AurkoColorRule className="h-1.5 w-full" />
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E6DAC0]">
                <AnimatePresence mode="wait">
                  {activeDest.image && (
                    <motion.img
                      key={activeDest.image}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0.45, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 1 } : { opacity: 0.45 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      src={activeDest.image}
                      alt={t(activeDest.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-[11px] text-[#FFF8E9]">
                  <span className="font-semibold">{t(activeDest.regionLabel, lang)}</span>
                  <span className="tabular-nums text-[#FFB52E] font-semibold">
                    {t(activeDest.idealDuration, lang)}
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${origin.id}-${activeDest.id}`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="p-6 space-y-4"
                >
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
                    {t(activeDest.title, lang)}
                  </h3>
                  <p className="text-sm text-[#111111]/82 leading-relaxed">
                    {t(activeDest.summary, lang)}
                  </p>

                  <div className="pt-3 border-t border-[#111111]/12 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#08658E] font-semibold">
                      <Navigation className="w-3.5 h-3.5 text-[#1199D5]" aria-hidden="true" />
                      <span>
                        {lang === 'en'
                          ? `From ${t(UI_COPY.map.hubs[origin.id], lang)} (${origin.code})`
                          : `${t(UI_COPY.map.hubs[origin.id], lang)} (${origin.code}) ${t(UI_COPY.map.fromPrefix, lang)}`}
                      </span>
                    </div>
                    <p className="text-xs text-[#111111]/78 leading-relaxed">
                      {t(destPoint.transitNote, lang)}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="p-6 pt-0 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectDestination(activeDest)}
                className="flex-1 py-3 px-4 bg-[#111111] text-[#FFF8E9] text-xs font-semibold hover:bg-[#F20D16] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
              >
                {t(UI_COPY.map.openNotes, lang)}
              </button>
              <button
                type="button"
                onClick={() => onCurateRoute(t(activeDest.title, lang))}
                className="py-3 px-4 border border-[#111111]/25 text-[#111111] text-xs font-semibold hover:bg-[#F5ECD7] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#F20D16] focus-visible:outline-offset-2"
              >
                <span>{t(UI_COPY.map.enquireBtn, lang)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
