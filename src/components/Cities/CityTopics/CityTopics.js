import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { PhotoTopics } from 'components/common/PhotoTopics'

import { CitySection, CityContainer, FORGE_COLORS } from '../styles'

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

  return (
    <CitySection $bg={FORGE_COLORS.sectionBg}>
      <CityContainer>
        <PhotoTopics
          topics={topics.map(({ image, links, ...topic }) => ({
            ...topic,
            photo: photos.find(({ relativePath }) => relativePath === image),
            links: links.map(link => ({
              to: LINK_PATHS[link],
              label: t(`cityPage.topics.links.${link}`),
            })),
          }))}
        />
      </CityContainer>
    </CitySection>
  )
}
