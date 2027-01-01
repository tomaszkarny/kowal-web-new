import React from 'react'

import { Concrete, Drawing, Iron, Label, ThinLine } from './Drawing.styles'

// Edge of a balcony, cut across: tiles on top, the waterproof layer under them
// and a concrete slab
const TILES = 'M0 92H166V142H0M32 92v7M72 92v7M112 92v7M152 92v7'
const WATERPROOF_LAYER = 'M0 100H166'
const SLAB = 'M0 100H166V142H0Z'

const RAILINGS = {
  onTop: {
    post: 'M134 90V12',
    handrail: 'M124 12H144',
    plate: 'M116 90H152',
    anchors: 'M122 86V126M146 86V126',
  },
  toSide: {
    post: 'M177 136V12',
    handrail: 'M167 12H187',
    plate: 'M168 106V136',
    anchors: 'M183 113H132M183 129H132',
  },
}

/**
 * One of the two ways to fix a railing to a balcony
 *
 * @param {'onTop'|'toSide'} type
 * @param {string} title - Describes the drawing to screen readers
 * @param {string} label - Name of the waterproof layer
 */
export function FixingDrawing({ type, title, label }) {
  const { post, handrail, plate, anchors } = RAILINGS[type]

  return (
    <Drawing viewBox="0 0 240 150" role="img" aria-label={title}>
      <Concrete d={SLAB} />
      <ThinLine d={TILES} />
      <Iron d={WATERPROOF_LAYER} $width={2.5} />
      <Label x="6" y="62">
        {label}
      </Label>
      <ThinLine d="M52 68V100" />
      <Iron d={anchors} $width={2} />
      <Iron d={plate} $width={4} />
      <Iron d={post} $width={5} />
      <Iron d={handrail} $width={5} />
    </Drawing>
  )
}
