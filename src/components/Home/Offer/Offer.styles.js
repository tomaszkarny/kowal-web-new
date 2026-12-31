import styled from '@emotion/styled'

import {
  CityContainer,
  CitySection,
  FORGE_COLORS,
  FORGE_MEDIA,
  SplitContainer,
} from 'components/Cities/styles'

const BAR_WIDTH = '4px'
const BAR = `${BAR_WIDTH} solid ${FORGE_COLORS.iron}`

export const OfferSection = styled(CitySection)`
  padding-top: clamp(1.5rem, 3vw, 2.5rem);
  font-size: 1.125rem;
`

// On phones the crest runs off both sides of the screen, as a fence would
export const CrestFrame = styled(CityContainer)`
  ${FORGE_MEDIA.tablet} {
    padding: 0;
  }
`

export const Leaf = styled.article`
  padding: 1.5rem clamp(1rem, 2vw, 1.5rem) 1.75rem;

  .gatsby-image-wrapper {
    display: block;
    margin-bottom: 1.25rem;
  }

  h2 {
    font-size: 1.75rem;
  }

  p {
    margin-bottom: 0.75rem;
  }
`

// The last leaf has a bar on both sides, so it needs that much more room
export const Leaves = styled(CityContainer)`
  display: grid;
  grid-template-columns:
    repeat(2, minmax(0, 1fr))
    calc((100% + 2 * ${BAR_WIDTH}) / 3);

  ${Leaf} {
    border: 0 solid ${FORGE_COLORS.iron};
    border-left: ${BAR};
    border-bottom: ${BAR};

    &:last-of-type {
      border-right: ${BAR};
    }
  }

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);

    ${Leaf}:nth-of-type(n) {
      padding: 1.5rem 0;
      border: 0;
    }
  }
`

export const OtherWork = styled(SplitContainer)`
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: center;
  margin-top: clamp(3rem, 7vw, 6rem);
`
