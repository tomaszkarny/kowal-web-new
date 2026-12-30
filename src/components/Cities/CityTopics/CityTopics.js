import React from 'react'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CitySection, CityContainer } from '../styles'
import {
  TopicCard,
  TopicPhoto,
  TopicBody,
  TopicTitle,
  TopicText,
  TopicLinks,
  TopicLink,
} from './CityTopics.styles'

// Pages a topic can point to, used by `links` in src/data/cityContent
const LINK_PATHS = {
  gatesOffer: '/services/custom-gates/',
  gatesGallery: '/gallery/wrought-iron-gates/',
  railingsOffer: '/services/custom-railings/',
  railingsGallery: '/gallery/wrought-iron-railings/',
  fencesOffer: '/services/custom-fences/',
  fencesGallery: '/gallery/wrought-iron-fences/',
  gallery: '/gallery/',
}

export function CityTopics({ topics, photos }) {
  const { t } = useTranslation('cities')
  const findPhoto = path =>
    getImage(photos.find(({ relativePath }) => relativePath === path))

  return (
    <CitySection>
      <CityContainer>
        {topics.map(({ heading, image, alt, paragraphs, links }) => (
          <TopicCard key={heading}>
            <TopicPhoto>
              <GatsbyImage image={findPhoto(image)} alt={alt} />
            </TopicPhoto>
            <TopicBody>
              <TopicTitle>{heading}</TopicTitle>
              {paragraphs.map(paragraph => (
                <TopicText key={paragraph}>{paragraph}</TopicText>
              ))}
              <TopicLinks>
                {links.map(link => (
                  <TopicLink key={link} to={LINK_PATHS[link]}>
                    {t(`cityPage.topics.links.${link}`)}
                  </TopicLink>
                ))}
              </TopicLinks>
            </TopicBody>
          </TopicCard>
        ))}
      </CityContainer>
    </CitySection>
  )
}
