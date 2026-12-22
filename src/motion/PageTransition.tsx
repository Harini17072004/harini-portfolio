/**
 * Page Transition Components
 * Framer Motion AnimatePresence wrappers for route transitions
 * Supports shared layout animations (layoutId)
 */

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { PropsWithChildren } from 'react';
import { motion as motionTokens, pageEnter, pageExit, sharedLayout } from '../design-tokens/motion';

interface PageTransitionProps extends PropsWithChildren<{
  /** Unique identifier for the page (used for key) */
  pageKey?: string;
  /** Transition mode */
  mode?: 'wait' | 'pop' | 'sync';
  /** Custom enter variant */
  enterVariant?: typeof pageEnter;
  /** Custom exit variant */
  exitVariant?: typeof pageExit;
  /** Class name for wrapper */
  className?: string;
}> {}

/**
 * PageTransition - Wraps routes with enter/exit animations
 *
 * @example
 * <Routes>
 *   <Route element={
 *     <PageTransition>
 *       <Routes>...</Routes>
 *     </PageTransition>
 *   } />
 * </Routes>
 */
export function PageTransition({
  children,
  pageKey: _pageKey,
  mode = 'wait',
  enterVariant: _enterVariant,
  exitVariant: _exitVariant,
  className: _className,
}: PageTransitionProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode={mode} initial={false}>
      {typeof children === 'function' ? children() : children}
    </AnimatePresence>
  );
}

/**
 * AnimatedRoute - Individual route with enter/exit animations
 * Use inside PageTransition
 */
interface AnimatedRouteProps extends PropsWithChildren<{
  /** Unique key for this route */
  key: string;
  /** Custom enter animation */
  enter?: typeof pageEnter;
  /** Custom exit animation */
  exit?: typeof pageExit;
}> {}

export function AnimatedRoute({ children, key, enter, exit }: AnimatedRouteProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={key}
      variants={enter || pageEnter}
      initial="initial"
      animate="animate"
      exit="exit"
      {...(exit && { variants: { ...enter, exit: exit.exit } })}
    >
      {children}
    </motion.div>
  );
}

/**
 * SharedLayoutTransition - Wrapper for shared element transitions
 * Use layoutId on elements that should animate between routes
 *
 * @example
 * <SharedLayoutTransition>
 *   <Routes>
 *     <Route path="/" element={<HomePage />} />
 *     <Route path="/projects/:slug" element={<ProjectDetailPage />} />
 *   </Routes>
 * </SharedLayoutTransition>
 */
interface SharedLayoutTransitionProps extends PropsWithChildren<{
  /** Transition type */
  type?: 'spring' | 'tween';
  /** Spring config */
  stiffness?: number;
  damping?: number;
}> {}

export function SharedLayoutTransition({
  children,
  type = 'spring',
  stiffness = 300,
  damping = 30,
}: SharedLayoutTransitionProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <>{children}</>;
  }

  const transition = type === 'spring'
    ? { type: 'spring', stiffness, damping }
    : { duration: motionTokens.duration.base / 1000, ease: motionTokens.easing.easeOut };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        layout
        initial={false}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * MotionConfig - Global Framer Motion configuration provider
 * Sets reducedMotion globally and default transitions
 */
interface MotionConfigProps extends PropsWithChildren<{
  /** Whether to respect prefers-reduced-motion (default: true) */
  respectReducedMotion?: boolean;
  /** Default transition for all motion components */
  defaultTransition?: typeof motionTokens.transitions.normal;
}> {}

export function MotionConfig({ children, respectReducedMotion: _respectReducedMotion = true }: MotionConfigProps) {
  // Note: Framer Motion's reducedMotion is handled per-component via useReducedMotion
  // This component is a placeholder for future global config if needed
  return <>{children}</>;
}

/**
 * usePageTransition - Hook for programmatic page transitions
 * Returns transition variants for manual AnimatePresence control
 */
export function usePageTransition() {
  const reduce = useReducedMotion();

  if (reduce) {
    return {
      initial: false,
      animate: { opacity: 1 },
      exit: { opacity: 1 },
      transition: { duration: 0 },
    };
  }

  return {
    initial: pageEnter.initial,
    animate: pageEnter.animate,
    exit: pageExit.animate,
    transition: {
      duration: motionTokens.duration.pageEnter / 1000,
      ease: motionTokens.easing.easeOut,
    },
  };
}

/**
 * LayoutTransition - For shared layout animations between components
 * Wraps components that share layoutId
 */
interface LayoutTransitionProps extends PropsWithChildren<{
  /** Layout ID to share */
  layoutId?: string;
  /** Transition config */
  transition?: typeof sharedLayout.transition;
}> {}

export function LayoutTransition({ children, layoutId, transition }: LayoutTransitionProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <motion.div
      layoutId={layoutId}
      layout
      transition={transition || sharedLayout.transition}
    >
      {children}
    </motion.div>
  );
}