import React from 'react'

import { CitySection, SplitContainer, CityTitle, CityText } from '../styles'

export function CityIntro({ heading, paragraphs }) {
  return (
    <CitySection>
      <SplitContainer>
        <CityTitle $mb="0">{heading}</CityTitle>
        <div>
          {paragraphs.map(paragraph => (
            <CityText key={paragraph}>{paragraph}</CityText>
          ))}
        </div>
      </SplitContainer>
    </CitySection>
  )
}
