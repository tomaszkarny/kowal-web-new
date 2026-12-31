import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
  TextLink,
  TextLinks,
} from 'components/Cities/styles'

/**
 * How the workshop works, in plain sentences
 */
export function Workshop() {
  const { t } = useTranslation('common')

  return (
    <CitySection $bg={FORGE_COLORS.sectionBg}>
      <SplitContainer>
        <CityTitle $mb="0">{t('workshop.title')}</CityTitle>
        <div>
          <CityText>{t('workshop.experience')}</CityText>
          <CityText>{t('workshop.project')}</CityText>
          <CityText>{t('workshop.finish')}</CityText>
          <CityText>{t('workshop.delivery')}</CityText>
          <TextLinks>
            <TextLink to="/pricing/">{t('workshop.quoteLink')}</TextLink>
            <TextLink to="/cities/">{t('workshop.deliveryLink')}</TextLink>
          </TextLinks>
        </div>
      </SplitContainer>
    </CitySection>
  )
}
