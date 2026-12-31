import styled from '@emotion/styled'

import { FORGE_COLORS, FORGE_TYPOGRAPHY } from 'components/Cities/styles'
import {
  appear,
  coolBackground,
  drawingStages,
  growLine,
} from 'components/common/animations/hotMetal'

const LINE = '2px'

export const Line = styled.span`
  position: relative;
  z-index: 1;
  display: block;
  height: ${LINE};
  background-color: ${FORGE_COLORS.iron};
  transform-origin: left;
  animation: ${growLine} var(--time) linear var(--start) both,
    ${coolBackground} 2.4s linear var(--start) both;
`

// Slanted stroke that ends a dimension on a technical drawing
export const Tick = styled.span`
  position: absolute;
  top: calc(var(--label-height) - 0.4375rem);
  ${({ $end }) => $end}: -1px;
  width: ${LINE};
  height: 1rem;
  background-color: ${FORGE_COLORS.iron};
  transform: rotate(45deg);
  animation: ${appear} 0.1s linear
      ${({ $end }) =>
        $end === 'left' ? 'var(--start)' : 'calc(var(--start) + var(--time))'}
      both,
    ${coolBackground} 2.4s linear var(--start) both;
`

export const Label = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  /* A label wider than its segment starts at the left end of it */
  justify-content: safe center;
  height: var(--label-height);
  padding: 0 0.375rem;
  font-size: 1.1875rem;
  font-weight: 700;
  white-space: nowrap;
  animation: ${appear} 0.4s linear calc(var(--start) + var(--time) / 2) both;
`

export const Note = styled(Label)`
  height: auto;
  padding: 0.5rem 0.375rem 0;
  font-size: 1.0625rem;
  font-weight: 400;
`

export const Segment = styled.div`
  --label-height: 2.25rem;
  --start: ${({ $start }) => `${$start.toFixed(2)}s`};
  --time: ${({ $share }) => `${$share.toFixed(2)}s`};
  position: relative;
  flex: ${({ $length }) => $length} 0 0;
  min-width: 0;
`

export const Chain = styled.div`
  display: flex;

  & + & {
    margin-top: 0.75rem;
  }
`

export const Ends = styled.div`
  display: flex;
  justify-content: space-between;
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  padding: 0 0 0.375rem;
`

// The thin lines on both sides lead from the names down to the dimensions
export const Drawing = styled.div`
  position: relative;
  color: ${FORGE_COLORS.iron};
  ${drawingStages(Line, Tick, Label, Note)}

  &::before {
    content: '';
    position: absolute;
    inset: 2rem 0 0;
    border: 1px solid ${FORGE_COLORS.cardBorder};
    border-width: 0 1px;
  }
`
