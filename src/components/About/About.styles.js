import styled from '@emotion/styled'

import {
  FORGE_COLORS,
  FORGE_MEDIA,
  FORGE_TYPOGRAPHY,
  SplitContainer,
  CityTitle,
} from 'components/Cities/styles'

/** Photo in the wide column on the left, text on the right */
export const PhotoSplit = styled(SplitContainer)`
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: center;

  .gatsby-image-wrapper {
    display: block;
  }

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Craft = styled.section`
  background: ${FORGE_COLORS.iron};
  color: ${FORGE_COLORS.textOnDark};
  padding: clamp(3rem, 7vw, 6rem) 0;

  ${CityTitle} {
    color: ${FORGE_COLORS.white};
  }

  ${SplitContainer} {
    align-items: center;
  }
`

export const Film = styled.div`
  position: relative;

  video {
    display: block;
    width: 100%;
    aspect-ratio: 832 / 480;
    object-fit: cover;
  }
`

export const FilmButton = styled.button`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  padding: 0;
  border: 0;
  background: ${FORGE_COLORS.iron};
  color: ${FORGE_COLORS.white};
  cursor: pointer;

  &:hover {
    background: ${FORGE_COLORS.ember};
  }

  &:focus-visible {
    outline: 3px solid ${FORGE_COLORS.white};
    outline-offset: -5px;
  }

  svg {
    width: 1.25rem;
    height: 1.25rem;
    fill: currentColor;
  }
`

export const Places = styled.ul`
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: clamp(1.375rem, 2.2vw, 1.75rem);
  line-height: 1.3;

  li {
    margin: 0 0 0.75rem;
  }
`

export const PlaceLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  font-size: 1.125rem;
`
