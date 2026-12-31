import React, { useEffect, useRef } from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import { CityText, CityTitle } from 'components/Cities/styles'
import { EMAIL_ADDRESS } from 'consts/contactDetails'

import { Check } from './ContactForm.styles'

/** Takes the place of the form once the message is on its way */
export function FormSent({ onWriteAnother }) {
  const { t } = useTranslation('contact')
  const titleRef = useRef(null)

  // The form that had focus is gone, so move it here
  useEffect(() => {
    titleRef.current.focus()
  }, [])

  return (
    <>
      <Check viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 34l15 15L54 17" pathLength="1" />
      </Check>
      <CityTitle ref={titleRef} tabIndex={-1} $mb="1rem">
        {t('form_success_title')}
      </CityTitle>
      <CityText>{t('form_success_message', { email: EMAIL_ADDRESS })}</CityText>
      <CityCtaButton type="button" variant="secondary" onClick={onWriteAnother}>
        {t('form_send_another')}
      </CityCtaButton>
    </>
  )
}
