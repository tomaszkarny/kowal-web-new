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
  Distance,
} from './DistanceLadder.styles'

/**
 * Cities with their distance from the workshop, all drawn to one scale and at
 * one speed, so the nearest is ready first
 *
 * @param {Object[]} cities - Processed by cityDistanceCalculator
 * @param {'pl'|'en'} language
 */
export function DistanceLadder({ cities, language }) {
  const { t } = useTranslation('cities')
  const [ref, stage] = useDrawing()

  const nearestFirst = [...cities].sort((a, b) => a.distance - b.distance)
  const longest = nearestFirst[nearestFirst.length - 1].distance

  return (
    <Ladder ref={ref} data-stage={stage}>
      <Workshop>{t('cityPage.workshopPlace')}</Workshop>
      <FreeZone $share={FREE_DELIVERY_RADIUS / longest}>
        <span>{t('index.free', { radius: FREE_DELIVERY_RADIUS })}</span>
      </FreeZone>
      <Rungs>
        {nearestFirst.map(city => (
          <Rung key={city.id}>
            <CityLink to={getCityPath(city)}>{city.name[language]}</CityLink>
            <Distance $share={city.distance / longest}>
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
      </Rungs>
    </Ladder>
  )
}
