import React from 'react'
import { useI18next, useTranslation } from 'gatsby-plugin-react-i18next'

import { TextAnchor } from 'components/Cities/styles'
import { Address } from 'components/common/Address'
import {
  FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  getNapInfo,
} from 'consts/contactDetails'

import { Details } from './WorkshopDetails.styles'

/**
 * Address, e-mail and opening hours
 *
 * @param {boolean} [withFacebook] - Adds the Facebook profile
 */
export function WorkshopDetails({ withFacebook = false }) {
  const { t } = useTranslation('contact')
  const { language } = useI18next()
  const { address, email, openingHours } = getNapInfo(language)

  return (
    <Details>
      <dt>{t('address')}</dt>
      <dd>
        <TextAnchor
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Address text={address.full} />
        </TextAnchor>
      </dd>
      <dt>{t('email')}</dt>
      <dd>
        <TextAnchor href={`mailto:${email}`}>{email}</TextAnchor>
      </dd>
      {openingHours.map(({ days, hours }) => (
        <React.Fragment key={days}>
          <dt>{days}</dt>
          <dd>{hours}</dd>
        </React.Fragment>
      ))}
      {withFacebook && (
        <>
          <dt>{t('social_media')}</dt>
          <dd>
            <TextAnchor
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </TextAnchor>
          </dd>
        </>
      )}
    </Details>
  )
}
