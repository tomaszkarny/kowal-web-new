import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import { TextAnchor } from 'components/Cities/styles'
import { HeroActions, PageHero } from 'components/common/PageHero'
import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'

export function CityHero({ city, language, title, subtitle, photo }) {
  const { t } = useTranslation('cities')

  return (
    <PageHero
      title={title}
      lead={subtitle}
      photo={photo}
      alt={t('cityPage.hero.imageAlt', { city: city.name[language] })}
      focus={city.heroFocus}
    >
      <HeroActions>
        <CityCtaButton as="a" href="#contact">
          {t('cityPage.hero.ctaButton')}
        </CityCtaButton>
        <TextAnchor href={PHONE_LINK}>{PHONE_NUMBER}</TextAnchor>
      </HeroActions>
    </PageHero>
  )
}
