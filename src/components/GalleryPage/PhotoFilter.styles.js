import styled from '@emotion/styled'

import {
  FORGE_COLORS,
  FORGE_MEDIA,
  PAGE_GUTTER,
  PAGE_WIDTH,
} from 'components/Cities/styles'
import { HEADER_HEIGHT } from 'components/Layout/MainNav/MainNav.styles'
import {
  coolBackground,
  growLine,
  heatOnHover,
} from 'components/common/animations/hotMetal'

export const FilterBar = styled.div`
  position: sticky;
  top: ${HEADER_HEIGHT};
  z-index: 2;
  background: ${FORGE_COLORS.white};
  border-bottom: 1px solid ${FORGE_COLORS.cardBorder};

  ${FORGE_MEDIA.tablet} {
    position: static;
  }
`

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.75rem;
  max-width: ${PAGE_WIDTH};
  margin: 0 auto;
  padding: 0 ${PAGE_GUTTER};

  & + & {
    font-size: 0.9375rem;
  }
`

export const Filter = styled.button`
  position: relative;
  padding: 0.875rem 0;
  border: 0;
  background: none;
  color: ${FORGE_COLORS.iron};
  font: inherit;
  font-size: 1.0625em;
  line-height: 1.4;
  text-decoration: none;
  cursor: pointer;
  ${heatOnHover}

  span {
    color: ${FORGE_COLORS.textSecondary};
    font-size: 0.9375rem;
  }

  &[aria-pressed='true'] {
    font-weight: 700;

    span {
      font-weight: 400;
    }

    /* A bar fresh from the fire marks the choice */
    &::after {
      content: '';
      position: absolute;
      inset: auto 0 -1px;
      height: 3px;
      background-color: ${FORGE_COLORS.iron};
      transform-origin: left;
      animation: ${growLine} 0.3s ease-out both,
        ${coolBackground} 2s linear both;
    }
  }

  &:focus-visible {
    outline: 3px solid ${FORGE_COLORS.ember};
    outline-offset: -3px;
  }

  @media (prefers-reduced-motion: reduce) {
    &[aria-pressed='true']::after {
      animation: none;
    }
  }
`
