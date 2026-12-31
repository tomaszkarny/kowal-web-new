import React from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CitySection,
  CityText,
  CityTitle,
  SplitContainer,
  TextAnchor,
  TextLink,
} from 'components/Cities/styles'
import { ContactBlock } from 'components/Contact/ContactBlock'
import { PageHero } from 'components/common/PageHero'
import { GOOGLE_REVIEWS_URL } from 'consts/contactDetails'

import { Craft, PhotoSplit, PlaceLinks, Places } from './About.styles'
import { HeatFilm } from './HeatFilm'

export function About() {
  const { t } = useTranslation('about')

  const { hero, owner } = useStaticQuery(graphql`
    query AboutQuery {
      hero: file(relativePath: { eq: "workbench.png" }) {
        childImageSharp {
          ...PageHeroPhoto
        }
      }
      # The crop leaves out the scratched upper corner
      owner: file(relativePath: { eq: "zjd24.png" }) {
        childImageSharp {
          gatsbyImageData(
            width: 680
            aspectRatio: 1.9
            transformOptions: { cropFocus: SOUTH }
            sizes: "auto, (min-width: 769px) min(55vw, 650px), calc(100vw - 40px)"
            placeholder: BLURRED
            formats: [AUTO, WEBP, AVIF]
          )
        }
      }
    }
  `)

  return (
    <>
      <PageHero
        title={t('title')}
        lead={t('lead')}
        photo={hero}
        alt={t('heroAlt')}
        focus="75%"
      />

      <CitySection>
        <PhotoSplit>
          <GatsbyImage image={getImage(owner)} alt={t('owner.alt')} />
          <div>
            <CityTitle $mb="1rem">{t('owner.title')}</CityTitle>
            <CityText>{t('owner.text')}</CityText>
          </div>
        </PhotoSplit>
      </CitySection>

      <Craft>
        <SplitContainer>
          <div>
            <CityTitle $mb="1rem">{t('craft.title')}</CityTitle>
            <CityText>{t('craft.text')}</CityText>
          </div>
          <HeatFilm />
        </SplitContainer>
      </Craft>

      <CitySection>
        <SplitContainer>
          <CityTitle $mb="0">{t('places.title')}</CityTitle>
          <div>
            <Places>
              {t('places.items', { returnObjects: true }).map(place => (
                <li key={place}>{place}</li>
              ))}
            </Places>
            <PlaceLinks>
              <TextLink to="/gallery/">{t('places.gallery')}</TextLink>
              <TextAnchor
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('places.reviews')}
              </TextAnchor>
            </PlaceLinks>
          </div>
        </SplitContainer>
      </CitySection>

      <ContactBlock />
    </>
  )
}
