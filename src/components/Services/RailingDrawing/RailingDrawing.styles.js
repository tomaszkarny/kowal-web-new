import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import {
  appear,
  coolStroke,
  drawPath,
  drawingStages,
} from 'components/common/animations/hotMetal'

export const Stairs = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.textSecondary};
  stroke-width: 1;
`

export const Guide = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.textSecondary};
  stroke-width: 0.5;
`

export const Bar = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: ${({ $width }) => $width};
  stroke-linejoin: round;
  stroke-dasharray: 1 2;
  animation: ${drawPath} ${({ $time }) => $time}s ease-out
      ${({ $start }) => $start.toFixed(2)}s both,
    ${coolStroke} 3s linear ${({ $start }) => $start.toFixed(2)}s both;
`

/** Slanted strokes that end a dimension line */
export const Ticks = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: 1;
  animation: ${appear} 0.1s linear ${({ $start }) => $start}s both,
    ${coolStroke} 3s linear ${({ $start }) => $start}s both;
`

const Dimension = styled.span`
  position: absolute;
  color: ${FORGE_COLORS.iron};
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  animation: ${appear} 0.4s linear 2.6s both;
`

export const HeightDimension = styled(Dimension)`
  writing-mode: vertical-rl;
  /* Reads from the bottom up, as on a workshop drawing */
  transform: translateY(-50%) rotate(180deg);
`

export const GapDimension = styled(Dimension)`
  transform: translateX(-50%);
`

export const Elevation = styled.figure`
  position: relative;
  margin: 0;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  ${drawingStages(Bar, Ticks, HeightDimension, GapDimension)}
`
