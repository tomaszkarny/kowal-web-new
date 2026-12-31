import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import {
  appear,
  coolFill,
  coolStroke,
  drawPath,
  drawingStages,
} from 'components/common/animations/hotMetal'

import { CREST_HEIGHT, CREST_WIDTH } from './crestPaths'

export const Bar = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: 1 2;
  animation: ${drawPath} ${({ $time }) => $time}s ease-out
      ${({ $start }) => $start}s both,
    ${coolStroke} 3s linear ${({ $start }) => $start}s both;
`

export const Leaf = styled.path`
  fill: ${FORGE_COLORS.iron};
  animation: ${appear} 0.2s linear ${({ $start }) => $start}s both,
    ${coolFill} 3s linear ${({ $start }) => $start}s both;
`

export const Crest = styled.svg`
  display: block;
  width: 100%;
  aspect-ratio: ${CREST_WIDTH} / ${CREST_HEIGHT};
  /* On phones the outer scrolls run off the screen instead of shrinking */
  min-height: 6.5rem;

  ${drawingStages(Bar, Leaf)}
`
