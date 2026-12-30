import React from 'react'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  HeroSection,
  HeroContent,
  HeroTitle,
  HeroSubtitle,
  HeroActions,
  HeroInfo,
  HeroImageWrapper,
  HeroOverlay
} from './CityHero.styles'
import { HeroButton } from './HeroButton'

export function CityHero({ city, language, title, subtitle, photo }) {
  const { t } = useTranslation('cities')

  const distanceInfo = t('cityPage.hero.distanceInfo', { distance: city.distance })
  const ctaText = t('cityPage.hero.ctaButton')

  const handleContactClick = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('city-contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <HeroSection>
      <HeroImageWrapper>
        <GatsbyImage
          image={getImage(photo)}
          alt={t('cityPage.hero.imageAlt', { city: city.name[language] })}
          style={{ width: '100%', height: '100%' }}
          objectFit="cover"
          objectPosition="center"
          loading="eager"
          fetchPriority="high"
        />
      </HeroImageWrapper>
      <HeroOverlay />
      <HeroContent>
        <HeroTitle>{title}</HeroTitle>
        <HeroSubtitle>{subtitle}</HeroSubtitle>

        <HeroActions>
          {city.distance > 0 && (
            <HeroInfo>
              {distanceInfo}
            </HeroInfo>
          )}

          <HeroButton onClick={handleContactClick}>
            {ctaText}
          </HeroButton>
        </HeroActions>
      </HeroContent>
    </HeroSection>
  )
}
