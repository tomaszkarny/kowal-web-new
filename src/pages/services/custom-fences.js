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

function CustomFencesPage({ data }) {
  return (
    <ServicePage
      service="fences"
      hero={data.hero}
      heroFocus="25%"
      photos={data.photos.nodes}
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
            ? [
                {
                  question: 'How much do custom fences cost?',
                  answer:
                    'The price of custom fences depends on length, height and design complexity. Each fence is individually priced. We offer free quotes after consultation and on-site measurements.',
                },
                {
                  question: 'How long does it take to make a custom fence?',
                  answer:
                    'Standard completion time is 4–6 weeks from design approval and deposit payment. For very large projects or during peak demand, the deadline may extend to 8–10 weeks. We inform clients of this in advance.',
                },
                {
                  question: 'Do you offer fence installation?',
                  answer:
                    'Yes, we provide professional installation of all our fences. Our installation team operates throughout Poland.',
                },
                {
                  question: 'What fence designs are available?',
                  answer:
                    'We offer a wide range of designs: classic, modern, Art Nouveau, geometric, and custom designs according to your ideas.',
                },
                {
                  question: 'Are the fences protected against corrosion?',
                  answer:
                    'All our fences are hot-dip galvanized and powder coated, providing corrosion protection for many years. We provide a 5-year warranty.',
                },
              ]
            : [
                {
                  question: 'Ile kosztują ogrodzenia na zamówienie?',
                  answer:
                    'Cena ogrodzeń na zamówienie zależy od długości, wysokości i złożoności wzoru. Każde ogrodzenie jest indywidualnie wyceniane. Oferujemy darmową wycenę po konsultacji i pomiarach na miejscu.',
                },
                {
                  question: 'Jak długo trwa wykonanie ogrodzenia na zamówienie?',
                  answer:
                    'Standardowy czas realizacji to 4–6 tygodni od zatwierdzenia projektu i wpłaty zaliczki. W przypadku bardzo rozbudowanych projektów lub spiętrzenia zamówień termin może się wydłużyć do 8–10 tygodni. Informujemy o tym z wyprzedzeniem.',
                },
                {
                  question: 'Czy oferujecie montaż ogrodzeń?',
                  answer:
                    'Tak, zapewniamy profesjonalny montaż wszystkich naszych ogrodzeń. Nasza ekipa montażowa działa na terenie całej Polski.',
                },
                {
                  question: 'Jakie wzory ogrodzeń są dostępne?',
                  answer:
                    'Oferujemy szeroki wybór wzorów: klasyczne, nowoczesne, secesyjne, geometryczne oraz projekty indywidualne według Państwa pomysłu.',
                },
                {
                  question: 'Czy ogrodzenia są zabezpieczone przed korozją?',
                  answer:
                    'Wszystkie nasze ogrodzenia są cynkowane ogniowo i malowane proszkowo, co zapewnia ochronę przed korozją na wiele lat. Udzielamy 5-letniej gwarancji.',
                },
              ]
        }
        pathname={location.pathname}
        language={language}
      />
    </>
  )
}

export const query = graphql`
  query ($language: String!) {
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
