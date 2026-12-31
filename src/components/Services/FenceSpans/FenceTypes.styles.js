import styled from '@emotion/styled'

import { CityTitle, FORGE_COLORS, FORGE_MEDIA } from 'components/Cities/styles'

const POST = 'clamp(1.5rem, 3vw, 2.5rem)'

// The gaps between the columns are the posts of one long fence
export const Types = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3rem ${POST};
  margin-top: 1rem;

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const SpanFrame = styled.div`
  position: relative;
  padding-bottom: 1.5rem;

  /* Post on the right, up to the next span */
  &::after {
    content: '';
    position: absolute;
    inset: 0 auto 1.5rem 100%;
    width: ${POST};
    background: ${FORGE_COLORS.cardBorder};
  }

  ${FORGE_MEDIA.tablet} {
    &::after {
      content: none;
    }
  }
`

export const Type = styled.article`
  .gatsby-image-wrapper {
    display: block;
  }

  &:last-of-type ${SpanFrame}::after {
    content: none;
  }
`

export const TypeTitle = styled(CityTitle)`
  font-size: 1.625rem;
  margin: 1.25rem 0 0.75rem;
`
