import { css } from '@emotion/react'
import styled from '@emotion/styled'

import { FORGE_COLORS, FORGE_MEDIA } from 'components/Cities/styles'

// Takes the rest of the last row, so its photos do not grow. In a row that is
// almost full it finds no room, and the photos fill the row.
const openEnd = css`
  &::after {
    content: '';
    flex: 1000 0 10rem;
  }
`

// On a slow phone the photos further down would hold up the first ones. The
// boxes keep their size, so nothing moves when the photos come in.
const firstPhotosOnly = count => css`
  @media (scripting: enabled) {
    > li:nth-of-type(n + ${count + 1}) {
      content-visibility: hidden;
    }
  }
`

// Photos keep their proportions: each takes a share of the row that matches
// its width, so every row ends up equally high and nothing is cropped
export const Rows = styled.ul`
  --gap: 0.5rem;
  --row-height: 15rem;
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap);
  list-style: none;
  margin: 0;
  padding: 0;
  ${({ $isOpenEnded }) => $isOpenEnded && openEnd}
  ${({ $isLoading, $first }) => $isLoading && firstPhotosOnly($first)}

  ${FORGE_MEDIA.tablet} {
    --row-height: 27.5vw;
  }
`

export const Photo = styled.li`
  flex: var(--ratio) 1
    calc(var(--ratio) * var(--set-height, var(--row-height)));
  aspect-ratio: var(--ratio);
  margin: 0;

  ${FORGE_MEDIA.tablet} {
    flex-basis: calc(var(--ratio) * var(--row-height));
  }

  .gatsby-image-wrapper {
    display: block;
    width: 100%;
    max-width: none;
    aspect-ratio: var(--ratio);
  }
`

export const Caption = styled.span`
  position: absolute;
  bottom: 0;
  left: 0;
  max-width: 100%;
  padding: 0.35rem 0.75rem;
  background: ${FORGE_COLORS.iron};
  color: ${FORGE_COLORS.white};
  font-size: 0.95rem;
  line-height: 1.35;
  text-align: left;
  opacity: 0;
  transition: opacity 0.15s;
`

export const PhotoButton = styled.button`
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;

  &:focus-visible {
    outline: 3px solid ${FORGE_COLORS.ember};
    outline-offset: 2px;
  }

  &:hover ${Caption}, &:focus-visible ${Caption} {
    opacity: 1;
  }
`
