import React from 'react';

interface AurkoMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const AurkoMark: React.FC<AurkoMarkProps> = ({
  className = 'w-6 h-6',
  variant = 'dark',
}) => {
  const horizonStroke = variant === 'light' ? '#FBF8F3' : '#0B192C';
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle colorful sunrise rays inspired by AURKO heritage */}
      <path d="M18 4V8" stroke="#C49A45" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.1 8.6L10.9 11.4" stroke="#C85A32" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M27.9 8.6L25.1 11.4" stroke="#1D5B4C" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.5 17.5H8" stroke="#284673" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M28 17.5H31.5" stroke="#C49A45" strokeWidth="1.6" strokeLinecap="round" />
      {/* Rising sun half-disc */}
      <path
        d="M10.5 22.5C10.5 18.3579 13.8579 15 18 15C22.1421 15 25.5 18.3579 25.5 22.5"
        stroke="#C49A45"
        strokeWidth="1.8"
        fill="#C49A45"
        fillOpacity="0.18"
      />
      {/* Horizon & calm river reflection lines */}
      <path d="M5 22.5H31" stroke={horizonStroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 26.5H26" stroke="#C49A45" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.75" />
      <path d="M14 30H22" stroke={horizonStroke} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.45" />
    </svg>
  );
};
