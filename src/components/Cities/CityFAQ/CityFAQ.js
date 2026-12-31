import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { QuestionList } from 'components/common/QuestionList'
import { CitySection, SplitContainer, CityTitle, FORGE_COLORS } from '../styles'

export function CityFAQ({ items }) {
  const { t } = useTranslation('cities')

  return (
    <CitySection $bg={FORGE_COLORS.sectionBg}>
      <SplitContainer>
        <CityTitle $mb="0">{t('cityPage.faq.title')}</CityTitle>
        <QuestionList items={items} />
      </SplitContainer>
    </CitySection>
  )
}
