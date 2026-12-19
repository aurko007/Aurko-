import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Reliable reveal hook combining IntersectionObserver, passive scroll geometry checks,
 * and a reduced-motion bypass so elements never remain stuck faded on fast scroll.
 */
export function useSafeReveal(
  ref: React.RefObject<HTMLElement | null>,
  threshold = 0.01
): boolean {
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: threshold });
  const [revealed, setRevealed] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced || isInView) {
      setRevealed(true);
      return;
    }

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight || 900;
      if (rect.top <= viewportH * 1.12) {
        setRevealed(true);
      }
    };

    checkPosition();
    const raf = window.requestAnimationFrame(checkPosition);
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition, { passive: true });
    const fallbackTimer = window.setTimeout(checkPosition, 450);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('scroll', checkPosition);
      window.removeEventListener('resize', checkPosition);
    };
  }, [ref, isInView, prefersReduced]);

  return Boolean(prefersReduced) || revealed;
}

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 16,
  duration = 0.62,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const revealed = useSafeReveal(ref, 0.01);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.45, y: yOffset }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface LineRevealTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delay?: number;
  stagger?: number;
  onScroll?: boolean;
}

/**
 * Word/phrase-masked rising reveal safe across English & Bengali Unicode scripts.
 * Splits cleanly on whitespace so Bengali conjuncts and vowel matras remain unbroken,
 * and drives each word directly via revealed state without fragile variant propagation.
 */
export const LineRevealText: React.FC<LineRevealTextProps> = ({
  text,
  className = '',
  as: Tag = 'h1',
  delay = 0.06,
  stagger = 0.045,
  onScroll = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const scrollRevealed = useSafeReveal(ref, 0.01);
  const isVisible = onScroll ? scrollRevealed : true;
  const words = text.split(' ');

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={className} aria-label={text}>
      <span className="inline">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom py-[0.24em] -my-[0.24em]"
          >
            <motion.span
              initial={onScroll ? false : { y: '100%', opacity: 0.55 }}
              animate={
                isVisible
                  ? { y: '0%', opacity: 1 }
                  : { y: '75%', opacity: 0.55 }
              }
              transition={{
                duration: 0.64,
                delay: delay + Math.min(index * stagger, 0.42),
                ease: EDITORIAL_EASE,
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    </Tag>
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

/**
 * Scroll-driven parallax image frame with absolute inset fill positioning so percentage
 * heights never collapse inside CSS aspect-ratio wrappers.
 */
export const ParallaxPhoto: React.FC<ParallaxPhotoProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 24,
  priority = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-speed, speed]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden bg-[#111111] ${className}`}>
      <motion.img
        style={{ y, scale: prefersReduced ? 1 : 1.08 }}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'eager'}
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Scroll-driven vertical parallax wrapper for overlapping detail plates and editorial motifs.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  className = '',
  offset = 16,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform h-full">
        {children}
      </motion.div>
    </div>
  );
};

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Editorial mask reveal with safe visible partial fallback (never 0px clipped or opacity: 0)
 * and passive scroll geometry verification so imagery always settles to full opacity.
 */
export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const revealed = useSafeReveal(ref, 0.01);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const hiddenClip =
    direction === 'left'
      ? 'inset(0% 10% 0% 0%)'
      : direction === 'right'
      ? 'inset(0% 0% 0% 10%)'
      : 'inset(8% 0% 0% 0%)';

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        revealed
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
          : { opacity: 0.78, clipPath: hiddenClip, y: 10 }
      }
      transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContextValue {
  revealed: boolean;
  baseDelay: number;
  stagger: number;
}

const StaggerContext = createContext<StaggerContextValue>({
  revealed: true,
  baseDelay: 0,
  stagger: 0.06,
});

const StaggerIndexContext = createContext<number>(0);

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className = '',
  delay = 0,
  stagger = 0.06,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const revealed = useSafeReveal(ref, 0.01);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <StaggerContext.Provider value={{ revealed, baseDelay: delay, stagger }}>
      <div ref={ref} className={className}>
        {React.Children.map(children, (child, index) => (
          <StaggerIndexContext.Provider value={index}>{child}</StaggerIndexContext.Provider>
        ))}
      </div>
    </StaggerContext.Provider>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const { revealed, baseDelay, stagger } = useContext(StaggerContext);
  const index = useContext(StaggerIndexContext);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.55, y: 12 }}
      transition={{
        duration: 0.58,
        delay: revealed ? baseDelay + Math.min(index * stagger, 0.36) : 0,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
