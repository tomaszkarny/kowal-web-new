import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { DistanceLadder } from 'components/Cities/DistanceLadder'
import { ContactBlock } from 'components/Contact/ContactBlock'
import { PageHero } from 'components/common/PageHero'

import {
  CitySection,
  CityContainer,
  CityText,
  CityTitle,
  FORGE_COLORS,
} from '../styles'

/**
 * Page with all cities that have a page of their own
 */
export function CitiesIndex({ cities, language, photo }) {
  const { t } = useTranslation('cities')

  return (
    <>
      <PageHero
        title={t('index.heading')}
        lead={t('index.lead')}
        photo={photo}
        alt={t('index.alt')}
        focus="52%"
      />
      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <CityContainer>
          <CityTitle>{t('index.distances')}</CityTitle>
          <DistanceLadder cities={cities} language={language} />
          <CityText style={{ marginTop: '2.5rem' }}>{t('index.note')}</CityText>
        </CityContainer>
      </CitySection>
      <ContactBlock />
    </>
  )
}
