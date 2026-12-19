import React, { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';

export type PlateVariant = 'sundarbans' | 'udaipur' | 'kyoto' | 'ladakh' | 'sylhet' | 'amalfi';

interface SafeMediaProps {
  src?: string;
  alt: string;
  plateVariant: PlateVariant;
  className?: string;
  aspectClass?: string;
  coordinates?: string;
  priority?: boolean;
  sizes?: string;
}

const RESPONSIVE_FULL_WIDTHS: Record<string, number> = {
  '/src/assets/images/corridor_twilight_wing_1797351106188.webp': 1376,
  '/src/assets/images/dest_gujarat_heritage_1797428243347.webp': 1200,
  '/src/assets/images/dest_kyoto_sanctuary_1797350425575.webp': 1200,
  '/src/assets/images/dest_rajasthan_palace_1797350424752.webp': 1200,
  '/src/assets/images/dest_ravello_amalfi_1797351105520.webp': 1200,
  '/src/assets/images/dest_sundarbans_bengal_1797350424511.webp': 1200,
  '/src/assets/images/dest_sylhet_tea_mist_1797351103950.webp': 1200,
  '/src/assets/images/editorial_artisan_craft_1797351105310.webp': 896,
  '/src/assets/images/explore_asia_kyoto_spring_1797428245258.webp': 1200,
  '/src/assets/images/hosted_mountain_sunrise_camp_1797428241031.webp': 1376,
  '/src/assets/images/journal_editorial_desk_1797350427410.webp': 896,
  '/src/assets/images/trip_himalayan_expedition_1797350425096.webp': 1376,
};

function getResponsiveSrcSet(src?: string): string | undefined {
  if (!src) return undefined;
  const fullW = RESPONSIVE_FULL_WIDTHS[src];
  if (!fullW) return undefined;
  const w640 = src.replace(/\.webp$/, '-640w.webp');
  return `${w640} 640w, ${src} ${fullW}w`;
}

const PLATE_PALETTES: Record<
  PlateVariant,
  { bg: string; accent: string; secondary: string; motif: 'waves' | 'arches' | 'hills' }
> = {
  sundarbans: {
    bg: 'from-[#111111] via-[#0F2E1A] to-[#0D2B3E]',
    accent: '#2DB84D',
    secondary: '#1199D5',
    motif: 'waves',
  },
  udaipur: {
    bg: 'from-[#1A130D] via-[#2B1910] to-[#111111]',
    accent: '#FFB52E',
    secondary: '#F20D16',
    motif: 'arches',
  },
  kyoto: {
    bg: 'from-[#1B0E0E] via-[#2A1414] to-[#111111]',
    accent: '#F20D16',
    secondary: '#FFB52E',
    motif: 'hills',
  },
  ladakh: {
    bg: 'from-[#111111] via-[#0D263B] to-[#143752]',
    accent: '#1199D5',
    secondary: '#FFB52E',
    motif: 'hills',
  },
  sylhet: {
    bg: 'from-[#0E1E14] via-[#153620] to-[#111111]',
    accent: '#2DB84D',
    secondary: '#FFB52E',
    motif: 'hills',
  },
  amalfi: {
    bg: 'from-[#0D1E2E] via-[#103857] to-[#111111]',
    accent: '#1199D5',
    secondary: '#FFB52E',
    motif: 'arches',
  },
};

export const EditorialPlate: React.FC<{
  variant: PlateVariant;
  title?: string;
  coordinates?: string;
}> = ({ variant, title, coordinates }) => {
  const palette = PLATE_PALETTES[variant];

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${palette.bg} flex flex-col items-center justify-center p-6 overflow-hidden select-none`}
    >
      <svg
        viewBox="0 0 400 280"
        className="w-full h-full max-w-[340px] opacity-95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="16"
          width="368"
          height="248"
          stroke={palette.accent}
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        {/* Spiral Sun Crest */}
        <circle cx="200" cy="102" r="30" fill="#F20D16" fillOpacity="0.9" />
        <path
          d="M200 102 C200 97 206 97 206 102 C206 110 193 110 193 101 C193 90 212 90 212 103 C212 117 186 118 186 101"
          stroke="#FFF8E9"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line x1="200" y1="54" x2="200" y2="66" stroke="#FFB52E" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="162" y1="68" x2="171" y2="77" stroke="#FFB52E" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="238" y1="68" x2="229" y2="77" stroke="#FFB52E" strokeWidth="2.2" strokeLinecap="round" />

        {palette.motif === 'hills' && (
          <>
            <polygon
              points="46,232 146,144 246,232"
              fill={palette.accent}
              fillOpacity="0.22"
              stroke={palette.accent}
              strokeWidth="1.5"
            />
            <polygon
              points="156,232 260,136 356,232"
              fill={palette.secondary}
              fillOpacity="0.18"
              stroke={palette.secondary}
              strokeWidth="1.5"
            />
          </>
        )}
        {palette.motif === 'waves' && (
          <>
            <path
              d="M44 175C96 155 144 195 198 175C252 155 304 195 356 175"
              stroke={palette.secondary}
              strokeWidth="2.2"
            />
            <path
              d="M44 202C96 182 144 222 198 202C252 182 304 222 356 202"
              stroke={palette.accent}
              strokeWidth="1.8"
            />
            <path
              d="M44 228C96 208 144 248 198 228C252 208 304 248 356 228"
              stroke="#FFF8E9"
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
          </>
        )}
        {palette.motif === 'arches' && (
          <>
            <path
              d="M90 232V156C90 126 114 102 144 102C174 102 198 126 198 156V232"
              stroke={palette.accent}
              strokeWidth="1.8"
            />
            <path
              d="M202 232V156C202 126 226 102 256 102C286 102 310 126 310 156V232"
              stroke={palette.secondary}
              strokeWidth="1.8"
            />
            <line x1="60" y1="232" x2="340" y2="232" stroke="#1199D5" strokeWidth="2.2" />
          </>
        )}
      </svg>
      {(title || coordinates) && (
        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#FFF8E9]/85">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#FFB52E]" />
            <span>{coordinates ?? 'AURKO ATLAS'}</span>
          </span>
          {title && <span className="truncate max-w-[55%] text-right">{title}</span>}
        </div>
      )}
    </div>
  );
};

export const SafeMedia: React.FC<SafeMediaProps> = ({
  src,
  alt,
  plateVariant,
  className = '',
  aspectClass = 'aspect-[4/3]',
  coordinates,
  priority = false,
  sizes = '(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 33vw',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const srcSet = getResponsiveSrcSet(src);

  return (
    <div className={`relative w-full overflow-hidden bg-[#111111] ${aspectClass} ${className}`}>
      {src && !hasError ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setHasError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <EditorialPlate variant={plateVariant} title={alt} coordinates={coordinates} />
      )}
    </div>
  );
};
