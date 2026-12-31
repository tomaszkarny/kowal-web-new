import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

import { FORGE_COLORS } from 'components/Cities/styles'
import {
  coolStroke,
  drawPath,
  drawingStages,
} from 'components/common/animations/hotMetal'

import { Y } from './plan'

const OPEN_TIME = '1.8s'
const OPEN_EASE = 'cubic-bezier(0.45, 0, 0.3, 1)'

/** Ground an open gate takes up */
export const Swept = styled.path`
  fill: ${FORGE_COLORS.cardBorder};
`

export const Fence = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: 2;
`

export const Post = styled.rect`
  fill: ${FORGE_COLORS.iron};
`

/** Where the gate stands when it is closed */
export const Closed = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.textSecondary};
  stroke-width: 1;
  stroke-dasharray: 4 4;
`

/** Hot trail of the moving end of the gate, in step with the gate itself */
export const Trail = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: 1.5;
  stroke-dasharray: 1 2;
  animation: ${drawPath} ${OPEN_TIME} ${OPEN_EASE} 0.4s both,
    ${coolStroke} 3.6s linear 0.4s both;
`

const open = keyframes`
  from { transform: var(--closed); }
  to { transform: none; }
`

/** `$closed` is the transform that takes the open leaf back to its place */
export const Leaf = styled.path`
  --closed: ${({ $closed }) => $closed};
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: 5;
  transform-origin: ${({ $hinge = 0 }) => $hinge}px ${Y}px;
  animation: ${open} ${OPEN_TIME} ${OPEN_EASE} 0.4s both;
`

export const Plan = styled.figure`
  position: relative;
  margin: 0;
  color: ${FORGE_COLORS.textSecondary};
  font-size: 1rem;
  line-height: 1.2;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  ${drawingStages(Trail)}

  &[data-stage='waiting'] ${Leaf} {
    animation: none;
    transform: var(--closed);
  }

  @media (prefers-reduced-motion: reduce) {
    &[data-stage] ${Leaf} {
      animation: none;
    }
  }
`

export const Yard = styled.span`
  position: absolute;
  top: 0;
  left: 0;
`

export const Street = styled.span`
  position: absolute;
  bottom: 0;
  left: 0;
`
