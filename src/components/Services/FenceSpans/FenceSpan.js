import React from 'react'

import { useDrawing } from 'utils/hooks/useDrawing'

import { HEIGHT, SPANS, WIDTH } from './spans'
import { Span, Bar, Shape } from './FenceSpan.styles'

// Seconds: how long one span takes from the left post to the right one
const SPAN_TIME = 0.9

/**
 * Span of a fence, forged from left to right
 *
 * @param {'classic'|'modern'|'decorative'} type
 * @param {number} order - Spans in one row follow one another
 */
export function FenceSpan({ type, order }) {
  const [ref, stage] = useDrawing()
  const { rails, bars, shapes, rings } = SPANS[type]
  const startAt = x => SPAN_TIME * (order + x / WIDTH)

  return (
    <Span
      ref={ref}
      data-stage={stage}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
    >
      {rails.map(d => (
        <Bar
          key={d}
          d={d}
          pathLength="1"
          $start={startAt(0)}
          $time={SPAN_TIME}
        />
      ))}
      {[...bars, ...rings].map(({ x, d, transform }) => (
        <Bar
          key={transform || d}
          d={d}
          transform={transform}
          pathLength="1"
          $start={startAt(x)}
          $time={0.5}
        />
      ))}
      {shapes.map(({ x, d }) => (
        <Shape key={d} d={d} $start={startAt(x) + 0.5} />
      ))}
    </Span>
  )
}
