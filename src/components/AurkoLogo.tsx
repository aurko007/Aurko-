import React from 'react';

export const AURKO_LOGO_SRC = '/assets/aistudio/AURKO-logo_Web_1cd4edc3.png';

export type AurkoLogoSize = 'navbar' | 'footer' | 'sm';

interface AurkoLogoProps {
  size?: AurkoLogoSize;
  className?: string;
}

const SIZE_CLASSES: Record<AurkoLogoSize, string> = {
  navbar: 'h-10 sm:h-11 md:h-12 w-auto',
  footer: 'h-20 sm:h-24 w-auto',
  sm: 'h-8 sm:h-9 w-auto',
};

export const AurkoLogo: React.FC<AurkoLogoProps> = ({
  size = 'navbar',
  className = '',
}) => {
  return (
    <img
      src={AURKO_LOGO_SRC}
      alt="AURKO official logo"
      width={1061}
      height={889}
      decoding="async"
      className={`block object-contain object-center select-none shrink-0 ${SIZE_CLASSES[size]} ${className}`.trim()}
    />
  );
};
