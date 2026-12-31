import React, { useEffect, useState } from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CityContainer,
  CitySection,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
} from 'components/Cities/styles'
import { PageHeader } from 'components/common/PageHeader'
import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'

import { PhoneLink } from './ContactBlock'
import { ContactForm, FormSent } from './ContactForm'
import { WorkshopDetails } from './WorkshopDetails'
import { WorkshopMap } from './WorkshopMap'

export function Contact() {
  const { t } = useTranslation('contact')
  const [isSent, setIsSent] = useState(false)

  // Netlify comes back here with ?success=true when the form was sent without
  // JavaScript
  useEffect(() => {
    const { pathname, search } = window.location
    if (new URLSearchParams(search).get('success') !== 'true') return
    setIsSent(true)
    window.history.replaceState(window.history.state, '', pathname)
  }, [])

  return (
    <>
      <PageHeader title={t('block.title')} lead={t('block.text')} />

      <CitySection style={{ paddingTop: 0 }}>
        <SplitContainer>
          <div>
            <PhoneLink
              href={PHONE_LINK}
              style={{ marginBottom: '1.5rem' }}
            >
              {PHONE_NUMBER}
            </PhoneLink>
            <WorkshopDetails withFacebook />
          </div>
          <div>
            {isSent ? (
              <FormSent onWriteAnother={() => setIsSent(false)} />
            ) : (
              <ContactForm onSent={() => setIsSent(true)} />
            )}
          </div>
        </SplitContainer>
      </CitySection>

      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <CityContainer>
          <CityTitle $mb="0.75rem">{t('mapTitle')}</CityTitle>
          <WorkshopMap />
        </CityContainer>
      </CitySection>
    </>
  )
}
