import React from 'react'
import { Link, useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import { CityText, CityTitle, SplitContainer } from 'components/Cities/styles'
import { WorkshopDetails } from 'components/Contact/WorkshopDetails'
import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'

import { ContactSection, PhoneLink } from './ContactBlock.styles'

export const CONTACT_ANCHOR = 'contact'

/**
 * Phone, address and link to the form, the last section above the footer
 *
 * @param {string} [text] - Replaces the general sentence about quotes
 */
export function ContactBlock({ text }) {
  const { t } = useTranslation('contact')

  return (
    <ContactSection id={CONTACT_ANCHOR}>
      <SplitContainer>
        <div>
          <CityTitle $mb="1rem">{t('block.title')}</CityTitle>
          <CityText>{text || t('block.text')}</CityText>
          <PhoneLink href={PHONE_LINK}>{PHONE_NUMBER}</PhoneLink>
        </div>
        <div>
          <WorkshopDetails />
          <CityText>{t('block.formText')}</CityText>
          <CityCtaButton as={Link} to="/contact/" variant="secondaryOnDark">
            {t('block.formLink')}
          </CityCtaButton>
        </div>
      </SplitContainer>
    </ContactSection>
  )
}
