import React from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { ForgedCrest } from 'components/Home/ForgedCrest/ForgedCrest'
import { CityText, CityTitle, TextLink } from 'components/Cities/styles'

import {
  OfferSection,
  CrestFrame,
  Leaves,
  Leaf,
  OtherWork,
} from './Offer.styles'

const LEAVES = [
  { key: 'gates', to: '/services/custom-gates/' },
  { key: 'railings', to: '/services/custom-railings/' },
  { key: 'fences', to: '/services/custom-fences/' },
]

/**
 * The offer drawn as a gate: forged crest on top, three leaves below
 */
export function Offer() {
  const { t } = useTranslation('common')
  const photos = useStaticQuery(graphql`
    query OfferPhotos {
      gates: file(relativePath: { eq: "gallery/gates/gate_1.JPG" }) {
        ...OfferPhoto
      }
      railings: file(
        relativePath: { eq: "gallery/balustrades/exterior/Balustrades_7.JPG" }
      ) {
        ...OfferPhoto
      }
      fences: file(relativePath: { eq: "gallery/fences/fences_4.JPG" }) {
        ...OfferPhoto
      }
      other: file(
        relativePath: {
          eq: "gallery/decorative_elements/decorative_elements_3.jpg"
        }
      ) {
        childImageSharp {
          gatsbyImageData(
            width: 680
            aspectRatio: 1.5
            sizes: "auto, (min-width: 769px) min(55vw, 650px), calc(100vw - 40px)"
          )
        }
      }
    }
  `)

  return (
    <OfferSection>
      <CrestFrame>
        <ForgedCrest />
      </CrestFrame>
      <Leaves>
        {LEAVES.map(({ key, to }) => (
          <Leaf key={key}>
            <GatsbyImage
              image={getImage(photos[key])}
              alt={t(`offer.${key}.alt`)}
            />
            <CityTitle $mb="0.5rem">{t(`offer.${key}.title`)}</CityTitle>
            <CityText>{t(`offer.${key}.text`)}</CityText>
            <TextLink to={to}>{t(`offer.${key}.link`)}</TextLink>
          </Leaf>
        ))}
      </Leaves>
      <OtherWork>
        <GatsbyImage
          image={getImage(photos.other)}
          alt={t('offer.other.alt')}
        />
        <div>
          <CityTitle $mb="1rem">{t('offer.other.title')}</CityTitle>
          <CityText>{t('offer.other.text')}</CityText>
          <TextLink to="/gallery/">{t('offer.other.link')}</TextLink>
        </div>
      </OtherWork>
    </OfferSection>
  )
}

export const offerPhotoFragment = graphql`
  fragment OfferPhoto on File {
    childImageSharp {
      gatsbyImageData(
        width: 680
        aspectRatio: 1.25
        sizes: "auto, (min-width: 769px) min(30vw, 350px), calc(100vw - 40px)"
      )
    }
  }
`
