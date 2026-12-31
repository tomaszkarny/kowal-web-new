import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import {
  appear,
  coolFill,
  coolStroke,
  drawPath,
  drawingStages,
} from 'components/common/animations/hotMetal'

export const Bar = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: 3;
  stroke-dasharray: 1 2;
  animation: ${drawPath} ${({ $time }) => $time}s linear
      ${({ $start }) => $start.toFixed(2)}s both,
    ${coolStroke} 3s linear ${({ $start }) => $start.toFixed(2)}s both;
`

export const Shape = styled.path`
  fill: ${FORGE_COLORS.iron};
  animation: ${appear} 0.2s linear ${({ $start }) => $start.toFixed(2)}s both,
    ${coolFill} 3s linear ${({ $start }) => $start.toFixed(2)}s both;
`

export const Span = styled.svg`
  display: block;
  width: 100%;
  height: auto;

  ${drawingStages(Bar, Shape)}
`
