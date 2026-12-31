/**
 * Design tokens for the whole site.
 *
 * The palette comes from the powder-coating chart customers pick gate colours
 * from. Red-orange is the colour of anti-rust primer and marks only what can
 * be clicked. Surfaces stay flat: no gradients, glows, shadows or lifts.
 */

export const FORGE_COLORS = {
  // Links and buttons
  ember: '#c23a1c',
  emberDark: '#9c2c13',

  // Text and dark surfaces (RAL 7021)
  iron: '#2f3234',
  ironDark: '#232628',
  textSecondary: '#596064',
  textOnDark: '#e4e7e6',
  textSecondaryOnDark: '#aab1b4',

  // Light surfaces and lines (RAL 7035)
  white: '#ffffff',
  sectionBg: '#f0f2f1',
  cardBorder: '#cdd2d0',

  success: '#1f7a4d',
}

export const FORGE_BREAKPOINTS = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
}

export const FORGE_MEDIA = {
  mobile: `@media (max-width: ${FORGE_BREAKPOINTS.mobile})`,
  tablet: `@media (max-width: ${FORGE_BREAKPOINTS.tablet})`,
  desktop: `@media (min-width: ${FORGE_BREAKPOINTS.desktop})`,
}

// "Heading …" and "Body …" are the system fonts from common/fallbackFonts.js
export const FORGE_TYPOGRAPHY = {
  heading: "'Brygada 1918', 'Heading Georgia', 'Heading Noto', Georgia, serif",
  body: "'PT Sans', 'Body Arial', 'Body Roboto', Helvetica, Arial, sans-serif",
}

export const FORGE_SPACING = {
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
}

// Page grid: every section and the header line up on the same two edges
export const PAGE_WIDTH = '1200px'
export const PAGE_GUTTER = 'clamp(1.25rem, 4vw, 2.5rem)'
