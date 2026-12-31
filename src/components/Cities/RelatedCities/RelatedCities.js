import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { LinkRow } from 'components/common/LinkRow'
import cityCalculatorUtils from 'utils/cityDistanceCalculator'
import { getCityPath } from 'utils/cityUtils'

const { calculateDistance } = cityCalculatorUtils

export function RelatedCities({ currentCity, allCities, language }) {
  const { t } = useTranslation('cities')
  const { lat, lng } = currentCity.coordinates

  const distanceTo = ({ coordinates }) =>
    calculateDistance(lat, lng, coordinates.lat, coordinates.lng)

  const otherCities = allCities
    .filter(({ id }) => id !== currentCity.id)
    .sort((a, b) => distanceTo(a) - distanceTo(b))

  return (
    <LinkRow
      title={t('cityPage.relatedCities.title')}
      links={[
        ...otherCities.map(city => ({
          to: getCityPath(city),
          label: city.name[language],
        })),
        { to: '/cities/', label: t('cityPage.relatedCities.all') },
      ]}
    />
  )
}
