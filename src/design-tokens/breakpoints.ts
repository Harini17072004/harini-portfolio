/**
 * Breakpoint Design Tokens
 * Based on Tailwind's default breakpoints (matching existing project usage)
 */

export const breakpoints = {
  // Breakpoint values (min-width)
  sm: '640px',   // Small tablets, large phones landscape
  md: '768px',   // Tablets portrait
  lg: '1024px',  // Tablets landscape, small laptops
  xl: '1280px',  // Laptops, small desktops
  '2xl': '1536px', // Large desktops

  // Named breakpoints for semantic use
  mobile: '320px',
  mobileLg: '430px',
  tablet: '768px',
  desktop: '1024px',
  desktopLg: '1280px',
  wide: '1440px',
  ultraWide: '1920px',
} as const;

// Media query helpers
export const mediaQueries = {
  // Min-width queries
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
  '2xl': `@media (min-width: ${breakpoints['2xl']})`,

  // Max-width queries (for mobile-first descending)
  'max-sm': `@media (max-width: ${Number.parseInt(breakpoints.md) - 1}px)`,
  'max-md': `@media (max-width: ${Number.parseInt(breakpoints.lg) - 1}px)`,
  'max-lg': `@media (max-width: ${Number.parseInt(breakpoints.xl) - 1}px)`,
  'max-xl': `@media (max-width: ${Number.parseInt(breakpoints['2xl']) - 1}px)`,

  // Range queries
  'sm-to-md': `@media (min-width: ${breakpoints.sm}) and (max-width: ${Number.parseInt(breakpoints.md) - 1}px)`,
  'md-to-lg': `@media (min-width: ${breakpoints.md}) and (max-width: ${Number.parseInt(breakpoints.lg) - 1}px)`,
  'lg-to-xl': `@media (min-width: ${breakpoints.lg}) and (max-width: ${Number.parseInt(breakpoints.xl) - 1}px)`,

  // Specific device queries
  mobile: `@media (max-width: ${Number.parseInt(breakpoints.md) - 1}px)`,
  tablet: `@media (min-width: ${breakpoints.md}) and (max-width: ${Number.parseInt(breakpoints.lg) - 1}px)`,
  desktop: `@media (min-width: ${breakpoints.lg})`,

  // Reduced motion
  reducedMotion: '@media (prefers-reduced-motion: reduce)',
  // High contrast
  highContrast: '@media (prefers-contrast: more)',
  // Dark mode (not used yet, but prepared)
  dark: '@media (prefers-color-scheme: dark)',
  // Hover capability
  hover: '@media (hover: hover)',
  // Pointer precision
  pointerFine: '@media (pointer: fine)',
  pointerCoarse: '@media (pointer: coarse)',
} as const;

// Container max-widths (matching existing Container component)
export const containerMaxWidths = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  full: '100%',
} as const;

export type Breakpoint = keyof typeof breakpoints;
export type MediaQuery = keyof typeof mediaQueries;