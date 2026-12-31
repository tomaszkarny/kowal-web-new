import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { FilterBar, Filter, Filters } from './PhotoFilter.styles'
import { CATEGORIES } from './galleryPhotos'

const PLACEMENTS = ['interior', 'exterior']

export const matches =
  ({ category, placement }) =>
  photo =>
    (!category || photo.category === category) &&
    (!placement || photo.placement === placement)

/**
 * Buttons that narrow the photos down to one category, and for railings to
 * indoor or outdoor ones
 *
 * @param {Object[]} photos - From getGalleryPhotos
 * @param {{ category?: string, placement?: string }} filter
 * @param {Function} onChange
 */
export function PhotoFilter({ photos, filter, onChange }) {
  const { t } = useTranslation('gallery')

  const button = (label, value) => {
    const isActive =
      filter.category === value.category && filter.placement === value.placement

    return (
      <Filter
        key={label}
        type="button"
        aria-pressed={isActive}
        onClick={() => onChange(value)}
      >
        {label} <span>{photos.filter(matches(value)).length}</span>
      </Filter>
    )
  }

  return (
    <FilterBar>
      <Filters role="group" aria-label={t('filterBar.ariaLabel')}>
        {button(t('categories.all'), {})}
        {CATEGORIES.map(category =>
          button(t(`categories.${category}`), { category })
        )}
      </Filters>
      {filter.category === 'balustrades' && (
        <Filters
          role="group"
          aria-label={t('subcategories.balustrades.ariaLabel')}
        >
          {PLACEMENTS.map(placement =>
            button(t(`subcategories.balustrades.${placement}`), {
              category: 'balustrades',
              placement,
            })
          )}
        </Filters>
      )}
    </FilterBar>
  )
}
