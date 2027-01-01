import React, { useState } from 'react'
import { graphql } from 'gatsby'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'

import { usePageLoaded } from 'utils/hooks/usePageLoaded'

import { Caption, Rows, Photo, PhotoButton } from './PhotoRows.styles'
import { getRowHeights, getSizes } from './rowLayout'

const getRatio = ({ photo }) => {
  const { width, height } = getImage(photo)
  return width / height
}

const setSizes = (image, sizes) => ({
  ...image,
  images: {
    fallback: { ...image.images.fallback, sizes },
    sources: image.images.sources.map(source => ({ ...source, sizes })),
  },
})

function Picture({ photo, sizes, alt, loading, priority }) {
  // Made once: with every new object GatsbyImage loads the photo again
  const [image] = useState(() => setSizes(getImage(photo), sizes))

  return (
    <GatsbyImage
      image={image}
      alt={alt}
      loading={loading}
      fetchpriority={priority}
    />
  )
}

// Photos that do not wait for the rest of the page. In rows that start off the
// screen all of them wait.
const FIRST_PHOTOS = 6

/**
 * Photos in rows of equal height
 *
 * @param {Array<{ id: string, photo: Object, alt: string }>} photos -
 *   `photo` is a file node from the GalleryPhoto fragment
 * @param {function(number): void} [onOpen] - Makes the photos clickable
 * @param {number} [eager] - How many photos are on the screen from the start
 * @param {number[]} [rows] - Number of photos in each row on wide screens.
 *   Without it the rows fill up on their own and the last one stays open.
 */
export function PhotoRows({ photos, onOpen, eager = 0, rows }) {
  const isPageLoaded = usePageLoaded()
  const ratios = photos.map(getRatio)
  const sizes = getSizes(ratios, rows)
  const rowHeights = rows && getRowHeights(ratios, rows)

  return (
    <Rows
      $isOpenEnded={!rows}
      $isLoading={!isPageLoaded}
      $first={eager > 0 ? FIRST_PHOTOS : 0}
    >
      {photos.map(({ id, photo, alt }, index) => {
        const picture = (
          <Picture
            photo={photo}
            sizes={sizes[index]}
            alt={alt}
            loading={index < eager ? 'eager' : 'lazy'}
            priority={eager > 0 && index === 0 ? 'high' : undefined}
          />
        )

        return (
          <Photo
            key={id}
            style={{
              '--ratio': ratios[index],
              '--set-height': rowHeights?.[index],
            }}
          >
            {onOpen ? (
              <PhotoButton
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpen(index)}
              >
                {picture}
                {/* Screen readers already get this text from the photo */}
                <Caption aria-hidden="true">{alt}</Caption>
              </PhotoButton>
            ) : (
              picture
            )}
          </Photo>
        )
      })}
    </Rows>
  )
}

export const galleryPhotoFragment = graphql`
  fragment GalleryPhoto on File {
    id
    name
    relativeDirectory
    childImageSharp {
      gatsbyImageData(
        width: 800
        breakpoints: [250, 400, 600, 800, 1200]
        placeholder: DOMINANT_COLOR
        formats: [AUTO, WEBP, AVIF]
      )
    }
  }
`
