import React from 'react'
import { graphql } from 'gatsby'

import { Layout } from 'components/Layout/Layout'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { CitiesIndex } from 'components/Cities/CitiesIndex'

import { WEBSITE_URL } from 'consts/contactDetails'
import { buildLanguagePath } from 'consts/languageConfig'
import citiesData from 'data/cities'
import cityCalculatorUtils from 'utils/cityDistanceCalculator'
import { getCityPath } from 'utils/cityUtils'

const cities = cityCalculatorUtils.processAllCities(citiesData.CITIES)

function CitiesPage({ data, pageContext }) {
  return (
    <Layout>
      <CitiesIndex
        cities={cities}
        language={pageContext.language}
        photo={data.photo}
      />
    </Layout>
  )
}

export function Head({ location, pageContext }) {
  // Detect language from path or pageContext
  const language = pageContext?.language || (location.pathname.startsWith('/en/') ? 'en' : 'pl')
  
  // Dynamic translations for Head component
  const title = language === 'pl' 
    ? 'Bramy kute: transport w Polsce i za granicę'
    : 'Wrought Iron Delivered in Poland and Abroad'
    
  const description = language === 'pl'
    ? 'Bramy, balustrady i ogrodzenia kute na zamówienie, z całej Polski i z zagranicy. W kraju transport i montaż, do innych krajów dostawa pod wskazany adres.'
    : 'Wrought iron gates, railings and fences made to order for customers across Poland and abroad. Delivery and installation in Poland, delivery to other countries.'
  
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
      "item": `${WEBSITE_URL}${location.pathname}`
    }
  ]

  return (
    <>
      <EnhancedSEO
        title={title}
        description={description}
        pathname={location.pathname}
        pageType="cities"
        language={language}
        noindex={false}
      />
      
      <BreadcrumbSchema 
        breadcrumbs={breadcrumbs}
        pathname={location.pathname}
        language={language}
      />
      
      {/* CollectionPage Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": language === 'pl' ? "Kowalstwo Karny – transport w całej Polsce i za granicę" : "Karny Blacksmithing – delivery in Poland and abroad",
          "description": description,
          "url": `${WEBSITE_URL}${location.pathname}`,
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbs
          },
          "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": cities.length,
            "itemListElement": cities.map((city, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "url": `${WEBSITE_URL}${buildLanguagePath(getCityPath(city), language)}`,
              "name": city.name[language],
              "item": {
                "@type": "City",
                "name": city.name[language],
                "description": language === 'pl' 
                  ? `Bramy, balustrady i ogrodzenia kute w ${city.nameIn.pl} (${city.region.pl}). Ok. ${city.distance} km od naszego warsztatu.`
                  : `Wrought iron gates, railings and fences in ${city.nameIn.en} (${city.region.en}). About ${city.distance} km from our workshop.`,
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": city.coordinates.lat,
                  "longitude": city.coordinates.lng
                },
                "containedInPlace": {
                  "@type": "AdministrativeArea",
                  "name": city.region[language]
                }
              }
            }))
          }
        })}
      </script>
    </>
  )
}

export default CitiesPage

export const query = graphql`
  query($language: String!) {
    photo: file(relativePath: { eq: "cities/cities-hero-balcony.png" }) {
      childImageSharp {
        ...PageHeroPhoto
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
