import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { DimensionLine } from 'components/common/DimensionLine'
import { FREE_DELIVERY_RADIUS } from 'utils/cityDistanceCalculator'

import {
  CitySection,
  CityContainer,
  SplitContainer,
  CityTitle,
  CityText,
  TextLink,
} from '../styles'
import { DeliveryDrawing } from './CityDelivery.styles'

export function CityDelivery({ city, language, text }) {
  const { t } = useTranslation('cities')
  const paidDistance = city.distance - FREE_DELIVERY_RADIUS

  const distance = t('cityPage.delivery.distance', { distance: city.distance })

  // Within the free radius there is nothing to add up
  const segments = city.freeDelivery
    ? [
        {
          length: city.distance,
          label: distance,
          note: t('cityPage.delivery.freeTransport'),
        },
      ]
    : [
        {
          length: FREE_DELIVERY_RADIUS,
          label: `${FREE_DELIVERY_RADIUS} km`,
          note: t('cityPage.delivery.free'),
        },
        {
          length: paidDistance,
          label: `${paidDistance} km`,
          note: t('cityPage.delivery.cost', {
            cost: city.deliveryCost.toLocaleString(language, {
              minimumFractionDigits: Number.isInteger(city.deliveryCost) ? 0 : 2,
            }),
          }),
        },
      ]

  return (
    <CitySection>
      <SplitContainer>
        <CityTitle $mb="0">
          {t('cityPage.delivery.title', { cityIn: city.nameIn[language] })}
        </CityTitle>
        <div>
          <CityText>{text}</CityText>
          <CityText>
            {t('cityPage.delivery.note', { radius: FREE_DELIVERY_RADIUS })}{' '}
            <TextLink to="/pricing/">
              {t('cityPage.delivery.quoteLink')}
            </TextLink>
          </CityText>
        </div>
      </SplitContainer>
      <CityContainer>
        <DeliveryDrawing>
          <DimensionLine
            from={t('cityPage.workshopPlace')}
            to={city.name[language]}
            total={
              city.freeDelivery
                ? undefined
                : t('cityPage.delivery.distanceAndTime', {
                    distance,
                    travelTime: city.travelTime,
                  })
            }
            segments={segments}
          />
        </DeliveryDrawing>
      </CityContainer>
    </CitySection>
  )
}
