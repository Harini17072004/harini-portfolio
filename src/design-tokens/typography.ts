/**
 * Typography Design Tokens
 * Based on existing Inter font usage and text styles in the project
 */

export const typography = {
  // Font families
  fontFamily: {
    sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
  },

  // Font sizes (rem-based, matching Tailwind's default scale)
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],      // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],     // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],    // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
    '5xl': ['3rem', { lineHeight: '1' }],         // 48px
    '6xl': ['3.75rem', { lineHeight: '1' }],      // 60px
  },

  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  // Line heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },

  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Text styles (composable presets)
  styles: {
    // Headings
    h1: {
      fontSize: '3rem',        // 48px
      fontWeight: '800',
      lineHeight: '1',
      letterSpacing: '-0.025em',
    },
    h2: {
      fontSize: '2.25rem',     // 36px
      fontWeight: '700',
      lineHeight: '1.1',
      letterSpacing: '-0.025em',
    },
    h3: {
      fontSize: '1.875rem',    // 30px
      fontWeight: '700',
      lineHeight: '1.2',
      letterSpacing: '0',
    },
    h4: {
      fontSize: '1.5rem',      // 24px
      fontWeight: '600',
      lineHeight: '1.3',
      letterSpacing: '0',
    },
    h5: {
      fontSize: '1.25rem',     // 20px
      fontWeight: '600',
      lineHeight: '1.4',
      letterSpacing: '0',
    },
    h6: {
      fontSize: '1.125rem',    // 18px
      fontWeight: '600',
      lineHeight: '1.4',
      letterSpacing: '0',
    },

    // Body
    bodyLarge: {
      fontSize: '1.125rem',    // 18px
      fontWeight: '400',
      lineHeight: '1.75',
      letterSpacing: '0',
    },
    body: {
      fontSize: '1rem',        // 16px
      fontWeight: '400',
      lineHeight: '1.5',
      letterSpacing: '0',
    },
    bodySmall: {
      fontSize: '0.875rem',    // 14px
      fontWeight: '400',
      lineHeight: '1.5',
      letterSpacing: '0',
    },

    // UI
    label: {
      fontSize: '0.875rem',    // 14px
      fontWeight: '500',
      lineHeight: '1.25',
      letterSpacing: '0',
    },
    caption: {
      fontSize: '0.75rem',     // 12px
      fontWeight: '400',
      lineHeight: '1.5',
      letterSpacing: '0',
    },
    overline: {
      fontSize: '0.75rem',     // 12px
      fontWeight: '600',
      lineHeight: '1.5',
      letterSpacing: '0.2em',
      textTransform: 'uppercase' as const,
    },
    button: {
      fontSize: '0.875rem',    // 14px
      fontWeight: '600',
      lineHeight: '1.25',
      letterSpacing: '0',
    },
    code: {
      fontSize: '0.875rem',    // 14px
      fontWeight: '400',
      lineHeight: '1.5',
      letterSpacing: '0',
      fontFamily: 'monospace',
    },
  },
} as const;

export type FontSize = keyof typeof typography.fontSize;
export type FontWeight = keyof typeof typography.fontWeight;
export type TextStyle = keyof typeof typography.styles;