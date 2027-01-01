import React, { useMemo, useState } from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityText, CityTitle, TextLink } from 'components/Cities/styles'
import { PhotoLightbox } from 'components/common/PhotoLightbox'
import { PhotoRows } from 'components/common/PhotoRows'

import { Group, GroupIntro, Groups } from './GalleryGroups.styles'
import { Filter, FilterBar, Filters } from './PhotoFilter.styles'

/**
 * Photos of one category divided into groups, with links to them on top
 *
 * @param {Object[]} groups - In the language of the page, from
 *   src/data/galleryGroups.js
 * @param {Object[]} files - Nodes with the GalleryPhoto fragment
 */
export function GalleryGroups({ groups, files }) {
  const { t } = useTranslation('gallery')
  const [openPhoto, setOpenPhoto] = useState(null)

  const photos = useMemo(
    () =>
      groups.flatMap(({ rows }) =>
        rows.flat().map(name => {
          const photo = files.find(file => file.name === name)
          return { id: photo.id, photo, alt: t(`images.${name}`) }
        })
      ),
    [groups, files, t]
  )

  // One lightbox for the whole page, so each group needs to know how many
  // photos come before it
  const ends = []
  groups.forEach(({ rows }, index) =>
    ends.push((ends[index - 1] ?? 0) + rows.flat().length)
  )

  return (
    <>
      <FilterBar>
        <Filters as="nav" aria-label={t('categoryPages.groupsLabel')}>
          {groups.map(({ id, name, rows }) => (
            <Filter key={id} as="a" href={`#${id}`}>
              {name} <span>{rows.flat().length}</span>
            </Filter>
          ))}
        </Filters>
      </FilterBar>
      <Groups>
        {groups.map(({ id, title, text, link, rows }, index) => {
          const start = ends[index - 1] ?? 0

          return (
            <Group key={id} id={id}>
              <GroupIntro>
                <CityTitle $mb="0">{title}</CityTitle>
                <div>
                  <CityText>{text}</CityText>
                  {link && (
                    <CityText>
                      <TextLink to={link.to}>{link.label}</TextLink>
                    </CityText>
                  )}
                </div>
              </GroupIntro>
              <PhotoRows
                photos={photos.slice(start, ends[index])}
                rows={rows.map(row => row.length)}
                onOpen={photo => setOpenPhoto(start + photo)}
                eager={index === 0 ? rows[0].length : 0}
              />
            </Group>
          )
        })}
      </Groups>
      <PhotoLightbox
        photos={photos}
        index={openPhoto}
        onChange={setOpenPhoto}
      />
    </>
  )
}
