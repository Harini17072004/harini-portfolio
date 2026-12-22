/**
 * Enhanced Reveal Component
 * Scroll-triggered animations using Framer Motion
 * Respects prefers-reduced-motion and uses design tokens
 */

import { motion, useReducedMotion } from 'framer-motion';
import type { PropsWithChildren, HTMLAttributes } from 'react';
import { motion as motionTokens, revealVariants } from '../design-tokens/motion';

type RevealVariant = keyof typeof revealVariants;

interface RevealProps extends PropsWithChildren<HTMLAttributes<HTMLDivElement>> {
  /** Animation variant to use */
  variant?: RevealVariant;
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Custom y offset for slide variants */
  y?: number;
  /** Custom x offset for slide variants */
  x?: number;
  /** Whether animation should run only once */
  once?: boolean;
  /** Viewport margin for intersection observer */
  margin?: string;
  /** Minimum visible amount to trigger (0-1) */
  amount?: number;
  /** Disable animation entirely */
  disabled?: boolean;
}

/**
 * Reveal - Scroll-triggered animation wrapper
 *
 * @example
 * <Reveal variant="slideUp" delay={0.1}>
 *   <Content />
 * </Reveal>
 *
 * @example
 * <Reveal variant="scale" y={0}>
 *   <Card />
 * </Reveal>
 */
export function Reveal({
  children,
  variant = 'default',
  delay = 0,
  y,
  x,
  once = true,
  margin = '-60px',
  amount = 0.1,
  disabled = false,
  className,
  ...props
}: RevealProps) {
  const reduce = useReducedMotion();
  const shouldAnimate = !reduce && !disabled;

  if (!shouldAnimate) {
    return <div className={className} {...props}>{children}</div>;
  }

  const baseVariant = revealVariants[variant];
  const customVariant = y !== undefined || x !== undefined
    ? {
        ...baseVariant,
        initial: {
          ...baseVariant.initial,
          ...(y !== undefined && { y }),
          ...(x !== undefined && { x }),
        },
      }
    : baseVariant;

  return (
    <motion.div
      className={className}
      variants={customVariant}
      initial="initial"
      whileInView="animate"
      viewport={{ once, margin, amount }}
      transition={{ duration: motionTokens.duration.base / 1000, ease: motionTokens.easing.easeOut, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Convenience components for common patterns
export function FadeIn({ children, delay = 0, className, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <Reveal variant="fade" delay={delay} className={className} {...props}>{children}</Reveal>;
}

export function SlideUp({ children, delay = 0, y = 18, className, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <Reveal variant="default" delay={delay} y={y} className={className} {...props}>{children}</Reveal>;
}

export function SlideDown({ children, delay = 0, y = 18, className, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} {...props}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: -y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px', amount: 0.1 }}
      transition={{ duration: motionTokens.duration.base / 1000, ease: motionTokens.easing.easeOut, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, delay = 0, className, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <Reveal variant="scale" delay={delay} className={className} {...props}>{children}</Reveal>;
}

/**
 * Stagger - Wraps children in a stagger container
 * Each direct child with a motion component will animate in sequence
 *
 * @example
 * <Stagger each={0.04}>
 *   <motion.div variants={staggerChild}>Item 1</motion.div>
 *   <motion.div variants={staggerChild}>Item 2</motion.div>
 * </Stagger>
 */
interface StaggerProps extends PropsWithChildren<HTMLAttributes<HTMLDivElement>> {
  /** Delay between each child (seconds) */
  each?: number;
  /** Initial delay before first child (seconds) */
  delayChildren?: number;
  /** Custom stagger container variant */
  containerVariant?: 'default' | 'fast' | 'slow';
}

export function Stagger({
  children,
  each = motionTokens.stagger.default,
  delayChildren = 0.1,
  containerVariant = 'default',
  className,
  ...props
}: StaggerProps) {
  const reduce = useReducedMotion();
  const shouldAnimate = !reduce;

  if (!shouldAnimate) {
    return <div className={className} {...props}>{children}</div>;
  }

  const containerVariants = {
    default: { animate: { transition: { staggerChildren: each, delayChildren } } },
    fast: { animate: { transition: { staggerChildren: motionTokens.stagger.fast, delayChildren } } },
    slow: { animate: { transition: { staggerChildren: motionTokens.stagger.slow, delayChildren } } },
  };

  return (
    <motion.div
      className={className}
      variants={containerVariants[containerVariant]}
      initial="initial"
      animate="animate"
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem - Child component for use within Stagger
 * Apply this to each child that should stagger
 */
interface StaggerItemProps extends PropsWithChildren<HTMLAttributes<HTMLDivElement>> {
  /** Animation variant for the item */
  variant?: 'default' | 'fast' | 'scale';
}

export function StaggerItem({
  children,
  variant = 'default',
  className,
  ...props
}: StaggerItemProps) {
  const reduce = useReducedMotion();
  const shouldAnimate = !reduce;

  if (!shouldAnimate) {
    return <div className={className} {...props}>{children}</div>;
  }

  const itemVariants = {
    default: { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: motionTokens.duration.base / 1000, ease: motionTokens.easing.easeOut } },
    fast: { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: motionTokens.duration.fastPlus / 1000, ease: motionTokens.easing.easeOut } },
    scale: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: motionTokens.duration.basePlus / 1000, ease: motionTokens.easing.easeOutExpo } },
  };

  return (
    <motion.div
      className={className}
      variants={itemVariants[variant]}
      {...props}
    >
      {children}
    </motion.div>
  );
}