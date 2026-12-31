import styled from '@emotion/styled'

import {
  FORGE_COLORS,
  FORGE_TYPOGRAPHY,
  PAGE_GUTTER,
  PAGE_WIDTH,
} from 'components/Cities/styles'

const WIDE = '@media (min-width: 900px)'

export const HeroSection = styled.section`
  color: ${FORGE_COLORS.iron};
`

export const HeroPhoto = styled.div`
  position: relative;
  aspect-ratio: 3 / 2;
  background: ${FORGE_COLORS.sectionBg};

  .gatsby-image-wrapper {
    position: absolute;
    inset: 0;
    height: 100%;
  }

  ${WIDE} {
    aspect-ratio: auto;
    /* As high as it can be while the first screen still holds the header above
       it and, below, three lines of the heading or the lead and the buttons */
    height: 32vw;
    height: max(19rem, min(71svh - 4.75rem, 95svh - 16.75rem, 46vw));
  }
`

export const HeroTitle = styled.h1`
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: clamp(2.25rem, 4.4vw, 3.6rem);
  /* Smaller on low screens, such as laptops, to leave more room for the photo */
  font-size: clamp(2.25rem, min(4.4vw, 6.4svh), 3.6rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.015em;
  margin: 0 0 1.25rem;
  text-wrap: balance;
`

export const HeroLead = styled.p`
  font-size: clamp(1.125rem, 1.6vw, 1.3125rem);
  line-height: 1.5;
  max-width: 45ch;
  margin: 0;
`

export const HeroText = styled.div`
  max-width: ${PAGE_WIDTH};
  margin: 0 auto;
  padding: clamp(1.75rem, 3.4vw, 3rem) ${PAGE_GUTTER} clamp(2.5rem, 4.5vw, 4rem);

  ${WIDE} {
    padding-top: clamp(1.5rem, 5vh, 3rem);
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2rem, 5vw, 5rem);

    ${HeroTitle} {
      margin: 0;
    }

    /* First line of the text level with the first line of the heading */
    > div {
      padding-top: 0.5rem;
    }
  }
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem clamp(1.25rem, 3vw, 1.75rem);
  margin-top: 1.75rem;
`
