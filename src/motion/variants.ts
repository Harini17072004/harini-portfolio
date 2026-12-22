/**
 * Framer Motion Variants
 * Reusable animation variants using design tokens
 * All variants respect prefers-reduced-motion via the Reveal component
 */

import type { Variant } from 'framer-motion';
import { motion } from '../design-tokens/motion';

// Helper to create transition with design token values
const createTransition = (
  durationKey: keyof typeof motion.duration = 'base',
  easingKey: keyof typeof motion.easing = 'easeOut',
  delay = 0
) => ({
  duration: motion.duration[durationKey] / 1000, // Convert to seconds
  ease: motion.easing[easingKey],
  delay,
});

// Base variants using design tokens
export const fadeIn: Variant = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: createTransition('base'),
};

export const fadeOut: Variant = {
  initial: { opacity: 1 },
  animate: { opacity: 0 },
  exit: { opacity: 1 },
  transition: createTransition('base'),
};

export const slideUp: Variant = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -18 },
  transition: createTransition('base'),
};

export const slideDown: Variant = {
  initial: { opacity: 0, y: -18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 18 },
  transition: createTransition('base'),
};

export const slideLeft: Variant = {
  initial: { opacity: 0, x: 18 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -18 },
  transition: createTransition('base'),
};

export const slideRight: Variant = {
  initial: { opacity: 0, x: -18 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 18 },
  transition: createTransition('base'),
};

export const scaleIn: Variant = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
  transition: createTransition('base'),
};

export const scaleOut: Variant = {
  initial: { opacity: 1, scale: 1 },
  animate: { opacity: 0, scale: 0.96 },
  exit: { opacity: 1, scale: 1 },
  transition: createTransition('base'),
};

// Combined variants
export const fadeSlideUp: Variant = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: createTransition('base'),
};

export const fadeScaleIn: Variant = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: createTransition('basePlus', 'easeOutExpo'),
};

// Page transition variants
export const pageEnter: Variant = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: createTransition('pageEnter', 'easeOut'),
};

export const pageExit: Variant = {
  initial: { opacity: 1, y: 0 },
  animate: { opacity: 0, y: -8 },
  exit: { opacity: 1, y: 0 },
  transition: createTransition('pageExit', 'easeIn'),
};

// Shared layout transition (for layoutId animations)
export const sharedLayout: Variant = {
  transition: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    duration: motion.duration.base / 1000,
  },
};

// Hover/focus variants for interactive elements
export const hoverLift: Variant = {
  whileHover: {
    y: -2,
    transition: createTransition('fast', 'easeOutExpo'),
  },
  whileTap: {
    y: 0,
    scale: 0.98,
    transition: createTransition('fastest', 'easeOut'),
  },
};

export const hoverLiftCard: Variant = {
  whileHover: {
    y: -4,
    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    transition: createTransition('normal', 'easeOutExpo'),
  },
  whileTap: {
    y: -2,
    scale: 0.99,
    transition: createTransition('fastest', 'easeOut'),
  },
};

export const hoverScale: Variant = {
  whileHover: {
    scale: 1.02,
    transition: createTransition('fast', 'easeOutExpo'),
  },
  whileTap: {
    scale: 0.98,
    transition: createTransition('fastest', 'easeOut'),
  },
};

export const focusRing: Variant = {
  focus: {
    boxShadow: '0 0 0 2px #2563eb, 0 0 0 4px rgba(37, 99, 235, 0.15)',
    transition: createTransition('fastest', 'easeOut'),
  },
};

// Stagger container variants
export const staggerContainer: Variant = {
  animate: {
    transition: {
      staggerChildren: motion.stagger.default,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast: Variant = {
  animate: {
    transition: {
      staggerChildren: motion.stagger.fast,
      delayChildren: 0.05,
    },
  },
};

export const staggerSlow: Variant = {
  animate: {
    transition: {
      staggerChildren: motion.stagger.slow,
      delayChildren: 0.1,
    },
  },
};

// Stagger child variants (for use with staggerContainer)
export const staggerChild: Variant = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: createTransition('base'),
};

export const staggerChildFast: Variant = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: createTransition('fastPlus'),
};

export const staggerChildScale: Variant = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: createTransition('basePlus', 'easeOutExpo'),
};

// Reveal-specific variants (for the Reveal component)
export const revealVariants = {
  // Default reveal (fade + slide up)
  default: {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
  // Subtle reveal (less distance)
  subtle: {
    initial: { opacity: 0, y: 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: motion.viewport,
    transition: createTransition('fastPlus'),
  },
  // Strong reveal (more distance)
  strong: {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: motion.viewport,
    transition: createTransition('slow'),
  },
  // Fade only
  fade: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
  // Scale reveal
  scale: {
    initial: { opacity: 0, scale: 0.96 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: motion.viewport,
    transition: createTransition('basePlus', 'easeOutExpo'),
  },
  // Slide from left
  slideLeft: {
    initial: { opacity: 0, x: -24 },
    whileInView: { opacity: 1, x: 0 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
  // Slide from right
  slideRight: {
    initial: { opacity: 0, x: 24 },
    whileInView: { opacity: 1, x: 0 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
} as const;

// Export all variants as a single object for easy importing
export const variants = {
  fadeIn,
  fadeOut,
  slideUp,
  slideDown,
  slideLeft,
  slideRight,
  scaleIn,
  scaleOut,
  fadeSlideUp,
  fadeScaleIn,
  pageEnter,
  pageExit,
  sharedLayout,
  hoverLift,
  hoverLiftCard,
  hoverScale,
  focusRing,
  staggerContainer,
  staggerFast,
  staggerSlow,
  staggerChild,
  staggerChildFast,
  staggerChildScale,
  revealVariants,
} as const;

export type VariantName = keyof typeof variants;