/**
 * Color Design Tokens
 * Derived from existing Tailwind theme in index.css
 * Preserves the existing white, blue and purple visual identity
 */

export const colors = {
  // Brand colors (blue)
  brand: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },

  // Accent colors (purple/violet)
  accent: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
    950: '#2e1065',
  },

  // Violet (used for some UI elements)
  violet: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
  },

  // Ink colors (text) - slate based
  ink: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  // Surface colors
  surface: {
    primary: '#ffffff',
    secondary: '#f7f8fb',
    tertiary: '#f1f5f9',
  },

  // Semantic colors
  semantic: {
    success: {
      light: '#dcfce7',
      DEFAULT: '#22c55e',
      dark: '#166534',
      foreground: '#166534',
    },
    warning: {
      light: '#fef3c7',
      DEFAULT: '#f59e0b',
      dark: '#92400e',
      foreground: '#92400e',
    },
    error: {
      light: '#fee2e2',
      DEFAULT: '#ef4444',
      dark: '#991b1b',
      foreground: '#991b1b',
    },
    info: {
      light: '#dbeafe',
      DEFAULT: '#3b82f6',
      dark: '#1d4ed8',
      foreground: '#1d4ed8',
    },
  },

  // Border colors
  border: {
    light: '#e2e8f0',
    DEFAULT: '#cbd5e1',
    dark: '#94a3b8',
    focus: '#2563eb',
  },

  // Overlay
  overlay: {
    light: 'rgba(15, 23, 42, 0.1)',
    DEFAULT: 'rgba(15, 23, 42, 0.3)',
    heavy: 'rgba(15, 23, 42, 0.5)',
  },
} as const;

export type ColorScale = typeof colors.brand;
export type SemanticColor = typeof colors.semantic.success;