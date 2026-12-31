import React, { useMemo, useState } from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityContainer, CitySection } from 'components/Cities/styles'
import { ContactBlock } from 'components/Contact/ContactBlock'
import { LinkRow } from 'components/common/LinkRow'
import { PageHeader } from 'components/common/PageHeader'
import { PhotoLightbox } from 'components/common/PhotoLightbox'
import { PhotoRows } from 'components/common/PhotoRows'

import { PhotoFilter, matches } from './PhotoFilter'
import { getGalleryPhotos } from './galleryPhotos'

const CATEGORY_PAGES = {
  gates: '/gallery/wrought-iron-gates/',
  balustrades: '/gallery/wrought-iron-railings/',
  fences: '/gallery/wrought-iron-fences/',
}

export function GalleryPage() {
  const { t } = useTranslation(['gallery', 'common'])
  const [filter, setFilter] = useState({})
  const [openPhoto, setOpenPhoto] = useState(null)

  const { files } = useStaticQuery(graphql`
    query GalleryQuery {
      files: allFile(
        filter: { relativeDirectory: { regex: "/^gallery(/.+)?$/" } }
      ) {
        nodes {
          ...GalleryPhoto
        }
      }
    }
  `)

  const photos = useMemo(() => getGalleryPhotos(files.nodes, t), [files, t])
  const visiblePhotos = photos.filter(matches(filter))

  return (
    <>
      <PageHeader title={t('common:gallery_title')} lead={t('lead')} />
      <PhotoFilter photos={photos} filter={filter} onChange={setFilter} />
      <CitySection style={{ paddingTop: '2rem' }}>
        <CityContainer>
          <PhotoRows photos={visiblePhotos} onOpen={setOpenPhoto} eager={3} />
        </CityContainer>
      </CitySection>
      <PhotoLightbox
        photos={visiblePhotos}
        index={openPhoto}
        onChange={setOpenPhoto}
      />
      <LinkRow
        title={t('categorySection.title')}
        links={Object.entries(CATEGORY_PAGES).map(([category, to]) => ({
          to,
          label: t(`categorySection.${category}`),
        }))}
      />
      <ContactBlock />
    </>
  )
}
