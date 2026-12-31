import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  Label,
  Line,
  Tick,
} from 'components/common/DimensionLine/DimensionLine.styles'
import { FREE_DELIVERY_RADIUS } from 'utils/cityDistanceCalculator'
import { getCityPath } from 'utils/cityUtils'
import { useDrawing } from 'utils/hooks/useDrawing'

import {
  Ladder,
  Workshop,
  FreeZone,
  Rungs,
  Rung,
  CityLink,
  RegionLink,
  RegionName,
  Distance,
  Endless,
} from './DistanceLadder.styles'

// The farthest city stops here, only the lines without an end go further
const CITIES_WIDTH = 0.7

/**
 * Cities with their distance from the workshop, all drawn to one scale and at
 * one speed, so the nearest is ready first. The lines of the whole country and
 * of other countries have no end, they run off the page.
 *
 * @param {Object[]} cities - Processed by cityDistanceCalculator
 * @param {'pl'|'en'} language
 * @param {string} abroadHref - Section about orders from abroad
 */
export function DistanceLadder({ cities, language, abroadHref }) {
  const { t } = useTranslation('cities')
  const [ref, stage] = useDrawing()

  const nearestFirst = [...cities].sort((a, b) => a.distance - b.distance)
  const longest = nearestFirst[nearestFirst.length - 1].distance
  const share = distance => (distance / longest) * CITIES_WIDTH

  return (
    <Ladder ref={ref} data-stage={stage}>
      <Workshop>{t('cityPage.workshopPlace')}</Workshop>
      <FreeZone $share={share(FREE_DELIVERY_RADIUS)}>
        <span>{t('index.free', { radius: FREE_DELIVERY_RADIUS })}</span>
      </FreeZone>
      <Rungs>
        {nearestFirst.map(city => (
          <Rung key={city.id}>
            <CityLink to={getCityPath(city)}>{city.name[language]}</CityLink>
            <Distance $share={share(city.distance)}>
              <Label>
                {t('cityPage.delivery.distanceAndTime', {
                  distance: t('cityPage.delivery.distance', {
                    distance: city.distance,
                  }),
                  travelTime: city.travelTime,
                })}
              </Label>
              <Line />
              <Tick $end="right" />
            </Distance>
          </Rung>
        ))}
        <Rung>
          <RegionName>{t('index.poland')}</RegionName>
          <Endless>
            <Label>{t('index.polandText')}</Label>
            <Line />
          </Endless>
        </Rung>
        <Rung>
          <RegionLink href={abroadHref}>{t('index.abroad')}</RegionLink>
          <Endless>
            <Label>{t('index.abroadText')}</Label>
            <Line />
          </Endless>
        </Rung>
      </Rungs>
    </Ladder>
  )
}
