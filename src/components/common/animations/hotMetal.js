import { css, keyframes } from '@emotion/react'

import { FORGE_COLORS } from 'components/Cities/styles'

/**
 * Motion of the site: a line is hot while it is being drawn, then it cools
 * down to the colour of steel.
 */

export const HOT = '#ffab4a'

const cooling = property => keyframes`
  0% { ${property}: ${HOT}; }
  35% { ${property}: #ee5a1c; }
  65% { ${property}: #a83219; }
  100% { ${property}: ${FORGE_COLORS.iron}; }
`

export const coolStroke = cooling('stroke')
export const coolFill = cooling('fill')
export const coolBackground = cooling('background-color')

export const drawPath = keyframes`
  from { stroke-dashoffset: 1.02; }
  to { stroke-dashoffset: 0; }
`

export const growLine = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`

export const growUp = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`

export const appear = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

/**
 * Rules for a drawing with `data-stage` from useDrawing: hidden while it waits
 * below the fold, finished from the start for visitors who prefer no motion
 *
 * @param {...Object} parts - Styled components that have an animation
 */
export const drawingStages = (...parts) => {
  const selector = parts.map(String).join(', ')

  return css`
    &[data-stage='waiting'] :is(${selector}) {
      animation: none;
      opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      &[data-stage] :is(${selector}) {
        animation: none;
        opacity: 1;
      }
    }
  `
}

/** Links heat up at once and cool down slowly */
export const heatOnHover = css`
  transition: color 0.9s ease-out, text-decoration-color 0.9s ease-out,
    border-color 0.9s ease-out;

  &:hover {
    color: ${FORGE_COLORS.ember};
    text-decoration-color: ${FORGE_COLORS.ember};
    transition-duration: 0.1s;
  }
`
