import styled from '@emotion/styled'

import {
  CityText,
  CityTitle,
  FORGE_COLORS,
  FORGE_MEDIA,
} from 'components/Cities/styles'
import { HEADER_HEIGHT } from 'components/Layout/MainNav/MainNav.styles'

/** Stays in view next to the chapters */
export const Contents = styled.div`
  position: sticky;
  top: 7rem;
  align-self: start;

  ${FORGE_MEDIA.tablet} {
    position: static;
    margin-bottom: 1.5rem;
  }
`

export const ChapterLinks = styled.ul`
  display: grid;
  gap: 0.625rem;
  justify-items: start;
  list-style: none;
  font-size: 1.0625rem;
  line-height: 1.45;
  margin: 0;
  padding: 0;

  li {
    margin: 0;
  }
`

export const ChapterTitle = styled(CityTitle)`
  font-size: 1.625rem;
  margin: 0;
`

export const Chapter = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  scroll-margin-top: calc(${HEADER_HEIGHT} + 2rem);

  & + & {
    margin-top: clamp(2.75rem, 5vw, 4rem);
  }

  ${CityText} {
    margin: 0;
  }
`

export const Figures = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 1.5rem;
  margin: 0.5rem 0;

  ${FORGE_MEDIA.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }

  figure {
    margin: 0;
  }

  .gatsby-image-wrapper {
    display: block;
  }

  figcaption {
    margin-top: 0.625rem;
    color: ${FORGE_COLORS.textSecondary};
    font-size: 1rem;
    line-height: 1.5;
  }
`
