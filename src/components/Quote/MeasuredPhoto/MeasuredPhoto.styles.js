import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import {
  Dimension,
  Label,
  Line,
  Tick,
} from 'components/common/DimensionLine/DimensionLine.styles'
import {
  appear,
  coolBackground,
  drawingStages,
  growUp,
} from 'components/common/animations/hotMetal'

// Where the panel sits in the photo, as shares of its width and height
const PANEL = { left: 0.196, right: 0.07, top: 0.18, bottom: 0.056 }
const percent = share => `${share * 100}%`

// Room for the height dimension, left of the photo
const MARGIN = '3rem'

const GUIDE = `1px solid ${FORGE_COLORS.cardBorder}`

export const Photo = styled.div`
  position: relative;
  margin-left: ${MARGIN};

  .gatsby-image-wrapper {
    display: block;
  }

  /* From the panel across the brick post, towards the height dimension */
  &::before,
  &::after {
    content: '';
    position: absolute;
    z-index: 1;
    left: 0;
    width: ${percent(PANEL.left + 0.015)};
    height: 1px;
    background: ${FORGE_COLORS.white};
  }

  &::before {
    top: ${percent(PANEL.top)};
  }

  &::after {
    bottom: ${percent(PANEL.bottom)};
  }
`

export const Width = styled(Dimension)`
  margin-left: calc(${MARGIN} + (100% - ${MARGIN}) * ${PANEL.left});
  margin-right: calc((100% - ${MARGIN}) * ${PANEL.right});
  border: ${GUIDE};
  border-width: 0 1px;
`

export const HeightLine = styled.span`
  position: absolute;
  inset: 0 0.5rem 0 auto;
  width: 2px;
  background-color: ${FORGE_COLORS.iron};
  transform-origin: bottom;
  animation: ${growUp} var(--time) linear var(--start) both,
    ${coolBackground} 2.4s linear var(--start) both;
`

export const HeightTick = styled.span`
  position: absolute;
  right: 0.5rem;
  ${({ $end }) => $end}: -0.5rem;
  width: 2px;
  height: 1rem;
  background-color: ${FORGE_COLORS.iron};
  transform: rotate(45deg);
  animation: ${appear} 0.1s linear
      ${({ $end }) =>
        $end === 'bottom'
          ? 'var(--start)'
          : 'calc(var(--start) + var(--time))'}
      both,
    ${coolBackground} 2.4s linear var(--start) both;
`

// Reads from the bottom up, as on a workshop drawing
export const HeightLabel = styled.span`
  position: absolute;
  inset: 0 1rem 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  writing-mode: vertical-rl;
  rotate: 180deg;
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.2;
  animation: ${appear} 0.4s linear calc(var(--start) + var(--time) / 2) both;
`

export const Height = styled.div`
  --start: 0.8s;
  --time: 0.8s;
  position: absolute;
  left: 0;
  top: ${percent(PANEL.top)};
  bottom: ${percent(PANEL.bottom)};
  width: ${MARGIN};
  border: ${GUIDE};
  border-width: 1px 0;
`

export const Frame = styled.div`
  position: relative;
`

export const Figure = styled.figure`
  margin: 0;
  color: ${FORGE_COLORS.iron};
  ${drawingStages(Line, Tick, Label, HeightLine, HeightTick, HeightLabel)}

  figcaption {
    margin: 1.25rem 0 0 ${MARGIN};
    font-size: 1.0625rem;
    line-height: 1.5;
  }
`
