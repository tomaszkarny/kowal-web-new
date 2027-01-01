import React from 'react'
import { graphql } from 'gatsby'

import { LocalBusinessSchema } from 'components/Contact/LocalBusinessSchema/LocalBusinessSchema'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { HowToSchema } from 'components/SEO/HowToSchema'
import { ServiceSchema } from 'components/SEO/ServiceSchema'
import { FenceTypes } from 'components/Services/FenceSpans'
import { ServicePage } from 'components/Services/ServicePage'
import { WEBSITE_URL } from 'consts/contactDetails'

// Import translations directly for Head component (hooks not available in Head)
import servicesPL from '../../../locales/pl/services.json'
import servicesEN from '../../../locales/en/services.json'

function CustomFencesPage({ data, pageContext }) {
  return (
    <ServicePage
      service="fences"
      hero={data.hero}
      heroFocus="25%"
      photos={data.photos.nodes}
      guide={pageContext.guide}
      guidePhotos={data.guidePhotos.nodes}
      photoRows={[2, 2]}
    >
      <FenceTypes photos={data} />
    </ServicePage>
  )
}

export default CustomFencesPage

export function Head({ location, pageContext }) {
  const language = pageContext?.i18n?.language || 'pl'
  const isEnglish = language === 'en'

  return (
    <>
      <EnhancedSEO
        title={
          isEnglish
            ? 'Custom Wrought Iron Fences - Design & Installation | Karny'
            : 'Ogrodzenia Kute na Zamówienie - Projekt i Montaż | Karny'
        }
        description={
          isEnglish
            ? 'Custom wrought iron fences - design and professional installation. ✓ Classic, modern & decorative styles ✓ 5 year warranty ✓ Free quote ☎ +48 604 253 145'
            : 'Ogrodzenia kute na zamówienie - projekt i profesjonalny montaż. ✓ Klasyczne, nowoczesne, ozdobne ✓ 5 lat gwarancji ✓ Darmowa wycena ☎ 604 253 145'
        }
        pathname={location.pathname}
        pageType="service"
        language={language}
        noindex={false}
      />

      <ServiceSchema language={language} services={['fences']} />

      <LocalBusinessSchema language={language} />

      <HowToSchema language={language} schemaType="ordering" />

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
            name: isEnglish ? 'Custom Fences' : 'Ogrodzenia na Zamówienie',
            item: `${WEBSITE_URL}${location.pathname}`,
          },
        ]}
        pathname={location.pathname}
        language={language}
      />

      <FAQSchema
        faqData={
          isEnglish
            ? servicesEN.fences.faq.items
            : servicesPL.fences.faq.items
        }
        pathname={location.pathname}
        language={language}
      />
    </>
  )
}

export const query = graphql`
  query ($language: String!, $guideImages: [String]!) {
    hero: file(relativePath: { eq: "cities/hero-fences.png" }) {
      childImageSharp {
        ...PageHeroPhoto
      }
    }
    classic: file(relativePath: { eq: "gallery/fences/fences_9.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    modern: file(relativePath: { eq: "gallery/fences/fences_6.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    decorative: file(relativePath: { eq: "gallery/fences/fences_8.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    photos: allFile(
      filter: {
        relativePath: {
          in: [
            "gallery/fences/fences_2.JPG"
            "gallery/fences/fences_4.JPG"
            "gallery/fences/fences_5.JPG"
            "gallery/fences/fences_7.JPG"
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
