import React from 'react'

import { useDrawing } from 'utils/hooks/useDrawing'
import {
  Drawing,
  Ends,
  Chain,
  Segment,
  Line,
  Tick,
  Label,
  Note,
} from './DimensionLine.styles'

/**
 * Dimension line as on a workshop drawing. Segments are drawn to scale.
 *
 * @param {string} from - Name at the left end
 * @param {string} to - Name at the right end
 * @param {string} [total] - Overall dimension, drawn above the segments
 * @param {Array<{length: number, label: string, note?: string}>} segments
 */
export function DimensionLine({ from, to, total, segments }) {
  const [ref, stage] = useDrawing()
  const sum = segments.reduce((length, segment) => length + segment.length, 0)
  let drawn = 0

  const chain = segments.map(({ length, label, note }) => {
    const start = drawn / sum
    drawn += length
    return { length, label, note, start, share: length / sum }
  })

  return (
    <Drawing ref={ref} data-stage={stage}>
      <Ends>
        <span>{from}</span>
        <span>{to}</span>
      </Ends>
      {total && (
        <Chain>
          <Segment $length={1} $start={0} $share={1}>
            <Label>{total}</Label>
            <Line />
            <Tick $end="left" />
            <Tick $end="right" />
          </Segment>
        </Chain>
      )}
      <Chain>
        {chain.map(({ length, label, note, start, share }, index) => (
          <Segment
            key={label}
            $length={length}
            $start={(total ? 0.7 : 0) + start}
            $share={share}
          >
            <Label>{label}</Label>
            <Line />
            {index === 0 && <Tick $end="left" />}
            <Tick $end="right" />
            {note && <Note>{note}</Note>}
          </Segment>
        ))}
      </Chain>
    </Drawing>
  )
}
