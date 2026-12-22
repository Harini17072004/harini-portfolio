/**
 * Border Radius Design Tokens
 * Based on existing usage in the project (rounded, rounded-lg, rounded-xl, rounded-2xl, rounded-full)
 */

export const borderRadius = {
  none: '0',
  sm: '0.125rem',    // 2px
  DEFAULT: '0.25rem', // 4px
  md: '0.375rem',    // 6px
  lg: '0.5rem',      // 8px
  xl: '0.75rem',     // 12px
  '2xl': '1rem',     // 16px
  '3xl': '1.5rem',   // 24px
  full: '9999px',
} as const;

// Semantic border radius for component types
export const semanticBorderRadius = {
  button: borderRadius.lg,        // 8px
  input: borderRadius.xl,         // 12px
  card: borderRadius['2xl'],      // 16px
  badge: borderRadius.full,       // pill
  avatar: borderRadius.full,      // circle
  tooltip: borderRadius.md,       // 6px
  dropdown: borderRadius.xl,      // 12px
  modal: borderRadius['2xl'],     // 16px
  section: borderRadius['3xl'],   // 24px (for hero card)
} as const;

export type BorderRadiusScale = keyof typeof borderRadius;
export type SemanticBorderRadius = typeof semanticBorderRadius;