import React from 'react'

import { Drawing, Iron, ThinLine } from './Drawing.styles'
import { HEIGHT, WIDTH, getFence, ground } from './slope'

/**
 * One of the two ways to put a fence on a slope
 *
 * @param {'stepped'|'parallel'} type
 * @param {string} title - Describes the drawing to screen readers
 */
export function SlopeDrawing({ type, title }) {
  const { posts, rails, bars } = getFence(type)

  return (
    <Drawing viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={title}>
      <ThinLine d={ground} />
      <Iron d={bars} $width={1.5} />
      <Iron d={rails} $width={2.5} />
      <Iron d={posts} $width={4.5} />
    </Drawing>
  )
}
