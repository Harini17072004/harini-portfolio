/**
 * Design Tokens Barrel Export
 * Single import point for all design tokens
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './border-radius';
export * from './shadows';
export * from './breakpoints';
export * from './z-index';
export * from './motion';

// Re-export types
export type {
  ColorScale,
  SemanticColor,
  FontSize,
  FontWeight,
  TextStyle,
  SpacingScale,
  SemanticSpacing,
  BorderRadiusScale,
  SemanticBorderRadius,
  ShadowScale,
  ColoredShadow,
  FocusShadow,
  Breakpoint,
  MediaQuery,
  ZIndexLayer,
  Duration,
  Easing,
  Variant,
} from './colors';
export type { FontSize, FontWeight, TextStyle } from './typography';
export type { SpacingScale, SemanticSpacing } from './spacing';
export type { BorderRadiusScale, SemanticBorderRadius } from './border-radius';
export type { ShadowScale, ColoredShadow, FocusShadow } from './shadows';
export type { Breakpoint, MediaQuery } from './breakpoints';
export type { ZIndexLayer } from './z-index';
export type { Duration, Easing, Variant } from './motion';