import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useI18next } from 'gatsby-plugin-react-i18next'

import {
  FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  PHONE_LINK,
  getNapInfo,
} from 'consts/contactDetails'
import citiesData from 'data/cities'
import { getCityPath } from 'utils/cityUtils'
import { keepTogether } from 'utils/polishTypography'

import { Address } from 'components/common/Address'
import { AsideFooter } from 'components/Layout/AsideFooter/AsideFooter'
import {
  StyledFooter,
  FooterGrid,
  FooterTitle,
  FooterList,
} from 'components/Layout/Footer/Footer.styles'

const { CITIES } = citiesData

const SERVICES = [
  { key: 'customGates', to: '/services/custom-gates/' },
  { key: 'customFences', to: '/services/custom-fences/' },
  { key: 'customRailings', to: '/services/custom-railings/' },
  { key: 'galleryGates', to: '/gallery/wrought-iron-gates/' },
  { key: 'galleryFences', to: '/gallery/wrought-iron-fences/' },
  { key: 'galleryRailings', to: '/gallery/wrought-iron-railings/' },
]

const INFORMATION = [
  { key: 'pricing', to: '/pricing/' },
  { key: 'gallery', to: '/gallery/' },
  { key: 'about', to: '/about/' },
  { key: 'faq', to: '/faq/' },
  { key: 'contact', to: '/contact/' },
]

const LANGUAGE_NAMES = { pl: 'Polski', en: 'English' }

export function Footer() {
  const { t } = useTranslation('footer')
  const { languages, originalPath, language } = useI18next()
  const { businessName, address, phoneFormatted, email } =
    getNapInfo(language)

  // Path of this page without the language prefix
  const cleanPath = (originalPath || '/').replace(/^\/en\//, '/')

  return (
    <StyledFooter>
      <FooterGrid>
        <section>
          <FooterTitle>{keepTogether(businessName)}</FooterTitle>
          <FooterList>
            <li>
              <a href={PHONE_LINK} aria-label={`${t('callUs')}: ${phoneFormatted}`}>
                {phoneFormatted}
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`} aria-label={`${t('emailUs')}: ${email}`}>
                {email}
              </a>
            </li>
            <li>
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                <Address text={address.full} />
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </FooterList>
        </section>

        <section>
          <FooterTitle>{t('services')}</FooterTitle>
          <FooterList>
            {SERVICES.map(({ key, to }) => (
              <li key={key}>
                <Link to={to}>{t(key)}</Link>
              </li>
            ))}
          </FooterList>
        </section>

        <section>
          <FooterTitle>{t('popularCities')}</FooterTitle>
          <FooterList>
            {CITIES.map(city => (
              <li key={city.id}>
                <Link to={getCityPath(city)}>{city.name[language]}</Link>
              </li>
            ))}
            <li>
              <Link to="/cities/">{t('allCities')}</Link>
            </li>
          </FooterList>
        </section>

        <section>
          <FooterTitle>{t('informacje')}</FooterTitle>
          <FooterList>
            {INFORMATION.map(({ key, to }) => (
              <li key={key}>
                <Link to={to}>{t(key)}</Link>
              </li>
            ))}
            {languages
              .filter(lng => lng !== language)
              .map(lng => (
                <li key={lng}>
                  <Link to={cleanPath} language={lng} hrefLang={lng}>
                    {LANGUAGE_NAMES[lng]}
                  </Link>
                </li>
              ))}
          </FooterList>
        </section>
      </FooterGrid>
      <AsideFooter />
    </StyledFooter>
  )
}
