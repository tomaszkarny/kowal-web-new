import React from 'react'
import { graphql } from 'gatsby'

import { Layout } from 'components/Layout/Layout'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { ServiceSchema } from 'components/SEO/ServiceSchema'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { LocalBusinessSchema } from 'components/Contact/LocalBusinessSchema/LocalBusinessSchema'
import { CityHero } from 'components/Cities/CityHero'
import { CityIntro } from 'components/Cities/CityIntro'
import { CityTopics } from 'components/Cities/CityTopics'
import { CityDelivery } from 'components/Cities/CityDelivery'
import { CityFAQ } from 'components/Cities/CityFAQ'
import { CityContact } from 'components/Cities/CityContact'
import { RelatedCities } from 'components/Cities/RelatedCities'
import { WEBSITE_URL } from 'consts/contactDetails'
import citiesData from 'data/cities'

const cities = citiesData.CITIES || citiesData.default || citiesData

/**
 * Template dla stron miast
 * Tworzone dynamicznie w gatsby-node.js, teksty w src/data/cityContent
 */
function CityPageTemplate({ data, pageContext, location }) {
  const { city, content, language } = pageContext

  return (
    <Layout>
      <CityHero
        city={city}
        language={language}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        photo={data.heroPhoto}
      />
      <CityIntro
        heading={content.intro.heading}
        paragraphs={content.intro.paragraphs}
      />
      <CityTopics topics={content.topics} photos={data.topicPhotos.nodes} />
      <CityDelivery city={city} language={language} text={content.delivery} />
      <CityFAQ items={content.faq} />
      <CityContact pathname={location.pathname} />
      <RelatedCities
        currentCity={city}
        allCities={cities}
        pathname={location.pathname}
      />
    </Layout>
  )
}

/**
 * Head component for SEO
 */
export function Head({ pageContext, location }) {
  const { city, content, language } = pageContext

  // Breadcrumbs
  const breadcrumbs = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": language === 'pl' ? "Strona główna" : "Home",
      "item": language === 'pl' ? WEBSITE_URL : `${WEBSITE_URL}/en`
    },
    {
      "@type": "ListItem", 
      "position": 2,
      "name": language === 'pl' ? "Miasta" : "Cities",
      "item": language === 'pl' ? `${WEBSITE_URL}/cities/` : `${WEBSITE_URL}/en/cities/`
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": city.name[language],
      "item": `${WEBSITE_URL}${location.pathname}`
    }
  ]
  
  return (
    <>
      <EnhancedSEO
        title={content.seo.title}
        description={content.seo.description}
        pathname={location.pathname}
        pageType="city"
        language={language}
        noindex={false}
      />
      
      {/* Meta tags for local SEO */}
      <meta property="place:location:latitude" content={city.coordinates.lat.toString()} />
      <meta property="place:location:longitude" content={city.coordinates.lng.toString()} />
      <meta property="business:contact_data:locality" content={city.name[language]} />
      <meta property="business:contact_data:region" content={city.region[language]} />
      <meta property="business:contact_data:country_name" content={language === 'pl' ? 'Polska' : 'Poland'} />
      
      {/* Additional geo meta tags for better local SEO */}
      <meta name="geo.region" content="PL" />
      <meta name="geo.placename" content={city.name[language]} />
      <meta name="geo.position" content={`${city.coordinates.lat};${city.coordinates.lng}`} />
      <meta name="ICBM" content={`${city.coordinates.lat}, ${city.coordinates.lng}`} />
      
      {/* Mobile optimization */}
      <meta name="theme-color" content="#B8860B" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      
      {/* Local Business Schema */}
      <LocalBusinessSchema language={language} pathname={location.pathname} />

      {/* FAQ Schema */}
      <FAQSchema
        faqData={content.faq}
        pathname={location.pathname}
        language={language}
      />

      {/* Breadcrumb Schema */}
      <BreadcrumbSchema 
        breadcrumbs={breadcrumbs}
        pathname={location.pathname}
        language={language}
      />
      
      {/* Service Schema */}
      <ServiceSchema language={language} cityName={city.name[language]} />
    </>
  )
}

export default CityPageTemplate

// Zdjęcia do treści miasta + dane i18n
export const query = graphql`
  query($language: String!, $heroImage: String!, $topicImages: [String!]!) {
    heroPhoto: file(
      sourceInstanceName: { eq: "images" }
      relativePath: { eq: $heroImage }
    ) {
      childImageSharp {
        gatsbyImageData(
          width: 1920
          height: 800
          placeholder: BLURRED
          formats: [AUTO, WEBP, AVIF]
          quality: 85
          avifOptions: { quality: 60 }
          transformOptions: { cropFocus: CENTER, fit: COVER }
        )
      }
    }
    topicPhotos: allFile(
      filter: {
        sourceInstanceName: { eq: "images" }
        relativePath: { in: $topicImages }
      }
    ) {
      nodes {
        relativePath
        childImageSharp {
          gatsbyImageData(
            width: 640
            aspectRatio: 1.333
            sizes: "(min-width: 769px) min(50vw, 568px), calc(100vw - 48px)"
            placeholder: BLURRED
            formats: [AUTO, WEBP, AVIF]
            avifOptions: { quality: 60 }
          )
        }
      }
    }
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