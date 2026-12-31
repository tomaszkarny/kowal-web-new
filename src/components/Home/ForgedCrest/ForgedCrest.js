import React from 'react'

import { useDrawing } from 'utils/hooks/useDrawing'

import { CREST_HEIGHT, CREST_WIDTH, RAIL_Y, SCROLLS } from './crestPaths'
import { Crest, Bar, Leaf } from './ForgedCrest.styles'

const MIDDLE = CREST_WIDTH / 2

// Seconds after the start: the rail first, then the scrolls from the middle
const SCROLL_TIMES = [
  { start: 0.5, time: 1.1 },
  { start: 1, time: 0.9 },
  { start: 1.4, time: 0.7 },
]

export function ForgedCrest() {
  const [ref, stage] = useDrawing()

  const half = (
    <>
      <Bar
        d={`M${MIDDLE} ${RAIL_Y}H0`}
        pathLength="1"
        $start={0}
        $time={0.8}
      />
      {SCROLLS.map((path, index) => (
        <Bar
          key={path}
          d={path}
          pathLength="1"
          $start={SCROLL_TIMES[index].start}
          $time={SCROLL_TIMES[index].time}
        />
      ))}
    </>
  )

  return (
    <Crest
      ref={ref}
      data-stage={stage}
      viewBox={`0 0 ${CREST_WIDTH} ${CREST_HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {half}
      <g transform={`matrix(-1 0 0 1 ${CREST_WIDTH} 0)`}>{half}</g>
      <Bar
        d={`M${MIDDLE} ${RAIL_Y}V34`}
        pathLength="1"
        $start={0.3}
        $time={0.7}
      />
      <Leaf
        d={`M${MIDDLE} 0c13 17 12 29 0 44c-12-15-13-27 0-44Z`}
        $start={0.95}
      />
    </Crest>
  )
}
