/**
 * Shadow Design Tokens
 * Based on existing box-shadow usage in the project
 * Includes colored shadows for brand consistency
 */

export const shadows = {
  // Elevation scale (0-5)
  0: 'none',
  1: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  2: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  3: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  4: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  5: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',

  // Component-specific shadows
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',

  // Inner shadows
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',

  // Colored shadows (brand-aware)
  colored: {
    brand: {
      sm: '0 1px 2px 0 rgb(37 99 235 / 0.1)',
      DEFAULT: '0 4px 6px -1px rgb(37 99 235 / 0.15), 0 2px 4px -2px rgb(37 99 235 / 0.1)',
      md: '0 10px 15px -3px rgb(37 99 235 / 0.2), 0 4px 6px -4px rgb(37 99 235 / 0.1)',
      lg: '0 20px 25px -5px rgb(37 99 235 / 0.25), 0 8px 10px -6px rgb(37 99 235 / 0.15)',
    },
    accent: {
      sm: '0 1px 2px 0 rgb(139 92 246 / 0.1)',
      DEFAULT: '0 4px 6px -1px rgb(139 92 246 / 0.15), 0 2px 4px -2px rgb(139 92 246 / 0.1)',
      md: '0 10px 15px -3px rgb(139 92 246 / 0.2), 0 4px 6px -4px rgb(139 92 246 / 0.1)',
      lg: '0 20px 25px -5px rgb(139 92 246 / 0.25), 0 8px 10px -6px rgb(139 92 246 / 0.15)',
    },
    success: {
      sm: '0 1px 2px 0 rgb(34 197 94 / 0.1)',
      DEFAULT: '0 4px 6px -1px rgb(34 197 94 / 0.15), 0 2px 4px -2px rgb(34 197 94 / 0.1)',
    },
    warning: {
      sm: '0 1px 2px 0 rgb(245 158 11 / 0.1)',
      DEFAULT: '0 4px 6px -1px rgb(245 158 11 / 0.15), 0 2px 4px -2px rgb(245 158 11 / 0.1)',
    },
    error: {
      sm: '0 1px 2px 0 rgb(239 68 68 / 0.1)',
      DEFAULT: '0 4px 6px -1px rgb(239 68 68 / 0.15), 0 2px 4px -2px rgb(239 68 68 / 0.1)',
    },
  },

  // Focus ring shadows (for focus-visible)
  focus: {
    DEFAULT: '0 0 0 2px #2563eb, 0 0 0 4px rgba(37, 99, 235, 0.15)',
    inset: 'inset 0 0 0 2px #2563eb',
    brand: '0 0 0 2px #2563eb, 0 0 0 4px rgba(37, 99, 235, 0.15)',
    accent: '0 0 0 2px #8b5cf6, 0 0 0 4px rgba(139, 92, 246, 0.15)',
    success: '0 0 0 2px #22c55e, 0 0 0 4px rgba(34, 197, 94, 0.15)',
    warning: '0 0 0 2px #f59e0b, 0 0 0 4px rgba(245, 158, 11, 0.15)',
    error: '0 0 0 2px #ef4444, 0 0 0 4px rgba(239, 68, 68, 0.15)',
  },
} as const;

export type ShadowScale = keyof typeof shadows;
export type ColoredShadow = keyof typeof shadows.colored;
export type FocusShadow = keyof typeof shadows.focus;