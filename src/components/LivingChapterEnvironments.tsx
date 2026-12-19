import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Animated Bangladesh Riverlands Living Scenery Banner
 * Features gliding wooden country boat, sunlit river ripples, flying egrets, and swaying riverbanks.
 */
export const BangladeshRiverScene: React.FC<{ className?: string }> = ({
  className = 'w-full h-24 sm:h-32',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const boatGlideX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-40, 80]);
  const egretFlightX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [20, -60]);

  return (
    <div ref={ref} className="overflow-hidden border border-[#0B4F6C]/15 bg-[#DDF4FD]" aria-hidden="true">
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="xMidYMax slice"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bnRiverSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93E2FA" />
            <stop offset="65%" stopColor="#FFF0C2" />
            <stop offset="100%" stopColor="#FFD28A" />
          </linearGradient>
          <linearGradient id="bnRiverWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#26C6DA" />
            <stop offset="100%" stopColor="#0E7490" />
          </linearGradient>
        </defs>

        <rect width="1200" height="160" fill="url(#bnRiverSky)" />
        {/* Warm Morning Sun */}
        <circle cx="980" cy="78" r="36" fill="#FFB52E" opacity="0.92" />
        <circle cx="980" cy="78" r="56" fill="#FFB52E" opacity="0.22" />

        {/* Distant Green Delta Horizon */}
        <path
          d="M0 98 C160 80, 340 86, 540 94 C760 84, 960 76, 1200 92 L1200 105 L0 105 Z"
          fill="#2DB84D"
          opacity="0.72"
        />

        {/* River Water */}
        <rect x="0" y="96" width="1200" height="64" fill="url(#bnRiverWater)" />
        <g className={prefersReduced ? '' : 'aurko-water-shimmer'}>
          <rect x="900" y="108" width="160" height="3" rx="1.5" fill="#FFE680" opacity="0.75" />
          <rect x="920" y="122" width="120" height="2.5" rx="1.5" fill="#FFB52E" opacity="0.55" />
          <rect x="260" y="118" width="140" height="2.5" rx="1.5" fill="#A5F3FC" opacity="0.48" />
        </g>

        {/* Flying River Egrets */}
        <motion.g style={{ x: egretFlightX }} stroke="#0E3A4C" fill="none" strokeLinecap="round">
          <g transform="translate(760, 42)" className={prefersReduced ? '' : 'aurko-wing-beat'} style={{ transformOrigin: '9px 3px' }}>
            <path d="M0 5 Q4.5 -2 9 3.5 Q13.5 -2 18 5" strokeWidth="1.8" />
          </g>
          <g transform="translate(792, 54)" className={prefersReduced ? '' : 'aurko-wing-beat'} style={{ transformOrigin: '7px 2px', animationDelay: '0.3s' }}>
            <path d="M0 4 Q3.5 -1 7 3 Q10.5 -1 14 4" strokeWidth="1.5" />
          </g>
        </motion.g>

        {/* Wooden Sailboat Gliding on Scroll */}
        <motion.g style={{ x: boatGlideX }}>
          <g transform="translate(460, 88)" className={prefersReduced ? '' : 'aurko-boat-bob'} style={{ transformOrigin: '42px 24px' }}>
            <ellipse cx="42" cy="30" rx="52" ry="3.2" fill="#A5F3FC" opacity="0.45" />
            <path d="M4 20 C16 30, 68 30, 82 18 C64 23, 22 23, 4 20 Z" fill="#5B2C12" />
            <path d="M36 20 L38 -18 L66 15 Z" fill="#FFFDF7" stroke="#F20D16" strokeWidth="1.4" />
            <path d="M38 -18 L24 14 L36 18 Z" fill="#FFB52E" opacity="0.92" />
          </g>
        </motion.g>

        {/* Swaying Riverbank Reeds */}
        <g className={prefersReduced ? '' : 'aurko-reed-sway'} style={{ transformOrigin: '58px 158px' }}>
          <path d="M58 158 Q50 112 36 88" stroke="#15803D" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M58 158 Q68 106 82 82" stroke="#22C55E" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </g>
        <g className={prefersReduced ? '' : 'aurko-reed-sway-alt'} style={{ transformOrigin: '1138px 158px' }}>
          <path d="M1138 158 Q1128 110 1114 86" stroke="#15803D" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M1138 158 Q1148 114 1164 90" stroke="#2DB84D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Full-width Sunset Closing Landscape with Layered Mountains, Sun, Water & Birds
 */
export const SunsetClosingLandscape: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  const sunSetY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-36, 18]);
  const ridgeFarY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [20, 0]);
  const birdsX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-30, 55]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#FFE6B8] via-[#FFAB76] to-[#0B4F6C] text-[#FFFDF7]"
    >
      {/* Sunset Landscape Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMax slice"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="v3SunsetSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#56CCF2" stopOpacity="0.45" />
              <stop offset="32%" stopColor="#FFE19C" />
              <stop offset="62%" stopColor="#FF9A68" />
              <stop offset="82%" stopColor="#FF5E6C" />
              <stop offset="100%" stopColor="#0E6B8A" />
            </linearGradient>
            <radialGradient id="v3SunsetGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7CC" stopOpacity="1" />
              <stop offset="35%" stopColor="#FFB52E" stopOpacity="0.92" />
              <stop offset="72%" stopColor="#F20D16" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F20D16" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="v3SunsetSea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0E6E91" />
              <stop offset="100%" stopColor="#083A52" />
            </linearGradient>
          </defs>

          <rect width="1440" height="760" fill="url(#v3SunsetSky)" />

          {/* Glowing Setting Sun */}
          <motion.g style={{ y: sunSetY }}>
            <circle cx="1110" cy="390" r="220" fill="url(#v3SunsetGlow)" />
            <circle cx="1110" cy="390" r="78" fill="#FFB52E" />
            <circle cx="1110" cy="390" r="54" fill="#FFF3B0" />
          </motion.g>

          {/* Soft Evening Clouds */}
          <g className={prefersReduced ? '' : 'aurko-cloud-slow'} opacity="0.5">
            <path
              d="M210 170 C240 144, 304 142, 336 164 C368 142, 434 148, 452 174 L190 174 Z"
              fill="#FFF8E9"
            />
            <path
              d="M840 142 C870 116, 932 116, 962 140 C990 120, 1052 126, 1068 150 L820 150 Z"
              fill="#FFE4BA"
            />
          </g>

          {/* Evening Birds Returning Across Sunset */}
          <motion.g style={{ x: birdsX }} stroke="#231F32" fill="none" strokeLinecap="round" opacity="0.72">
            <g transform="translate(860, 212)" className={prefersReduced ? '' : 'aurko-wing-beat'} style={{ transformOrigin: '10px 3px' }}>
              <path d="M0 5 Q5 -2 10 3.5 Q15 -2 20 5" strokeWidth="2" />
            </g>
            <g transform="translate(894, 228)" className={prefersReduced ? '' : 'aurko-wing-beat'} style={{ transformOrigin: '8px 2px', animationDelay: '0.24s' }}>
              <path d="M0 4.5 Q4 -1.5 8 3 Q12 -1.5 16 4.5" strokeWidth="1.7" />
            </g>
            <g transform="translate(924, 206)" className={prefersReduced ? '' : 'aurko-wing-beat'} style={{ transformOrigin: '7px 2px', animationDelay: '0.42s' }}>
              <path d="M0 4 Q3.5 -1 7 2.5 Q10.5 -1 14 4" strokeWidth="1.6" />
            </g>
          </motion.g>

          {/* Layered Sunset Mountain Silhouettes */}
          <motion.path
            style={{ y: ridgeFarY }}
            d="M-30 560 L180 420 L390 495 L610 380 L835 480 L1060 398 L1275 462 L1470 392 L1470 630 L-30 630 Z"
            fill="#1D6A73"
            opacity="0.78"
          />
          <path
            d="M-30 595 L220 485 L445 548 L695 452 L935 535 L1175 466 L1470 520 L1470 650 L-30 650 Z"
            fill="#11555E"
          />

          {/* Evening River & Warm Sunset Reflections */}
          <rect x="0" y="610" width="1440" height="150" fill="url(#v3SunsetSea)" />
          <g className={prefersReduced ? '' : 'aurko-water-shimmer'}>
            <rect x="990" y="632" width="230" height="3.5" rx="2" fill="#FFB52E" opacity="0.65" />
            <rect x="1030" y="654" width="150" height="3" rx="2" fill="#FF7B3B" opacity="0.5" />
            <rect x="1055" y="678" width="110" height="2.5" rx="2" fill="#FFE680" opacity="0.4" />
          </g>
        </svg>

        {/* Measured Contrast Scrim for Crisp Text Readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0A3A52]/76 via-[#0A3A52]/82 to-[#082E42]/92"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10">{children}</div>
    </section>
  );
};
