import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'
import { navigate } from 'gatsby'
import { getNapInfo, GOOGLE_MAPS_URL } from 'consts/contactDetails'
import { buildLanguagePath } from 'consts/languageConfig'
import { useActualLanguage } from 'hooks/useActualLanguage'
import { CityCtaButton } from 'components/Cities/CtaButton'
import {
  FORGE_COLORS,
  CitySection,
  CityContainer,
  CityTitle,
  CitySubtitle,
  CityInfoBox,
  CityInfoTitle,
  CityCard,
} from '../styles'
import {
  ContactGrid,
  InfoItem,
  BusinessHours,
  HoursTitle,
  HoursGrid,
} from './CityContact.styles'

export function CityContact({ pathname }) {
  const { t } = useTranslation('cities')
  const actualLanguage = useActualLanguage(pathname)
  const napInfo = getNapInfo(actualLanguage)

  const handleContactClick = () => {
    const contactPath = buildLanguagePath('/contact/', actualLanguage)
    navigate(contactPath)
  }

  return (
    <CitySection $bg={FORGE_COLORS.white} id="city-contact">
      <CityContainer>
        <CityTitle>{t('cityPage.contact.title')}</CityTitle>
        <CitySubtitle>{t('cityPage.contact.subtitle')}</CitySubtitle>

        <ContactGrid>
          <CityInfoBox>
            <CityInfoTitle>{t('cityPage.contact.info.workshop')}</CityInfoTitle>
            <InfoItem>
              <strong>
                {t('cityPage.contact.labels.address')}
              </strong>
              <br />
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {napInfo.address.full}
              </a>
            </InfoItem>
            <InfoItem>
              <strong>
                {t('cityPage.contact.labels.phone')}
              </strong>
              <br />
              <a href={`tel:${napInfo.phone.replace(/\s/g, '')}`}>
                {napInfo.phoneFormatted}
              </a>
            </InfoItem>
            <InfoItem>
              <strong>
                {t('cityPage.contact.labels.email')}
              </strong>
              <br />
              <a href={`mailto:${napInfo.email}`}>{napInfo.email}</a>
            </InfoItem>

            <BusinessHours>
              <HoursTitle>
                {t('cityPage.contact.businessHours.title')}
              </HoursTitle>
              <HoursGrid>
                <strong>{t('cityPage.contact.businessHours.monFri')}</strong>
                <span>7:30 - 16:00</span>
                <strong>{t('cityPage.contact.businessHours.saturday')}</strong>
                <span>9:00 - 15:00</span>
                <strong>
                  {t('cityPage.contact.businessHours.sunday')}
                </strong>
                <span>{t('cityPage.contact.businessHours.closed')}</span>
              </HoursGrid>
            </BusinessHours>
          </CityInfoBox>

          <CityCard>
            <CityInfoTitle>
              {t('cityPage.contact.formSection.title')}
            </CityInfoTitle>
            <p style={{ color: FORGE_COLORS.textSecondary, marginBottom: '1.5rem' }}>
              {t('cityPage.contact.formSection.description')}
            </p>
            <CityCtaButton onClick={handleContactClick}>
              {t('cityPage.contact.formSection.buttonText')}
            </CityCtaButton>
          </CityCard>
        </ContactGrid>
      </CityContainer>
    </CitySection>
  )
}
