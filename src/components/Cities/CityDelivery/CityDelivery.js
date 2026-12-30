import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'
import { FREE_DELIVERY_RADIUS } from 'utils/cityDistanceCalculator'

import { FORGE_COLORS, CitySection, CityContainer, CityTitle } from '../styles'
import {
  DeliveryText,
  MetricsGrid,
  Metric,
  DeliveryNote,
  QuoteLink,
} from './CityDelivery.styles'

export function CityDelivery({ city, language, text }) {
  const { t } = useTranslation('cities')

  const metrics = [
    {
      label: t('cityPage.delivery.distanceLabel'),
      value: t('cityPage.delivery.distance', { distance: city.distance }),
    },
    // Within the free radius a drive takes minutes, so the time says nothing
    !city.freeDelivery && {
      label: t('cityPage.delivery.travelTimeLabel'),
      value: t('cityPage.delivery.travelTime', {
        travelTime: city.travelTime[language],
      }),
    },
    {
      label: t('cityPage.delivery.costLabel'),
      value: city.freeDelivery
        ? t('cityPage.delivery.free')
        : t('cityPage.delivery.cost', { cost: city.deliveryCost }),
      highlight: true,
    },
  ].filter(Boolean)

  return (
    <CitySection $bg={FORGE_COLORS.white}>
      <CityContainer $maxWidth="800px">
        <CityTitle $mb="2rem">
          {t('cityPage.delivery.title', { cityIn: city.nameIn[language] })}
        </CityTitle>
        <DeliveryText>{text}</DeliveryText>
        <MetricsGrid>
          {metrics.map(({ label, value, highlight }) => (
            <Metric key={label} $highlight={highlight}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </Metric>
          ))}
        </MetricsGrid>
        <DeliveryNote>
          {t('cityPage.delivery.note', { radius: FREE_DELIVERY_RADIUS })}{' '}
          <QuoteLink to="/pricing/">
            {t('cityPage.delivery.quoteLink')}
          </QuoteLink>
        </DeliveryNote>
      </CityContainer>
    </CitySection>
  )
}
