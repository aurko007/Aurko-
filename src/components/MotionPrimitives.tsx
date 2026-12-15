import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  priority?: boolean;
}

export const ParallaxPhoto: React.FC<ParallaxPhotoProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 40,
  priority = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-speed, speed]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#0B192C] ${className}`}>
      <motion.img
        style={{ y, scale: prefersReduced ? 1 : 1.08 }}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
