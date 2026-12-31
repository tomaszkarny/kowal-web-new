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

function CustomGatesPage({ data }) {
  const { t } = useTranslation('services')

  return (
    <ServicePage
      service="gates"
      hero={data.hero}
      heroFocus="24%"
      photos={data.photos.nodes}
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
            ? [
                {
                  question: 'What dimensions can a double-leaf gate have?',
                  answer:
                    'We manufacture double-leaf gates with widths from 3 to 6 meters and heights from 1.5 to 2.5 meters. Each gate is custom made according to the client design and individual measurements.',
                },
                {
                  question: 'Can a wicket gate be added to a double-leaf gate?',
                  answer:
                    'Yes, we offer gate + wicket sets in matching style. The wicket can be built into the gate leaf or stand separately. We ensure consistent design across your entire fencing.',
                },
                {
                  question: 'What automation for double-leaf gates?',
                  answer:
                    'We install Nice, FAAC and BFT automation. For double-leaf gates we recommend arm or underground actuators. Automation provides convenience and safety in daily use.',
                },
                {
                  question: 'Double-leaf or sliding gates - which to choose?',
                  answer:
                    'Double-leaf gates are ideal for wider properties with space for opening the leaves. Sliding gates are better for narrow driveways. Double-leaf means classic elegance, sliding takes less space.',
                },
                {
                  question: 'How does the double-leaf gate ordering process work?',
                  answer:
                    'The process includes: consultation and measurements, design preparation, approval, workshop production (4–6 weeks), transport and professional installation. We offer free quotes.',
                },
                {
                  question: 'How does wrought iron gate installation work?',
                  answer:
                    'We provide comprehensive gate installation throughout Poland. Our installation team arrives on the scheduled date and professionally installs the gate with posts and automation. Standard gate installation takes 1-2 days. Installation cost is included in the price or set individually.',
                },
                {
                  question: 'How much does a custom wrought iron gate cost?',
                  answer:
                    'The price of a wrought iron gate depends on size, project complexity and chosen design. Each gate is individually priced. We offer free quotes after consultation and on-site measurements.',
                },
                {
                  question: 'How long does it take to make a wrought iron gate?',
                  answer:
                    'Standard completion time for a wrought iron gate is 4–6 weeks from design approval and deposit payment. For very large projects or during peak demand, the deadline may extend to 8–10 weeks. We inform clients of this in advance.',
                },
                {
                  question: 'Do you install gate automation?',
                  answer:
                    'Yes, we offer complete service - from design through gate manufacturing to installation with automation. We work with renowned manufacturers: Nice, FAAC, BFT.',
                },
                {
                  question: 'What wrought iron gate designs do you offer?',
                  answer:
                    'We offer a wide range of designs: classic, modern, Art Nouveau and custom designs. We can create a gate according to your design or propose our own solutions.',
                },
                {
                  question: 'Do wrought iron gates require maintenance?',
                  answer:
                    'Our gates are hot-dip galvanized and powder coated, which minimizes the need for maintenance. We recommend technical inspection once a year and refreshing the paint coating every 5-7 years.',
                },
              ]
            : [
                {
                  question: 'Jakie wymiary może mieć brama dwuskrzydłowa?',
                  answer:
                    'Wykonujemy bramy dwuskrzydłowe o szerokości od 3 do 6 metrów i wysokości od 1,5 do 2,5 metra. Każda brama jest wykonywana na wymiar indywidualny według projektu klienta.',
                },
                {
                  question: 'Czy można dodać furtkę do bramy dwuskrzydłowej?',
                  answer:
                    'Tak, oferujemy komplety brama + furtka w jednym stylu. Furtka może być wbudowana w skrzydło bramy lub stać osobno. Zapewniamy spójny design całego ogrodzenia.',
                },
                {
                  question: 'Jaka automatyka do bram dwuskrzydłowych?',
                  answer:
                    'Montujemy automatykę Nice, FAAC i BFT. Dla bram dwuskrzydłowych polecamy siłowniki ramionowe lub podziemne. Automatyka zapewnia wygodę i bezpieczeństwo użytkowania.',
                },
                {
                  question: 'Bramy dwuskrzydłowe czy przesuwne - co wybrać?',
                  answer:
                    'Bramy dwuskrzydłowe są idealne dla szerszych posesji z miejscem na otwarcie skrzydeł. Bramy przesuwne lepsze dla wąskich wjazdów. Dwuskrzydłowe to klasyczna elegancja, przesuwne zajmują mniej miejsca.',
                },
                {
                  question: 'Jak wygląda proces zamówienia bramy dwuskrzydłowej?',
                  answer:
                    'Proces obejmuje: konsultację i pomiary, przygotowanie projektu, akceptację, wykonanie w warsztacie (4–6 tygodni), transport i profesjonalny montaż. Oferujemy darmową wycenę.',
                },
                {
                  question: 'Jak wygląda montaż bram kutych?',
                  answer:
                    'Montaż bram kutych realizujemy kompleksowo w całej Polsce. Nasza ekipa montażowa przyjeżdża w umówionym terminie, wykonuje profesjonalną instalację bramy wraz z słupkami i automatyką. Montaż standardowej bramy trwa 1-2 dni. Koszt montażu jest wliczony w cenę lub ustalany indywidualnie.',
                },
                {
                  question: 'Ile kosztuje brama kuta na zamówienie?',
                  answer:
                    'Cena bramy kutej zależy od rozmiaru, złożoności projektu i wybranego wzornictwa. Każda brama jest indywidualnie wyceniana. Oferujemy darmową wycenę po konsultacji i pomiarach na miejscu.',
                },
                {
                  question: 'Jak długo trwa wykonanie bramy kutej?',
                  answer:
                    'Standardowy czas realizacji bramy kutej to 4–6 tygodni od zatwierdzenia projektu i wpłaty zaliczki. W przypadku bardzo rozbudowanych projektów lub spiętrzenia zamówień termin może się wydłużyć do 8–10 tygodni. Informujemy o tym z wyprzedzeniem.',
                },
                {
                  question: 'Czy montujecie automatykę do bram?',
                  answer:
                    'Tak, oferujemy kompleksową usługę - od projektu przez wykonanie bramy po montaż wraz z automatyką. Współpracujemy z renomowanymi producentami: Nice, FAAC, BFT.',
                },
                {
                  question: 'Jakie wzory bram kutych oferujecie?',
                  answer:
                    'Oferujemy szeroki wybór wzorów: klasyczne, nowoczesne, secesyjne oraz projekty indywidualne. Możemy wykonać bramę według Twojego projektu lub zaproponować własne rozwiązania.',
                },
                {
                  question: 'Czy bramy kute wymagają konserwacji?',
                  answer:
                    'Nasze bramy są cynkowane ogniowo i malowane proszkowo, co minimalizuje potrzebę konserwacji. Zalecamy przegląd techniczny raz w roku oraz odświeżenie powłoki lakierniczej co 5-7 lat.',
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
