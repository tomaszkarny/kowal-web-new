import React from 'react'
import { graphql } from 'gatsby'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityContainer, CitySection, CityTitle } from 'components/Cities/styles'
import { LocalBusinessSchema } from 'components/Contact/LocalBusinessSchema/LocalBusinessSchema'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { HowToSchema } from 'components/SEO/HowToSchema'
import { ServiceSchema } from 'components/SEO/ServiceSchema'
import { GateTypes } from 'components/Services/GatePlans'
import { ServicePage } from 'components/Services/ServicePage'
import { PhotoTopics } from 'components/common/PhotoTopics'
import { WEBSITE_URL } from 'consts/contactDetails'

// Import translations directly for Head component (hooks not available in Head)
import servicesPL from '../../../locales/pl/services.json'
import servicesEN from '../../../locales/en/services.json'

// Styles with a group of their own in the gallery
const GALLERY_GROUPS = { modern: 'modern', artNouveau: 'floral' }

function CustomGatesPage({ data, pageContext }) {
  const { t } = useTranslation('services')

  return (
    <ServicePage
      service="gates"
      hero={data.hero}
      heroFocus="24%"
      photos={data.photos.nodes}
      guide={pageContext.guide}
      guidePhotos={data.guidePhotos.nodes}
      photoRows={[2, 4]}
      hasProcess={false}
    >
      <GateTypes />
      <CitySection>
        <CityContainer>
          <CityTitle>{t('gates.styles.title')}</CityTitle>
          <PhotoTopics
            headingLevel="h3"
            topics={['classic', 'modern', 'artNouveau'].map(style => ({
              heading: t(`gates.styles.${style}.title`),
              paragraphs: [t(`gates.styles.${style}.text`)],
              photo: data[style],
              alt: t(`gates.styles.${style}.alt`),
              links: GALLERY_GROUPS[style] && [
                {
                  to: `/gallery/wrought-iron-gates/#${GALLERY_GROUPS[style]}`,
                  label: t(`gates.styles.${style}.link`),
                },
              ],
            }))}
          />
        </CityContainer>
      </CitySection>
    </ServicePage>
  )
}

export default CustomGatesPage

export function Head({ location, pageContext }) {
  const language = pageContext?.i18n?.language || 'pl'
  const isEnglish = language === 'en'

  return (
    <>
      <EnhancedSEO
        title={
          isEnglish
            ? 'Custom Wrought Iron Gates - Installation Across Poland | Kowal Karny'
            : 'Bramy Kute na Zamówienie - Montaż w Całej Polsce | Kowal Karny'
        }
        description={
          isEnglish
            ? 'Custom wrought iron gates with professional installation across Poland. ✓ Double-leaf & sliding gates ✓ Nice/FAAC automation ✓ 5 year warranty ✓ Free quote ☎ +48 604 253 145'
            : 'Montaż bram kutych w całej Polsce. Bramy dwuskrzydłowe i przesuwne na zamówienie ✓ Automatyka Nice/FAAC ✓ 5 lat gwarancji ✓ Darmowa wycena ☎ 604 253 145'
        }
        pathname={location.pathname}
        pageType="service"
        language={language}
        noindex={false}
      />

      <ServiceSchema language={language} services={['gates']} />

      <LocalBusinessSchema language={language} />

      <BreadcrumbSchema
        breadcrumbs={[
          {
            '@type': 'ListItem',
            position: 1,
            name: isEnglish ? 'Home' : 'Strona główna',
            item: isEnglish ? `${WEBSITE_URL}/en/` : WEBSITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEnglish
              ? 'Gate Installation & Custom Gates'
              : 'Montaż Bram Kutych',
            item: `${WEBSITE_URL}${location.pathname}`,
          },
        ]}
        pathname={location.pathname}
        language={language}
      />

      <HowToSchema language={language} schemaType="ordering" />

      <FAQSchema
        faqData={
          isEnglish
            ? servicesEN.gates.faq.items
            : servicesPL.gates.faq.items
        }
        pathname={location.pathname}
        language={language}
      />
    </>
  )
}

export const query = graphql`
  query ($language: String!, $guideImages: [String]!) {
    hero: file(relativePath: { eq: "cities/hero-gates.png" }) {
      childImageSharp {
        ...PageHeroPhoto
      }
    }
    classic: file(relativePath: { eq: "gallery/gates/gate_9.jpg" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    modern: file(relativePath: { eq: "gallery/gates/gate_5.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    artNouveau: file(relativePath: { eq: "gallery/gates/gate_1.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    photos: allFile(
      filter: {
        relativePath: {
          in: [
            "gallery/gates/gate_3.JPG"
            "gallery/gates/gate_2.jpg"
            "gallery/gates/gate_4.JPG"
            "gallery/gates/gate_6.JPG"
            "gallery/gates/gate_7.JPG"
            "gallery/gates/gate_8.JPG"
          ]
        }
      }
      sort: { name: ASC }
    ) {
      nodes {
        ...GalleryPhoto
      }
    }
    guidePhotos: allFile(
      filter: {
        sourceInstanceName: { eq: "images" }
        relativePath: { in: $guideImages }
      }
    ) {
      nodes {
        relativePath
        childImageSharp {
          ...TopicPhoto
        }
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
