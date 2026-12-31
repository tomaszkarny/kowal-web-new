import React from 'react'

import { useDrawing } from 'utils/hooks/useDrawing'

import {
  FLOOR_Y,
  GAP,
  HEIGHT,
  LOWER_RAIL_Y,
  RAIL_START,
  UPPER_RAIL_Y,
  WIDTH,
  balusters,
  gapBar,
  handrail,
  stairs,
} from './railing'
import {
  Elevation,
  Stairs,
  Guide,
  Bar,
  Ticks,
  HeightDimension,
  GapDimension,
} from './RailingDrawing.styles'

const percent = share => `${(share * 100).toFixed(1)}%`

// Seconds the handrail takes. The bars below follow it.
const RAIL_TIME = 1.4
const DIMENSIONS_START = 2.2

const HEIGHT_X = 27
const GAP_Y = UPPER_RAIL_Y - 12
const [GAP_LEFT, GAP_RIGHT] = [gapBar.x + 0.75, gapBar.x + 0.75 + GAP]

/**
 * Stairs with a railing, drawn to scale, with the two dimensions that keep it
 * safe
 *
 * @param {string} height - Label of the railing height
 * @param {string} gap - Label of the gap between the bars
 * @param {string} title - Describes the drawing to screen readers
 */
export function RailingDrawing({ height, gap, title }) {
  const [ref, stage] = useDrawing()

  return (
    <Elevation ref={ref} data-stage={stage}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={title}>
        <Stairs d={stairs} />
        {balusters.map(({ x, bottom, top }) => (
          <Bar
            key={x}
            d={`M${x} ${bottom}V${top}`}
            pathLength="1"
            $width={1.5}
            $start={(RAIL_TIME * x) / WIDTH}
            $time={0.6}
          />
        ))}
        <Bar d={handrail} pathLength="1" $width={3.5} $start={0} $time={RAIL_TIME} />

        <Guide
          d={`M${HEIGHT_X - 6} ${LOWER_RAIL_Y}H${RAIL_START - 3}M${HEIGHT_X - 6} ${FLOOR_Y}H46`}
        />
        <Bar
          d={`M${HEIGHT_X} ${FLOOR_Y}V${LOWER_RAIL_Y}`}
          pathLength="1"
          $width={1}
          $start={DIMENSIONS_START}
          $time={0.6}
        />
        <Ticks
          d={`M${HEIGHT_X - 3} ${FLOOR_Y + 3}l6 -6M${HEIGHT_X - 3} ${LOWER_RAIL_Y + 3}l6 -6`}
          $start={DIMENSIONS_START}
        />

        <Guide
          d={`M${GAP_LEFT} ${UPPER_RAIL_Y - 3}V${GAP_Y - 5}M${GAP_RIGHT} ${UPPER_RAIL_Y - 3}V${GAP_Y - 5}`}
        />
        <Bar
          d={`M${GAP_LEFT - 9} ${GAP_Y}H${GAP_RIGHT + 9}`}
          pathLength="1"
          $width={1}
          $start={DIMENSIONS_START + 0.3}
          $time={0.4}
        />
        <Ticks
          d={`M${GAP_LEFT - 3} ${GAP_Y + 3}l6 -6M${GAP_RIGHT - 3} ${GAP_Y + 3}l6 -6`}
          $start={DIMENSIONS_START + 0.3}
        />
      </svg>
      <HeightDimension
        aria-hidden="true"
        style={{
          right: percent(1 - (HEIGHT_X - 6) / WIDTH),
          top: percent((LOWER_RAIL_Y + FLOOR_Y) / 2 / HEIGHT),
        }}
      >
        {height}
      </HeightDimension>
      <GapDimension
        aria-hidden="true"
        style={{
          left: percent((GAP_LEFT + GAP_RIGHT) / 2 / WIDTH),
          bottom: percent(1 - (GAP_Y - 5) / HEIGHT),
        }}
      >
        {gap}
      </GapDimension>
    </Elevation>
  )
}
