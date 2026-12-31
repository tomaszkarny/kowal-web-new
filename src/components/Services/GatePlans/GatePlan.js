import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { useDrawing } from 'utils/hooks/useDrawing'

import { HEIGHT, OPENING, POST, WIDTH, Y } from './plan'
import {
  Plan,
  Swept,
  Fence,
  Post,
  Closed,
  Trail,
  Leaf,
  Yard,
  Street,
} from './GatePlan.styles'

const LEAF = OPENING.width / 2
const MIDDLE = OPENING.start + LEAF
const OPEN_Y = Y - LEAF

// The sliding leaf runs right behind the fence and needs all of it to the right
const SLIDING_START = OPENING.start - 95
const SLIDING_END = SLIDING_START + OPENING.width
const TRACK_Y = Y - 10

function DoubleLeaf() {
  const leftArc = `M${MIDDLE} ${Y}A${LEAF} ${LEAF} 0 0 0 ${OPENING.start} ${OPEN_Y}`
  const rightArc = `M${MIDDLE} ${Y}A${LEAF} ${LEAF} 0 0 1 ${OPENING.end} ${OPEN_Y}`

  return (
    <>
      <Swept d={`${leftArc}V${Y}Z`} />
      <Swept d={`${rightArc}V${Y}Z`} />
      <Fence d={`M0 ${Y}H${OPENING.start}M${OPENING.end} ${Y}H${WIDTH}`} />
      <Closed d={`M${OPENING.start} ${Y}H${OPENING.end}`} />
      <Trail d={leftArc} pathLength="1" />
      <Trail d={rightArc} pathLength="1" />
      <Leaf
        d={`M${OPENING.start} ${Y}V${OPEN_Y}`}
        $hinge={OPENING.start}
        $closed="rotate(90deg)"
      />
      <Leaf
        d={`M${OPENING.end} ${Y}V${OPEN_Y}`}
        $hinge={OPENING.end}
        $closed="rotate(-90deg)"
      />
      <Post x={OPENING.start - POST} y={Y - POST / 2} width={POST} height={POST} />
      <Post x={OPENING.end} y={Y - POST / 2} width={POST} height={POST} />
    </>
  )
}

function Sliding() {
  const openEnd = SLIDING_END + OPENING.width

  return (
    <>
      <Swept d={`M${SLIDING_END} ${TRACK_Y - 5}H${openEnd}V${Y}H${SLIDING_END}Z`} />
      <Fence d={`M0 ${Y}H${SLIDING_START}M${SLIDING_END} ${Y}H${WIDTH}`} />
      <Closed d={`M${SLIDING_START} ${TRACK_Y}H${SLIDING_END}`} />
      <Trail d={`M${SLIDING_END} ${TRACK_Y}H${openEnd}`} pathLength="1" />
      <Leaf
        d={`M${SLIDING_END} ${TRACK_Y}H${openEnd}`}
        $closed={`translateX(-${OPENING.width}px)`}
      />
      <Post x={SLIDING_START - POST} y={Y - POST / 2} width={POST} height={POST} />
      <Post x={SLIDING_END} y={Y - POST / 2} width={POST} height={POST} />
    </>
  )
}

/**
 * Entrance seen from above, with the gate opening
 *
 * @param {'doubleLeaf'|'sliding'} type
 */
export function GatePlan({ type }) {
  const { t } = useTranslation('services')
  const [ref, stage] = useDrawing()

  return (
    <Plan ref={ref} data-stage={stage}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={t(`gates.types.${type}.drawing`)}
      >
        {type === 'sliding' ? <Sliding /> : <DoubleLeaf />}
      </svg>
      <Yard aria-hidden="true">{t('gates.types.yard')}</Yard>
      <Street aria-hidden="true">{t('gates.types.street')}</Street>
    </Plan>
  )
}
