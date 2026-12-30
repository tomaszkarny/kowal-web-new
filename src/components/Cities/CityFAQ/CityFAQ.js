import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CitySection,
  CityContainer,
  CityTitle,
} from '../styles'
import {
  FAQItem,
  Question,
  Answer,
} from './CityFAQ.styles'

export function CityFAQ({ items }) {
  const { t } = useTranslation('cities')

  return (
    <CitySection>
      <CityContainer $maxWidth="800px">
        <CityTitle $mb="2rem">{t('cityPage.faq.title')}</CityTitle>
        {items.map(({ question, answer }) => (
          <FAQItem key={question}>
            <Question>{question}</Question>
            <Answer>{answer}</Answer>
          </FAQItem>
        ))}
      </CityContainer>
    </CitySection>
  )
}
