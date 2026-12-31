import { css } from '@emotion/react'

// Height above and below the baseline, as shares of the font size
const BRYGADA = { ascent: 0.92, descent: 0.25 }
const PT_SANS = { ascent: 1.018, descent: 0.276 }

const percent = share => `${(share * 100).toFixed(1)}%`

/**
 * A system font resized to match the web font it stands in for
 *
 * @param {string} family - Name used in FORGE_TYPOGRAPHY
 * @param {number} weight
 * @param {string[]} names - Full and PostScript name of the system font
 * @param {{ ascent: number, descent: number }} webFont
 * @param {number} scale - How wide the headings and paragraphs of this site
 *   are in the web font compared to this one
 */
const standIn = (family, weight, names, webFont, scale) => css`
  @font-face {
    font-family: '${family}';
    font-weight: ${weight};
    src: ${names.map(name => `local('${name}')`).join(', ')};
    size-adjust: ${percent(scale)};
    ascent-override: ${percent(webFont.ascent / scale)};
    descent-override: ${percent(webFont.descent / scale)};
    line-gap-override: 0%;
  }
`

/**
 * Text shows in these fonts until the web fonts arrive. They take the same
 * room, so lines do not break anew and the page below does not jump.
 * Georgia and Arial come with Windows and Apple systems, Noto Serif and Roboto
 * with Android.
 */
export const fallbackFonts = [
  standIn(
    'Heading Georgia',
    600,
    ['Georgia Bold', 'Georgia-Bold'],
    BRYGADA,
    0.913
  ),
  standIn(
    'Heading Noto',
    600,
    ['Noto Serif Bold', 'NotoSerif-Bold'],
    BRYGADA,
    0.926
  ),
  standIn('Body Arial', 400, ['Arial', 'ArialMT'], PT_SANS, 0.962),
  standIn('Body Arial', 700, ['Arial Bold', 'Arial-BoldMT'], PT_SANS, 0.896),
  standIn('Body Roboto', 400, ['Roboto', 'Roboto-Regular'], PT_SANS, 0.964),
  standIn('Body Roboto', 700, ['Roboto Bold', 'Roboto-Bold'], PT_SANS, 0.95),
]
