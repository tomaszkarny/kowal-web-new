import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { DimensionLine } from 'components/common/DimensionLine'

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

  return (
    <CitySection>
      <SplitContainer>
        <CityTitle $mb="0">
          {t('cityPage.delivery.title', { cityIn: city.nameIn[language] })}
        </CityTitle>
        <div>
          <CityText>{text}</CityText>
          <CityText>
            {t('cityPage.delivery.note')}{' '}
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
            label={t('cityPage.delivery.distance', {
              distance: city.distance,
              travelTime: city.travelTime,
            })}
          />
        </DeliveryDrawing>
      </CityContainer>
    </CitySection>
  )
}
