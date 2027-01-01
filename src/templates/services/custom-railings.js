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
import { FactList } from 'components/common/FactList'
import { PhotoTopics } from 'components/common/PhotoTopics'
import { WEBSITE_URL } from 'consts/contactDetails'

// Import translations directly for Head component (hooks not available in Head)
import servicesPL from '../../../locales/pl/services.json'
import servicesEN from '../../../locales/en/services.json'

// Types of railings with the groups of photos that show them in the gallery
const GALLERY_GROUPS = {
  staircase: 'stairs',
  balcony: 'balconies',
  interior: 'mezzanines',
  exterior: 'outdoor',
}

function CustomRailingsPage({ data, pageContext }) {
  const { t } = useTranslation('services')

  return (
    <ServicePage
      service="railings"
      hero={data.hero}
      heroFocus="40%"
      photos={data.photos.nodes}
      guide={pageContext.guide}
      guidePhotos={data.guidePhotos.nodes}
      photoRows={[3, 3, 3]}
    >
      <CitySection>
        <CityContainer>
          <CityTitle>{t('railings.types.title')}</CityTitle>
          <PhotoTopics
            headingLevel="h3"
            topics={Object.entries(GALLERY_GROUPS).map(([type, group]) => ({
              heading: t(`railings.types.${type}.title`),
              paragraphs: [t(`railings.types.${type}.text`)],
              photo: data[type],
              alt: t(`railings.types.${type}.alt`),
              links: [
                {
                  to: `/gallery/wrought-iron-railings/#${group}`,
                  label: t(`railings.types.${type}.link`),
                },
              ],
            }))}
          />
        </CityContainer>
      </CitySection>
      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <SplitContainer>
          <div>
            <CityTitle $mb="1rem">{t('railings.safety.title')}</CityTitle>
            <CityText>{t('railings.safety.text')}</CityText>
            <FactList
              items={t('railings.safety.facts', { returnObjects: true })}
            />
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
            ? servicesEN.railings.faq.items
            : servicesPL.railings.faq.items
        }
        pathname={location.pathname}
        language={language}
      />
    </>
  )
}

export const query = graphql`
  query ($language: String!, $guideImages: [String]!) {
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
    exterior: file(relativePath: { eq: "gallery/balustrades/exterior/Balustrades_19.JPG" }) {
      childImageSharp {
        ...TopicPhoto
      }
    }
    photos: allFile(
      filter: {
        relativePath: {
          in: [
            "gallery/balustrades/exterior/Balustrades_7.JPG"
            "gallery/balustrades/exterior/Balustrades_20.JPG"
            "gallery/balustrades/exterior/Balustrades_25.jpg"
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
