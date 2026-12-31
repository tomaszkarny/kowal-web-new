/**
 * Theme for Emotion's ThemeProvider, built from the shared design tokens
 */
import {
  FORGE_COLORS,
  FORGE_TYPOGRAPHY,
} from '../components/Cities/styles/forgedIronTheme'

export const THEME = {
  color: {
    primary: FORGE_COLORS.ember,
    primaryHover: FORGE_COLORS.emberDark,

    main: FORGE_COLORS.white,
    light: FORGE_COLORS.white,
    white: FORGE_COLORS.white,
    lightGray: FORGE_COLORS.sectionBg,
    silver: FORGE_COLORS.cardBorder,

    dark: FORGE_COLORS.iron,
    darkBlue: FORGE_COLORS.iron,
    bluewood: FORGE_COLORS.iron,
    mirage: FORGE_COLORS.iron,
    gray: FORGE_COLORS.textSecondary,
    darkGray: FORGE_COLORS.textSecondary,

    success: FORGE_COLORS.success,
    error: '#b3261e',
  },
  font: FORGE_TYPOGRAPHY,
}
