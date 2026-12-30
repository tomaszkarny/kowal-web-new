import React from 'react'

import { FORGE_COLORS, CitySection, CityContainer, CityTitle } from '../styles'
import { IntroText } from './CityIntro.styles'

export function CityIntro({ heading, paragraphs }) {
  return (
    <CitySection $bg={FORGE_COLORS.white}>
      <CityContainer $maxWidth="800px">
        <CityTitle $mb="2rem">{heading}</CityTitle>
        {paragraphs.map(paragraph => (
          <IntroText key={paragraph}>{paragraph}</IntroText>
        ))}
      </CityContainer>
    </CitySection>
  )
}
