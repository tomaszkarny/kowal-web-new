/**
 * Shared building blocks: sections, headings, text, links and buttons
 */

import styled from '@emotion/styled'
import { css } from '@emotion/react'
import { Link } from 'gatsby-plugin-react-i18next'

import {
  FORGE_COLORS,
  FORGE_MEDIA,
  FORGE_TYPOGRAPHY,
  PAGE_GUTTER,
  PAGE_WIDTH,
} from './forgedIronTheme'

export const CitySection = styled.section`
  padding: clamp(3rem, 6.5vw, 5.5rem) 0;
  background: ${({ $bg }) => $bg || FORGE_COLORS.white};
  color: ${FORGE_COLORS.iron};
`

export const CityContainer = styled.div`
  max-width: ${PAGE_WIDTH};
  margin: 0 auto;
  padding: 0 ${PAGE_GUTTER};
`

/**
 * Heading in the narrow column, content in the wide one
 */
export const SplitContainer = styled(CityContainer)`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 1.5rem clamp(2rem, 5vw, 5rem);

  /* Stays in view next to a long list */
  > h2 {
    position: sticky;
    top: 7rem;
    align-self: start;
  }

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);

    > h2 {
      position: static;
    }
  }
`

export const CityTitle = styled.h2`
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: clamp(1.75rem, 3.4vw, 2.5rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin: 0 0 ${({ $mb }) => $mb || '1.5rem'};
  text-wrap: balance;
`

export const CityText = styled.p`
  font-size: 1.125rem;
  line-height: 1.65;
  max-width: 65ch;
  margin: 0 0 1.25rem;

  &:last-child {
    margin-bottom: 0;
  }
`

const linkStyles = css`
  color: ${FORGE_COLORS.ember};
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;

  &:hover {
    color: ${FORGE_COLORS.emberDark};
    text-decoration-thickness: 2px;
  }
`

/** Link to another page of the site, keeps the language */
export const TextLink = styled(Link)(linkStyles)

/** Phone, e-mail and links that leave the site */
export const TextAnchor = styled.a(linkStyles)

/** A few links next to each other below a text */
export const TextLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  font-size: 1.125rem;
  line-height: 1.65;
`
