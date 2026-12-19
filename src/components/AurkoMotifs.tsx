import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { EDITORIAL_EASE, useSafeReveal } from './MotionPrimitives';

interface MotifProps {
  className?: string;
  tone?: 'light' | 'dark';
  animated?: boolean;
}

/**
 * Abstract geometric spiral sun with radiating golden rays inspired by the AURKO crest.
 * Strictly decorative — never a replacement for the official logo.
 */
export const SpiralSunMotif: React.FC<MotifProps> = ({
  className = 'w-28 h-28',
  tone = 'light',
  animated = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const revealed = useSafeReveal(ref, 0.01);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scrollRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced || !animated ? [0, 0] : [-10, 26]
  );

  const spiralInner = tone === 'dark' ? '#FFF8E9' : '#FFF8E9';

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <motion.svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full will-change-transform"
        style={{ rotate: scrollRotate }}
      >
        {/* Radiating golden sun rays */}
        <motion.g
          initial={false}
          animate={revealed || !animated ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.94 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: '90px 92px' }}
        >
          <path d="M90 8L93 34L87 34Z" fill="#FFB52E" />
          <path d="M51 19L65 42L59 45Z" fill="#FFB52E" />
          <path d="M129 19L121 45L115 42Z" fill="#FFB52E" />
          <path d="M21 47L45 61L41 66Z" fill="#FFB52E" />
          <path d="M159 47L139 66L135 61Z" fill="#FFB52E" />
          <path d="M9 87L35 84L35 90Z" fill="#FFB52E" />
          <path d="M171 87L145 90L145 84Z" fill="#FFB52E" />
          <path d="M23 128L46 113L50 118Z" fill="#FFB52E" />
          <path d="M157 128L130 118L134 113Z" fill="#FFB52E" />
        </motion.g>

        {/* Outer solar arc */}
        <circle
          cx="90"
          cy="92"
          r="46"
          stroke="#FFB52E"
          strokeWidth="3.5"
          strokeDasharray="195 36"
          strokeLinecap="round"
        />
        {/* Red solar core */}
        <circle cx="90" cy="92" r="36" fill="#F20D16" />
        {/* Bold spiral path drawn progressively */}
        <motion.path
          d="M90 92 C90 85 98 85 98 92 C98 102 82 102 82 91 C82 76 107 76 107 93 C107 112 73 113 73 91 C73 68 112 65 117 89"
          stroke={spiralInner}
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
          initial={false}
          animate={{ pathLength: revealed || !animated ? 1 : 0.2 }}
          transition={{ duration: 1.05, delay: 0.1, ease: EDITORIAL_EASE }}
        />
      </motion.svg>
    </div>
  );
};

/**
 * Geometric chapter separator inspired by the AURKO sun, mountain peaks, and river corridor line.
 * Animates progressively on first scroll appearance.
 */
export const AurkoHorizonDivider: React.FC<{
  className?: string;
  tone?: 'light' | 'dark';
}> = ({ className = '', tone = 'light' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const revealed = useSafeReveal(ref, 0.01);
  const lineColor = tone === 'dark' ? 'rgba(255, 253, 247, 0.2)' : 'rgba(11, 79, 108, 0.18)';

  return (
    <div ref={ref} className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <motion.div
        initial={false}
        animate={{ scaleX: revealed ? 1 : 0.15 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        style={{ backgroundColor: lineColor, transformOrigin: 'right center' }}
        className="flex-1 h-px"
      />
      <motion.svg
        viewBox="0 0 120 26"
        className="w-28 h-6 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={false}
        animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0.5, scale: 0.92 }}
        transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
      >
        {/* Journey blue river line */}
        <rect x="0" y="19" width="44" height="3" fill="#1199D5" />
        {/* Landscape green mountain triangle */}
        <polygon points="44,22 60,5 76,22" fill="#2DB84D" />
        <polygon points="56,14 64,9 64,19" fill="#FFB52E" />
        {/* AURKO red sun disc */}
        <circle cx="88" cy="13" r="6" fill="#F20D16" />
        {/* Sun ray ticks */}
        <line x1="88" y1="2" x2="88" y2="5" stroke="#FFB52E" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="97" y1="6" x2="95" y2="8" stroke="#FFB52E" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="79" y1="6" x2="81" y2="8" stroke="#FFB52E" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="98" y="19" width="22" height="3" fill={tone === 'dark' ? '#8BE0F7' : '#0B4F6C'} fillOpacity={0.85} />
      </motion.svg>
      <motion.div
        initial={false}
        animate={{ scaleX: revealed ? 1 : 0.15 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        style={{ backgroundColor: lineColor, transformOrigin: 'left center' }}
        className="flex-1 h-px"
      />
    </div>
  );
};

/**
 * Architectural geometric mountain & sun horizon composition with subtle scroll-linked layer parallax.
 */
export const MountainHorizonComposition: React.FC<{ className?: string }> = ({
  className = 'w-full h-24',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });
  const sunY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [18, 0]);
  const ridgeShift = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-14, 0]);

  return (
    <div ref={ref} className="overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="xMaxYMax slice"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Horizon blue waterway bars */}
        <rect x="0" y="96" width="520" height="8" fill="#1199D5" fillOpacity="0.9" />
        <rect x="0" y="108" width="1440" height="4" fill="#1199D5" fillOpacity="0.45" />
        <rect x="520" y="96" width="920" height="8" fill="#1D6FA8" fillOpacity="0.45" />

        {/* Geometric sun disc + radiating rays rising softly into horizon */}
        <motion.g style={{ y: sunY }}>
          <circle cx="1090" cy="68" r="34" fill="#F20D16" />
          <path
            d="M1090 68 C1090 63 1096 63 1096 68 C1096 76 1083 76 1083 67 C1083 56 1102 56 1102 69 C1102 83 1076 84 1076 67"
            stroke="#FFF8E9"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M1090 12L1093 27L1087 27Z" fill="#FFB52E" />
          <path d="M1050 24L1062 36L1057 40Z" fill="#FFB52E" />
          <path d="M1130 24L1123 40L1118 36Z" fill="#FFB52E" />
          <path d="M1032 52L1048 56L1046 62Z" fill="#FFB52E" />
          <path d="M1148 52L1134 62L1132 56Z" fill="#FFB52E" />
        </motion.g>

        {/* Layered geometric mountain silhouettes */}
        <motion.g style={{ x: ridgeShift }}>
          <polygon points="420,96 640,26 830,96" fill="#2DB84D" fillOpacity="0.24" />
          <polygon points="560,96 740,34 940,96" fill="#2DB84D" />
          <polygon points="740,34 830,96 940,96" fill="#22913B" />
          <polygon points="740,46 772,72 740,80" fill="#FFB52E" />
        </motion.g>
        <polygon points="880,96 1010,48 1130,96" fill="#187831" />
        <polygon points="1110,96 1240,40 1380,96" fill="#2DB84D" fillOpacity="0.85" />
      </svg>
    </div>
  );
};

/**
 * Minimal 4-color AURKO geometric accent rule.
 */
export const AurkoColorRule: React.FC<{ className?: string }> = ({ className = 'h-1 w-32' }) => (
  <div className={`grid grid-cols-4 overflow-hidden ${className}`} aria-hidden="true">
    <span className="bg-[#F20D16]" />
    <span className="bg-[#FFB52E]" />
    <span className="bg-[#2DB84D]" />
    <span className="bg-[#1199D5]" />
  </div>
);
