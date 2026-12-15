import React, { useState } from 'react';
import { Compass } from 'lucide-react';

export type PlateVariant = 'sundarbans' | 'udaipur' | 'kyoto' | 'ladakh' | 'sylhet' | 'amalfi';

interface SafeMediaProps {
  src?: string;
  alt: string;
  plateVariant: PlateVariant;
  className?: string;
  aspectClass?: string;
  coordinates?: string;
}

const PLATE_PALETTES: Record<
  PlateVariant,
  { bg: string; accent: string; secondary: string; motif: 'waves' | 'arches' | 'hills' }
> = {
  sundarbans: {
    bg: 'from-[#102924] via-[#173B33] to-[#0B192C]',
    accent: '#C49A45',
    secondary: '#2A7A65',
    motif: 'waves',
  },
  udaipur: {
    bg: 'from-[#2A2118] via-[#403224] to-[#0B192C]',
    accent: '#D5AE5D',
    secondary: '#C85A32',
    motif: 'arches',
  },
  kyoto: {
    bg: 'from-[#221A18] via-[#3A2822] to-[#0B192C]',
    accent: '#C85A32',
    secondary: '#C49A45',
    motif: 'hills',
  },
  ladakh: {
    bg: 'from-[#0B192C] via-[#1B3354] to-[#26416B]',
    accent: '#C49A45',
    secondary: '#8CA7CC',
    motif: 'hills',
  },
  sylhet: {
    bg: 'from-[#132E27] via-[#1D4B3F] to-[#0D211D]',
    accent: '#C49A45',
    secondary: '#76A695',
    motif: 'hills',
  },
  amalfi: {
    bg: 'from-[#0E2038] via-[#1E3B63] to-[#122640]',
    accent: '#D6B162',
    secondary: '#C85A32',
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
        className="w-full h-full max-w-[340px] opacity-90"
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
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="108"
          r="34"
          stroke={palette.accent}
          strokeWidth="1.2"
          fill={palette.accent}
          fillOpacity="0.12"
        />
        {palette.motif === 'hills' && (
          <>
            <path
              d="M36 214C96 150 144 172 198 134C250 98 298 156 364 198"
              stroke={palette.secondary}
              strokeWidth="1.5"
              strokeOpacity="0.85"
            />
            <path
              d="M36 232C112 184 176 202 232 168C284 138 320 184 364 218"
              stroke={palette.accent}
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
          </>
        )}
        {palette.motif === 'waves' && (
          <>
            <path
              d="M44 175C96 155 144 195 198 175C252 155 304 195 356 175"
              stroke={palette.secondary}
              strokeWidth="1.5"
            />
            <path
              d="M44 200C96 180 144 220 198 200C252 180 304 220 356 200"
              stroke={palette.accent}
              strokeWidth="1.2"
              strokeOpacity="0.7"
            />
            <path
              d="M44 225C96 205 144 245 198 225C252 205 304 245 356 225"
              stroke="#FBF8F3"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          </>
        )}
        {palette.motif === 'arches' && (
          <>
            <path
              d="M90 232V154C90 124 114 100 144 100C174 100 198 124 198 154V232"
              stroke={palette.accent}
              strokeWidth="1.3"
              strokeOpacity="0.75"
            />
            <path
              d="M202 232V154C202 124 226 100 256 100C286 100 310 124 310 154V232"
              stroke={palette.secondary}
              strokeWidth="1.3"
              strokeOpacity="0.75"
            />
            <line x1="60" y1="232" x2="340" y2="232" stroke="#FBF8F3" strokeOpacity="0.35" />
          </>
        )}
      </svg>
      {(title || coordinates) && (
        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#FBF8F3]/75">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#C49A45]" />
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
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#10243E] ${aspectClass} ${className}`}>
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <EditorialPlate variant={plateVariant} title={alt} coordinates={coordinates} />
      )}
    </div>
  );
};
