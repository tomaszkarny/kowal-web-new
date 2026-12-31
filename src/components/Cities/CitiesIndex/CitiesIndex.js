import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { DistanceLadder } from 'components/Cities/DistanceLadder'
import { ContactBlock } from 'components/Contact/ContactBlock'
import { PageHero } from 'components/common/PageHero'
import { Steps } from 'components/common/Steps'
import { FREE_DELIVERY_RADIUS } from 'utils/cityDistanceCalculator'

import { CityContainer, CityText, CityTitle, SplitContainer } from '../styles'
import { AbroadSection, DistancesSection } from './CitiesIndex.styles'

const ABROAD_ANCHOR = 'abroad'

/**
 * How far the workshop delivers: cities that have a page of their own, the
 * whole country and other countries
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
      <DistancesSection>
        <CityContainer>
          <CityTitle>{t('index.distances')}</CityTitle>
          <DistanceLadder
            cities={cities}
            language={language}
            abroadHref={`#${ABROAD_ANCHOR}`}
          />
          <CityText style={{ marginTop: '2.5rem' }}>
            {t('index.note', { radius: FREE_DELIVERY_RADIUS })}
          </CityText>
        </CityContainer>
      </DistancesSection>
      <AbroadSection id={ABROAD_ANCHOR}>
        <SplitContainer>
          <CityTitle $mb="0">{t('index.abroadOrder.title')}</CityTitle>
          <Steps
            items={t('index.abroadOrder.steps', { returnObjects: true })}
          />
        </SplitContainer>
      </AbroadSection>
      <ContactBlock />
    </>
  )
}
