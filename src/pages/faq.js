import React from 'react'
import { graphql } from 'gatsby'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityContainer, CitySection } from 'components/Cities/styles'
import { ContactBlock } from 'components/Contact/ContactBlock'
import { LocalBusinessSchema } from 'components/Contact/LocalBusinessSchema'
import { Layout } from 'components/Layout/Layout'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { PageSEO } from 'components/SEO/EnhancedSEO'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { PageHeader } from 'components/common/PageHeader'
import { QuestionList } from 'components/common/QuestionList'

// Import translations directly for Head component (hooks not available in Head)
import seoTranslationsPL from '../../locales/pl/seo.json'
import seoTranslationsEN from '../../locales/en/seo.json'

function FAQPage() {
  const { t } = useTranslation(['gallery', 'seo'])

  return (
    <Layout>
      <PageHeader title={t('faqHeading')} />
      <CitySection style={{ paddingTop: 0 }}>
        <CityContainer>
          <QuestionList
            wide
            headingLevel="h2"
            items={t('seo:faq.items', { returnObjects: true })}
          />
        </CityContainer>
      </CitySection>
      <ContactBlock />
    </Layout>
  )
}

export default FAQPage

export function Head({ location, pageContext }) {
  const language = pageContext?.language || 'pl'
  
  return (
    <>
      <PageSEO
        title={language === 'pl' ? 'Najczęściej zadawane pytania - FAQ' : 'Frequently Asked Questions - FAQ'}
        description={language === 'pl' 
          ? 'Odpowiedzi na najczęściej zadawane pytania o kowalstwo artystyczne, bramy kute, balustrady i ogrodzenia. Wycena, terminy realizacji, montaż.'
          : 'Answers to frequently asked questions about artistic blacksmithing, wrought iron gates, railings and fences. Quotes, lead times, installation.'}
        pageType="faq"
        pathname={location.pathname}
        language={language}
      />
      <FAQSchema
        faqData={(language === 'pl' ? seoTranslationsPL : seoTranslationsEN).faq?.items || []}
        language={language}
        pathname={location.pathname}
      />
      <LocalBusinessSchema language={language} />
      <BreadcrumbSchema 
        pathname={location.pathname}
        language={language}
      />
    </>
  )
}

export const query = graphql`
  query ($language: String!) {
    locales: allLocale(filter: {language: {eq: $language}}) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`
