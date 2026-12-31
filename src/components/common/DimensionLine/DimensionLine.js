import React from 'react'

import { useDrawing } from 'utils/hooks/useDrawing'
import {
  Drawing,
  Ends,
  Dimension,
  Line,
  Tick,
  Label,
} from './DimensionLine.styles'

/**
 * Distance between two places, drawn as a dimension on a workshop drawing
 *
 * @param {string} from - Name at the left end
 * @param {string} to - Name at the right end
 * @param {string} label - Text above the line
 */
export function DimensionLine({ from, to, label }) {
  const [ref, stage] = useDrawing()

  return (
    <Drawing ref={ref} data-stage={stage}>
      <Ends>
        <span>{from}</span>
        <span>{to}</span>
      </Ends>
      <Dimension>
        <Label>{label}</Label>
        <Line />
        <Tick $end="left" />
        <Tick $end="right" />
      </Dimension>
    </Drawing>
  )
}
