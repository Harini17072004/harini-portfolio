/**
 * Motion Foundation Barrel Export
 * Single import point for all motion utilities
 */

export * from './variants';
export * from './Reveal';
export * from './PageTransition';
export * from './useReducedMotion';

// Re-export types
export type { VariantName } from './variants';
export type { RevealProps, StaggerProps, StaggerItemProps } from './Reveal';
export type { PageTransitionProps, AnimatedRouteProps, SharedLayoutTransitionProps, LayoutTransitionProps } from './PageTransition';
export type { ReducedMotionContextValue } from './useReducedMotion';