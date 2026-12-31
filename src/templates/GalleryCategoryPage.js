import React, { useMemo, useState } from 'react'
import { graphql } from 'gatsby'
import { Link, useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import {
  CityContainer,
  CitySection,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
  TextLink,
} from 'components/Cities/styles'
import { ContactBlock } from 'components/Contact/ContactBlock'
import { getGalleryPhotos } from 'components/GalleryPage/galleryPhotos'
import { Layout } from 'components/Layout/Layout'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { HeroActions } from 'components/common/PageHero'
import { PageHeader } from 'components/common/PageHeader'
import { PhotoLightbox } from 'components/common/PhotoLightbox'
import { PhotoRows } from 'components/common/PhotoRows'
import { QuestionList } from 'components/common/QuestionList'
import { WEBSITE_URL } from 'consts/contactDetails'
import { detectLanguageForSEO } from 'utils/seoLanguageDetection'

// Import translations directly for Head component (hooks not available in Head)
import faqTranslationsPL from '../../locales/pl/faq.json'
import faqTranslationsEN from '../../locales/en/faq.json'
import seoTranslationsPL from '../../locales/pl/seo.json'
import seoTranslationsEN from '../../locales/en/seo.json'

// Map category id to seo.json key
const SEO_KEY_MAP = {
  gates: 'galleryGates',
  balustrades: 'galleryBalustrades',
  fences: 'galleryFences',
}

const SERVICE_PAGES = {
  gates: '/services/custom-gates/',
  balustrades: '/services/custom-railings/',
  fences: '/services/custom-fences/',
}

function GalleryCategoryPageTemplate({ data, pageContext: { category } }) {
  const { t } = useTranslation(['gallery', 'faq'])
  const [openPhoto, setOpenPhoto] = useState(null)

  const photos = useMemo(
    () => getGalleryPhotos(data.files.nodes, t),
    [data.files, t]
  )

  return (
    <Layout>
      <PageHeader
        title={t(`categoryPages.${category}.h1`)}
        lead={t(`categoryPages.${category}.intro`)}
      >
        <HeroActions>
          <CityCtaButton as={Link} to={SERVICE_PAGES[category]}>
            {t(`categoryPages.${category}.ctaService`)}
          </CityCtaButton>
          <TextLink to="/gallery/">{t('categoryPages.ctaGallery')}</TextLink>
        </HeroActions>
      </PageHeader>

      <CitySection style={{ paddingTop: 0 }}>
        <CityContainer>
          <PhotoRows photos={photos} onOpen={setOpenPhoto} eager={3} />
        </CityContainer>
      </CitySection>
      <PhotoLightbox
        photos={photos}
        index={openPhoto}
        onChange={setOpenPhoto}
      />

      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <SplitContainer>
          <CityTitle $mb="0">{t('faqHeading')}</CityTitle>
          <QuestionList
            items={t(`faq:galleryCategories.${category}`, {
              returnObjects: true,
            })}
          />
        </SplitContainer>
      </CitySection>

      <ContactBlock />
    </Layout>
  )
}

export function Head({ location, pageContext }) {
  const language = detectLanguageForSEO(pageContext, location)
  const { category } = pageContext

  const seoKey = SEO_KEY_MAP[category]
  const seoTranslations =
    language === 'en' ? seoTranslationsEN : seoTranslationsPL
  const seoData = seoTranslations[seoKey] || {}

  const faqTranslations =
    language === 'en' ? faqTranslationsEN : faqTranslationsPL
  const faqItems = faqTranslations.galleryCategories?.[category] || []

  return (
    <>
      <EnhancedSEO
        title={seoData.title || ''}
        description={seoData.description || ''}
        pathname={location.pathname}
        pageType="gallery"
        language={language}
        noindex={false}
      />
      <BreadcrumbSchema
        pathname={location.pathname}
        url={`${WEBSITE_URL}${location.pathname}`}
        language={language}
      />
      <FAQSchema
        faqData={faqItems}
        pathname={location.pathname}
        language={language}
      />
    </>
  )
}

export default GalleryCategoryPageTemplate

export const query = graphql`
  query GalleryCategoryQuery($language: String!, $photoPattern: String!) {
    files: allFile(
      filter: {
        sourceInstanceName: { eq: "images" }
        relativePath: { regex: $photoPattern }
      }
    ) {
      nodes {
        ...GalleryPhoto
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
