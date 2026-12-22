/**
 * Motion Design Tokens
 * Centralized animation durations, easings, and configurations
 * Respects prefers-reduced-motion throughout
 */

import type { Variant } from 'framer-motion'

/**
 * Motion design tokens - the single source of truth for all animation values
 */
export const motion = {
  // Duration scale (milliseconds)
  duration: {
    instant: 0,
    fastest: 50,
    fast: 100,
    fastPlus: 150,
    normal: 200,
    normalPlus: 250,
    base: 300,
    basePlus: 350,
    slow: 400,
    slowPlus: 500,
    slower: 600,
    slowest: 800,
    // Page transition
    pageEnter: 300,
    pageExit: 200,
    // Stagger
    staggerBase: 40,
    staggerSlow: 60,
  },

  // Easing curves
  easing: {
    // CSS cubic-bezier values
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',

    // Custom curves for specific feels
    easeOutExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
    easeOutQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
    easeOutCirc: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
    easeOutBack: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    easeInBack: 'cubic-bezier(0.6, -0.28, 0.735, 0.045)',

    // Spring-like (for Framer Motion)
    spring: {
      gentle: { type: 'spring', stiffness: 120, damping: 14 },
      smooth: { type: 'spring', stiffness: 180, damping: 16 },
      snappy: { type: 'spring', stiffness: 260, damping: 18 },
      bouncy: { type: 'spring', stiffness: 300, damping: 12 },
    },
  },

  // Stagger configurations
  stagger: {
    // For Reveal components (children of Stagger)
    default: 0.04,    // 40ms between children
    slow: 0.06,       // 60ms
    fast: 0.02,       // 20ms
    // For filter chips, project cards
    chips: 0.02,
    cards: 0.04,
    sections: 0.05,
  },

  // Animation variants (Framer Motion)
  variants: {
    // Fade animations
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    fadeOut: {
      initial: { opacity: 1 },
      animate: { opacity: 0 },
      exit: { opacity: 1 },
    },

    // Slide animations
    slideUp: {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -18 },
    },
    slideDown: {
      initial: { opacity: 0, y: -18 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 18 },
    },
    slideLeft: {
      initial: { opacity: 0, x: 18 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -18 },
    },
    slideRight: {
      initial: { opacity: 0, x: -18 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 18 },
    },

    // Scale animations
    scaleIn: {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.96 },
    },
    scaleOut: {
      initial: { opacity: 1, scale: 1 },
      animate: { opacity: 0, scale: 0.96 },
      exit: { opacity: 1, scale: 1 },
    },

    // Combined
    fadeSlideUp: {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -16 },
    },
    fadeScaleIn: {
      initial: { opacity: 0, scale: 0.98 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.98 },
    },

    // Page transitions
    pageEnter: {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
    },
    pageExit: {
      initial: { opacity: 1, y: 0 },
      animate: { opacity: 0, y: -8 },
      exit: { opacity: 1, y: 0 },
    },

    // Stagger container
    staggerContainer: {
      animate: {
        transition: {
          staggerChildren: 0.04,
          delayChildren: 0.1,
        },
      },
    },
    staggerFast: {
      animate: {
        transition: {
          staggerChildren: 0.02,
          delayChildren: 0.05,
        },
      },
    },
    staggerSlow: {
      animate: {
        transition: {
          staggerChildren: 0.06,
          delayChildren: 0.1,
        },
      },
    },
  },

  // Viewport/intersection observer defaults
  viewport: {
    once: true,
    margin: '-60px',  // Trigger 60px before element enters viewport
    amount: 0.1,      // 10% visible
  },

  // Hover/focus transitions (CSS)
  transitions: {
    fast: '100ms ease-out',
    normal: '200ms ease-out',
    slow: '300ms ease-out',
    // For transform animations (GPU accelerated)
    transform: '200ms cubic-bezier(0.16, 1, 0.3, 1)',
    transformFast: '150ms cubic-bezier(0.16, 1, 0.3, 1)',
    // For color/opacity
    color: '150ms ease-out',
    opacity: '200ms ease-out',
    // For box-shadow
    shadow: '200ms ease-out',
    // For all (fallback)
    all: '200ms ease-out',
  },

  // Reduced motion overrides
  reducedMotion: {
    duration: 0.01,   // Effectively instant
    stagger: 0,
    viewport: { once: true, margin: '0px', amount: 1 },
  },
} as const

// Helper to create transition with design token values
const createTransition = (
  durationKey: keyof typeof motion.duration = 'base',
  easingKey: keyof typeof motion.easing = 'easeOut',
  delay = 0
) => ({
  duration: motion.duration[durationKey] / 1000,
  ease: motion.easing[easingKey],
  delay,
})

// Reveal-specific variants
export const revealVariants = {
  default: {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
  subtle: {
    initial: { opacity: 0, y: 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: motion.viewport,
    transition: createTransition('fastPlus'),
  },
  strong: {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: motion.viewport,
    transition: createTransition('slow'),
  },
  fade: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
  scale: {
    initial: { opacity: 0, scale: 0.96 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: motion.viewport,
    transition: createTransition('basePlus', 'easeOutExpo'),
  },
  slideLeft: {
    initial: { opacity: 0, x: -24 },
    whileInView: { opacity: 1, x: 0 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
  slideRight: {
    initial: { opacity: 0, x: 24 },
    whileInView: { opacity: 1, x: 0 },
    viewport: motion.viewport,
    transition: createTransition('base'),
  },
} as const

// Page transition variants

export const pageEnter: Variant = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: createTransition('pageEnter', 'easeOut'),
}

export const pageExit: Variant = {
  initial: { opacity: 1, y: 0 },
  animate: { opacity: 0, y: -8 },
  exit: { opacity: 1, y: 0 },
  transition: createTransition('pageExit', 'easeIn'),
}

export const sharedLayout: Variant = {
  transition: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    duration: motion.duration.base / 1000,
  },
}

// CSS custom properties for use in global CSS
export const motionCSS = {
  '--duration-instant': `${motion.duration.instant}ms`,
  '--duration-fastest': `${motion.duration.fastest}ms`,
  '--duration-fast': `${motion.duration.fast}ms`,
  '--duration-fast-plus': `${motion.duration.fastPlus}ms`,
  '--duration-normal': `${motion.duration.normal}ms`,
  '--duration-base': `${motion.duration.base}ms`,
  '--duration-slow': `${motion.duration.slow}ms`,
  '--duration-slower': `${motion.duration.slower}ms`,
  '--duration-slowest': `${motion.duration.slowest}ms`,
  '--duration-page-enter': `${motion.duration.pageEnter}ms`,
  '--duration-page-exit': `${motion.duration.pageExit}ms`,

  '--easing-ease-out': motion.easing.easeOut,
  '--easing-ease-in-out': motion.easing.easeInOut,
  '--easing-spring-gentle': 'cubic-bezier(0.16, 1, 0.3, 1)',

  '--stagger-base': `${motion.stagger.default}s`,
  '--stagger-slow': `${motion.stagger.slow}s`,

  '--transition-fast': motion.transitions.fast,
  '--transition-normal': motion.transitions.normal,
  '--transition-slow': motion.transitions.slow,
  '--transition-transform': motion.transitions.transform,
  '--transition-color': motion.transitions.color,
} as const

export type Duration = keyof typeof motion.duration
export type Easing = keyof typeof motion.easing
export type Variant = keyof typeof motion.variants