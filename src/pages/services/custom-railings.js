import React from 'react'
import { graphql } from 'gatsby'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CityContainer,
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
} from 'components/Cities/styles'
import { LocalBusinessSchema } from 'components/Contact/LocalBusinessSchema/LocalBusinessSchema'
import { BreadcrumbSchema } from 'components/SEO/BreadcrumbSchema'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { FAQSchema } from 'components/SEO/FAQSchema'
import { HowToSchema } from 'components/SEO/HowToSchema'
import { ServiceSchema } from 'components/SEO/ServiceSchema'
import { RailingDrawing } from 'components/Services/RailingDrawing'
import { ServicePage } from 'components/Services/ServicePage'
import { PhotoTopics } from 'components/common/PhotoTopics'
import { WEBSITE_URL } from 'consts/contactDetails'

function CustomRailingsPage({ data }) {
  const { t } = useTranslation('services')

  return (
    <ServicePage
      service="railings"
      hero={data.hero}
      heroFocus="40%"
      photos={data.photos.nodes}
      photoRows={[3, 3, 3]}
    >
      <CitySection>
        <CityContainer>
          <CityTitle>{t('railings.types.title')}</CityTitle>
          <PhotoTopics
            headingLevel="h3"
            topics={['staircase', 'balcony', 'interior', 'exterior'].map(
              type => ({
                heading: t(`railings.types.${type}.title`),
                paragraphs: [t(`railings.types.${type}.text`)],
                photo: data[type],
                alt: t(`railings.types.${type}.alt`),
              })
            )}
          />
        </CityContainer>
      </CitySection>
      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <SplitContainer>
          <div>
            <CityTitle $mb="1rem">{t('railings.safety.title')}</CityTitle>
            <CityText>{t('railings.safety.text')}</CityText>
          </div>
          <RailingDrawing
            height={t('railings.safety.height')}
            gap={t('railings.safety.gap')}
            title={t('railings.safety.drawing')}
          />
        </SplitContainer>
      </CitySection>
    </ServicePage>
  )
}

export default CustomRailingsPage

export function Head({ location, pageContext }) {
  const language = pageContext?.i18n?.language || 'pl'
  const isEnglish = language === 'en'

  return (
    <>
      <EnhancedSEO
        title={
          isEnglish
            ? 'Custom Wrought Iron Railings - Interior & Exterior | Karny'
            : 'Balustrady Kute na Wymiar - Wewnętrzne i Zewnętrzne | Karny'
        }
        description={
          isEnglish
            ? 'Custom wrought iron railings - interior and exterior. ✓ Staircase, balcony & terrace railings ✓ Free quote ✓ 30 years experience ✓ Installation across Poland ☎ +48 604 253 145'
            : 'Balustrady kute na wymiar - wewnętrzne i zewnętrzne. ✓ Schodowe, balkonowe, tarasowe ✓ Darmowa wycena ✓ 30 lat doświadczenia ✓ Montaż w całej Polsce ☎ 604 253 145'
        }
        pathname={location.pathname}
        pageType="service"
        language={language}
        noindex={false}
      />

      <ServiceSchema language={language} services={['railings']} />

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
            name: isEnglish ? 'Custom Railings' : 'Balustrady na Zamówienie',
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
                  question: 'How much do custom wrought iron railings cost?',
                  answer:
                    'The price of custom railings depends on length, design complexity and installation location. Each railing is individually priced. We offer free quotes after consultation and on-site measurements.',
                },
                {
                  question: 'How long does it take to make custom railings?',
                  answer:
                    'Standard completion time is 4–6 weeks from design approval and deposit payment. For very large projects or during peak demand, the deadline may extend to 8–10 weeks. We inform clients of this in advance.',
                },
                {
                  question: 'Do you install railings throughout Poland?',
                  answer:
                    'Yes, we provide professional installation of all our railings. Our installation team operates throughout Poland.',
                },
                {
                  question: 'What railing styles do you offer?',
                  answer:
                    'We offer a wide range of styles: classic, modern, Art Nouveau, geometric, and custom designs. We create interior stair railings, exterior balcony railings, and terrace railings.',
                },
                {
                  question: 'Are wrought iron railings safe for children?',
                  answer:
                    'Yes, all our railings meet safety standards. We use appropriate spacing between balusters (max 12cm) and proper heights (min 110cm for stairs). We can also add additional child safety elements.',
                },
              ]
            : [
                {
                  question: 'Ile kosztuja balustrady kute na wymiar?',
                  answer:
                    'Cena balustrad kutych zalezy od dlugosci, zlozonosci wzoru i miejsca montazu. Kazda balustrada jest indywidualnie wyceniana. Oferujemy darmowa wycene po konsultacji i pomiarach na miejscu.',
                },
                {
                  question: 'Jak długo trwa wykonanie balustrady?',
                  answer:
                    'Standardowy czas realizacji to 4–6 tygodni od zatwierdzenia projektu i wpłaty zaliczki. W przypadku bardzo rozbudowanych projektów lub spiętrzenia zamówień termin może się wydłużyć do 8–10 tygodni. Informujemy o tym z wyprzedzeniem.',
                },
                {
                  question: 'Czy montujecie balustrady w calej Polsce?',
                  answer:
                    'Tak, zapewniamy profesjonalny montaz wszystkich naszych balustrad. Nasza ekipa montazowa dziala na terenie calej Polski.',
                },
                {
                  question: 'Jakie style balustrad oferujecie?',
                  answer:
                    'Oferujemy szeroki wybor stylow: klasyczne, nowoczesne, secesyjne, geometryczne oraz projekty indywidualne. Tworzymy balustrady wewnetrzne do schodow, zewnetrzne balkonowe i tarasowe.',
                },
                {
                  question: 'Czy balustrady kute sa bezpieczne dla dzieci?',
                  answer:
                    'Tak, wszystkie nasze balustrady spelniaja normy bezpieczenstwa. Stosujemy odpowiednie odstepy miedzy tralkami (max 12cm) i wlasciwe wysokosci (min 110cm dla schodow). Mozemy rowniez dodac dodatkowe elementy zabezpieczajace.',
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
    hero: file(relativePath: { eq: "gallery/balustrades/exterior/Balustrades_26.jpg" }) {
      childImageSharp {
        ...PageHeroPhoto
      }
    }
    staircase: file(relativePath: { eq: "gallery/balustrades/interior/interior_balustrades_6.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    balcony: file(relativePath: { eq: "gallery/balustrades/exterior/Balustrades_15.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    interior: file(relativePath: { eq: "gallery/balustrades/interior/interior_balustrades_7.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    exterior: file(relativePath: { eq: "gallery/balustrades/exterior/Balustrades_25.jpg" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    photos: allFile(
      filter: {
        relativePath: {
          in: [
            "gallery/balustrades/exterior/Balustrades_7.JPG"
            "gallery/balustrades/exterior/Balustrades_19.JPG"
            "gallery/balustrades/exterior/Balustrades_20.JPG"
            "gallery/balustrades/exterior/Balustrades_30.JPG"
            "gallery/balustrades/interior/interior_balustrades_1.JPG"
            "gallery/balustrades/interior/interior_balustrades_3.JPG"
            "gallery/balustrades/interior/interior_balustrades_5.jpg"
            "gallery/balustrades/interior/interior_balustrades_8.JPG"
            "gallery/balustrades/interior/interior_balustrades_13.jpg"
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
