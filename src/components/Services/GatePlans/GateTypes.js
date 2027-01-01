import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CityContainer,
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  TextLink,
} from 'components/Cities/styles'

import { GatePlan } from './GatePlan'
import { Types, TypeTitle, TypeFacts } from './GateTypes.styles'

const PHOTOS = {
  doubleLeaf: '/gallery/wrought-iron-gates/#double-leaf',
  sliding: '/gallery/wrought-iron-gates/#sliding',
}

/** Double-leaf and sliding gates side by side */
export function GateTypes() {
  const { t } = useTranslation('services')

  return (
    <CitySection $bg={FORGE_COLORS.sectionBg}>
      <CityContainer>
        <CityTitle $mb="1rem">{t('gates.types.title')}</CityTitle>
        <CityText>{t('gates.types.lead')}</CityText>
        <Types>
          {Object.entries(PHOTOS).map(([type, photos]) => (
            <div key={type}>
              <GatePlan type={type} />
              <TypeTitle as="h3">{t(`gates.types.${type}.title`)}</TypeTitle>
              <CityText>{t(`gates.types.${type}.text`)}</CityText>
              <TypeFacts
                items={t(`gates.types.${type}.facts`, { returnObjects: true })}
              />
              <CityText>
                <TextLink to={photos}>{t(`gates.types.${type}.link`)}</TextLink>
              </CityText>
            </div>
          ))}
        </Types>
      </CityContainer>
    </CitySection>
  )
}
