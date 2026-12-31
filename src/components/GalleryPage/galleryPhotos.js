// Older photos lie directly in gallery/, with the category in the file name
const CATEGORY_BY_PREFIX = {
  bramy: 'gates',
  balu: 'balustrades',
  ogrodz: 'fences',
  elo: 'decorative_elements',
}

export const CATEGORIES = [
  'gates',
  'balustrades',
  'fences',
  'decorative_elements',
]

/** Folder below gallery/, such as "gates" or "balustrades/interior" */
const getFolder = ({ relativeDirectory }) =>
  relativeDirectory.split('/').slice(1).join('/')

const getCategory = file => {
  const [folder] = getFolder(file).split('/')
  const prefix = file.name.replace(/\d+$/, '')
  return folder || CATEGORY_BY_PREFIX[prefix]
}

/**
 * Photos ready for PhotoRows and PhotoLightbox. The older ones are small, so
 * they come after the new ones.
 *
 * @param {Object[]} files - Nodes with the GalleryPhoto fragment
 * @param {Function} t - Translations of the gallery namespace
 */
export function getGalleryPhotos(files, t) {
  return files
    .map(file => ({
      id: file.id,
      photo: file,
      alt: t(`images.${file.name}`),
      category: getCategory(file),
      placement: getFolder(file).split('/')[1],
      isSmall: getFolder(file) === '',
    }))
    .sort(
      (a, b) =>
        a.isSmall - b.isSmall ||
        CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) ||
        a.photo.name.localeCompare(b.photo.name, 'en', { numeric: true })
    )
}
