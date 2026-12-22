/**
 * Z-Index Design Tokens
 * Organized layering system to prevent z-index conflicts
 * Based on existing usage in the project
 */

export const zIndex = {
  // Base layers
  hide: -1,
  base: 0,
  auto: 'auto',

  // Layout layers
  dropdown: 10,       // Dropdown menus, select options
  sticky: 20,         // Sticky headers, navbars
  fixed: 30,          // Fixed elements (back to top, chat widgets)
  overlay: 40,        // Overlays, backdrops
  modal: 50,          // Modal dialogs, drawers
  popover: 60,        // Popovers, tooltips, toast
  tooltip: 70,        // Tooltips (highest for visibility)
  toast: 80,          // Toast notifications

  // Specific component z-indices (matching existing usage)
  navbar: 50,         // Sticky navbar (was z-50)
  mobileNav: 50,      // Mobile nav dropdown
  skipLink: 100,      // Skip to content (was z-[100])
  focusRing: 50,      // Focus rings

  // Deprecated: raw numeric values (use named tokens above)
  // 10: dropdown
  // 20: sticky
  // 30: fixed
  // 40: overlay
  // 50: modal/navbar
  // 60: popover
  // 70: tooltip
  // 80: toast
  // 100: skip link
} as const;

// Z-index as CSS custom properties for use in CSS
export const zIndexCSS = {
  '--z-hide': zIndex.hide,
  '--z-base': zIndex.base,
  '--z-dropdown': zIndex.dropdown,
  '--z-sticky': zIndex.sticky,
  '--z-fixed': zIndex.fixed,
  '--z-overlay': zIndex.overlay,
  '--z-modal': zIndex.modal,
  '--z-popover': zIndex.popover,
  '--z-tooltip': zIndex.tooltip,
  '--z-toast': zIndex.toast,
  '--z-navbar': zIndex.navbar,
  '--z-mobile-nav': zIndex.mobileNav,
  '--z-skip-link': zIndex.skipLink,
} as const;

export type ZIndexLayer = keyof typeof zIndex;