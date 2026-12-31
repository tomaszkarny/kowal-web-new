import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'
import { graphql } from 'gatsby'

import { CityCtaButton } from 'components/Cities/CtaButton'
import {
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
  TextAnchor,
} from 'components/Cities/styles'
import { ContactBlock, CONTACT_ANCHOR } from 'components/Contact/ContactBlock'
import { LocalBusinessSchema } from 'components/Contact/LocalBusinessSchema'
import { Layout } from 'components/Layout/Layout'
import { MeasuredPhoto } from 'components/Quote/MeasuredPhoto'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { PageSEO } from 'components/SEO/EnhancedSEO'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { FactList } from 'components/common/FactList'
import { HeroActions } from 'components/common/PageHero'
import { HeroLead, HeroTitle } from 'components/common/PageHero/PageHero.styles'
import { QuestionList } from 'components/common/QuestionList'
import { Steps } from 'components/common/Steps'
import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'

// Import translations directly for Head component (hooks not available in Head)
import cennikTranslationsPL from '../../locales/pl/cennik.json'
import cennikTranslationsEN from '../../locales/en/cennik.json'
import seoTranslationsPL from '../../locales/pl/seo.json'
import seoTranslationsEN from '../../locales/en/seo.json'

function QuotePage({ data }) {
  const { t } = useTranslation('cennik')
  const list = key => t(key, { returnObjects: true })

  return (
    <Layout>
      <CitySection>
        <SplitContainer>
          <div>
            <HeroTitle>{t('h1')}</HeroTitle>
            <HeroLead>{t('intro')}</HeroLead>
            <HeroActions>
              <CityCtaButton as="a" href={`#${CONTACT_ANCHOR}`}>
                {t('cta.button')}
              </CityCtaButton>
              <TextAnchor href={PHONE_LINK}>
                {PHONE_NUMBER}
              </TextAnchor>
            </HeroActions>
          </div>
          <MeasuredPhoto
            photo={data.photo}
            alt={t('figure.alt')}
            width={t('figure.width')}
            height={t('figure.height')}
            caption={t('figure.caption')}
          />
        </SplitContainer>
      </CitySection>

      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <SplitContainer>
          <CityTitle $mb="0">{t('process.title')}</CityTitle>
          <Steps items={list('process.items')} />
        </SplitContainer>
      </CitySection>

      <CitySection>
        <SplitContainer>
          <CityTitle $mb="0">{t('why.title')}</CityTitle>
          <CityText>{t('why.text')}</CityText>
        </SplitContainer>
      </CitySection>

      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <SplitContainer>
          <CityTitle $mb="0">{t('factors.title')}</CityTitle>
          <FactList items={list('factors.items')} />
        </SplitContainer>
      </CitySection>

      <CitySection>
        <SplitContainer>
          <CityTitle $mb="0">{t('faq.title')}</CityTitle>
          <QuestionList items={list('faq.items')} />
        </SplitContainer>
      </CitySection>

      <ContactBlock text={t('cta.text')} />
    </Layout>
  )
}

export default QuotePage

export function Head({ location, pageContext }) {
  const language = pageContext?.i18n?.language || pageContext?.language || 'pl'
  const translations =
    language === 'pl' ? cennikTranslationsPL : cennikTranslationsEN

  const { title: seoTitle, description: seoDescription } = (
    language === 'pl' ? seoTranslationsPL : seoTranslationsEN
  ).cennik

  return (
    <>
      <PageSEO
        title={seoTitle}
        description={seoDescription}
        pageType="other"
        pathname={location.pathname}
        language={language}
      />
      <FAQSchema
        faqData={translations.faq?.items || []}
        language={language}
        pathname={location.pathname}
      />
      <LocalBusinessSchema language={language} />
      <BreadcrumbSchema pathname={location.pathname} language={language} />
    </>
  )
}

export const query = graphql`
  query ($language: String!) {
    photo: file(relativePath: { eq: "gallery/fences/fences_8.JPG" }) {
      childImageSharp {
        gatsbyImageData(
          width: 680
          sizes: "(min-width: 769px) min(52vw, 610px), calc(100vw - 88px)"
          placeholder: BLURRED
          formats: [AUTO, WEBP, AVIF]
        )
      }
    }
    locales: allLocale(filter: { language: { eq: $language } }) {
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
