import React from 'react'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'

import {
  Label,
  Line,
  Tick,
} from 'components/common/DimensionLine/DimensionLine.styles'
import { useDrawing } from 'utils/hooks/useDrawing'

import {
  Figure,
  Frame,
  Photo,
  Width,
  Height,
  HeightLine,
  HeightTick,
  HeightLabel,
} from './MeasuredPhoto.styles'

/**
 * Photo of a panel between two posts with the dimensions a quote needs.
 * The lines are placed for gallery/fences/fences_8.JPG.
 */
export function MeasuredPhoto({ photo, alt, width, height, caption }) {
  const [ref, stage] = useDrawing()

  return (
    <Figure ref={ref} data-stage={stage}>
      <Frame>
        <Photo>
          <GatsbyImage
            image={getImage(photo)}
            alt={alt}
            loading="eager"
            fetchpriority="high"
          />
        </Photo>
        <Height>
          <HeightLine />
          <HeightTick $end="bottom" />
          <HeightTick $end="top" />
          <HeightLabel>{height}</HeightLabel>
        </Height>
      </Frame>
      <Width $length={1} $start={0} $share={1}>
        <Label>{width}</Label>
        <Line />
        <Tick $end="left" />
        <Tick $end="right" />
      </Width>
      <figcaption>{caption}</figcaption>
    </Figure>
  )
}
