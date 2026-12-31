import React from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { Link, useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import { TextAnchor } from 'components/Cities/styles'
import { HeroActions, PageHero } from 'components/common/PageHero'
import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'

export function Hero() {
  const { t } = useTranslation('common')
  const { photo } = useStaticQuery(graphql`
    query HomeHeroPhoto {
      photo: file(relativePath: { eq: "Hero_image.webp" }) {
        childImageSharp {
          ...PageHeroPhoto
        }
      }
    }
  `)

  return (
    <PageHero
      title={t('heroTitle')}
      lead={t('heroDescription')}
      photo={photo}
      alt={t('siteTitle')}
      focus="45%"
    >
      <HeroActions>
        <CityCtaButton as={Link} to="/gallery/">
          {t('seeOurWork')}
        </CityCtaButton>
        <TextAnchor href={PHONE_LINK}>
          {PHONE_NUMBER}
        </TextAnchor>
      </HeroActions>
    </PageHero>
  )
}
