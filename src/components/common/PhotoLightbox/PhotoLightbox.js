import React from 'react'
import { getImage } from 'gatsby-plugin-image'
import { useTranslation } from 'gatsby-plugin-react-i18next'
import Lightbox from 'yet-another-react-lightbox'
// eslint-disable-next-line import/no-unresolved
import Captions from 'yet-another-react-lightbox/plugins/captions'
// eslint-disable-next-line import/no-unresolved
import Counter from 'yet-another-react-lightbox/plugins/counter'
// eslint-disable-next-line import/no-unresolved
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen'
// eslint-disable-next-line import/no-unresolved
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails'
// eslint-disable-next-line import/no-unresolved
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
// eslint-disable-next-line import/no-unresolved
import 'yet-another-react-lightbox/styles.css'
// eslint-disable-next-line import/no-unresolved
import 'yet-another-react-lightbox/plugins/captions.css'
// eslint-disable-next-line import/no-unresolved
import 'yet-another-react-lightbox/plugins/counter.css'
// eslint-disable-next-line import/no-unresolved
import 'yet-another-react-lightbox/plugins/thumbnails.css'

/** Every size Gatsby made of the photo, so large screens get the largest one */
function toSlide({ photo, alt }) {
  const { images, width, height } = getImage(photo)
  const srcSet = images.fallback.srcSet.split(',').map(entry => {
    const [src, size] = entry.trim().split(' ')
    const sizeInPixels = parseInt(size, 10)

    return {
      src,
      width: sizeInPixels,
      height: Math.round((sizeInPixels * height) / width),
    }
  })
  const largest = srcSet.reduce((a, b) => (b.width > a.width ? b : a))

  return { ...largest, alt, title: alt, srcSet }
}

/**
 * Photos on the full screen
 *
 * @param {Array<{ photo: Object, alt: string }>} photos
 * @param {number|null} index - Open photo, null when closed
 * @param {function(number|null): void} onChange
 */
export function PhotoLightbox({ photos, index, onChange }) {
  const { t } = useTranslation('gallery')

  return (
    <Lightbox
      open={index !== null}
      close={() => onChange(null)}
      index={index ?? 0}
      on={{ view: ({ index: current }) => onChange(current) }}
      slides={photos.map(toSlide)}
      plugins={[Thumbnails, Captions, Counter, Zoom, Fullscreen]}
      labels={{
        Close: t('lightbox.close'),
        Previous: t('lightbox.previous'),
        Next: t('lightbox.next'),
        'Zoom in': t('lightbox.zoomIn'),
        'Zoom out': t('lightbox.zoomOut'),
        'Enter Fullscreen': t('lightbox.enterFullscreen'),
        'Exit Fullscreen': t('lightbox.exitFullscreen'),
      }}
      carousel={{ finite: true }}
      thumbnails={{
        width: 100,
        height: 80,
        border: 0,
        borderRadius: 0,
        padding: 0,
        gap: 8,
      }}
      counter={{ container: { style: { top: 'unset', bottom: 0, left: 0 } } }}
      zoom={{ maxZoomPixelRatio: 3 }}
    />
  )
}
