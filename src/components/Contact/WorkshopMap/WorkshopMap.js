import React, { useEffect, useRef, useState } from 'react'
import {
  GoogleMap,
  InfoWindow,
  LoadScript,
  Marker,
} from '@react-google-maps/api'
import { useI18next, useTranslation } from 'gatsby-plugin-react-i18next'

import { CityText, TextAnchor } from 'components/Cities/styles'
import { WORKSHOP_LOCATION } from 'consts/consts'
import { GOOGLE_MAPS_URL, getNapInfo } from 'consts/contactDetails'

import {
  MapFrame,
  MapMessage,
  MarkerInfo,
  mapSize,
} from './WorkshopMap.styles'

const API_KEY = process.env.GATSBY_GOOGLE_API_KEY

/** Google map with the workshop, downloaded only when the visitor gets near it */
export function WorkshopMap() {
  const { t } = useTranslation('contact')
  const { language } = useI18next()
  const { address, businessName } = getNapInfo(language)
  const frameRef = useRef(null)
  const [isNear, setIsNear] = useState(false)
  const [isUnavailable, setIsUnavailable] = useState(!API_KEY)
  const [isInfoOpen, setIsInfoOpen] = useState(false)

  useEffect(() => {
    const frame = frameRef.current
    // Without a key there is no map to watch
    if (!frame) return undefined
    if (!('IntersectionObserver' in window)) {
      setIsNear(true)
      return undefined
    }

    // eslint-disable-next-line no-undef
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsNear(true)
        observer.disconnect()
      },
      { rootMargin: '200px' }
    )
    observer.observe(frame)

    return () => observer.disconnect()
  }, [])

  const directions = (
    <TextAnchor
      href={GOOGLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t('map_directions')}
    </TextAnchor>
  )

  if (isUnavailable) return <CityText>{directions}</CityText>

  return (
    <>
      <CityText>{directions}</CityText>
      <MapFrame ref={frameRef}>
        {isNear ? (
          <LoadScript
            googleMapsApiKey={API_KEY}
            loadingElement={<MapMessage>{t('mapLoading')}</MapMessage>}
            onError={() => setIsUnavailable(true)}
          >
            <GoogleMap
              mapContainerStyle={mapSize}
              zoom={14}
              center={WORKSHOP_LOCATION}
            >
              <Marker
                position={WORKSHOP_LOCATION}
                title={businessName}
                onClick={() => setIsInfoOpen(true)}
              />
              {isInfoOpen && (
                <InfoWindow
                  position={WORKSHOP_LOCATION}
                  onCloseClick={() => setIsInfoOpen(false)}
                >
                  <MarkerInfo>
                    <strong>{businessName}</strong>
                    <br />
                    {address.full}
                  </MarkerInfo>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
        ) : (
          <MapMessage>{t('mapLoading')}</MapMessage>
        )}
      </MapFrame>
    </>
  )
}
