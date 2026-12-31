import styled from '@emotion/styled'
import { Link } from 'gatsby-plugin-react-i18next'

import {
  FORGE_COLORS,
  FORGE_TYPOGRAPHY,
  PAGE_GUTTER,
  PAGE_WIDTH,
  TextAnchor,
} from 'components/Cities/styles'
import { heatOnHover } from 'components/common/animations/hotMetal'
import { StyledNavLink } from 'components/Layout/NavLink/NavLink.styles'
import { mq } from 'utils/mediaQueries'

export const HEADER_HEIGHT = '4.5rem'

export const Header = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 9;
  background: ${FORGE_COLORS.white};
  border-bottom: 1px solid ${FORGE_COLORS.cardBorder};
`

export const HeaderInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(0.75rem, 4vw, 1.5rem);
  max-width: ${PAGE_WIDTH};
  height: calc(${HEADER_HEIGHT} - 1px);
  margin: 0 auto;
  padding: 0 ${PAGE_GUTTER};
`

export const Wordmark = styled(Link)`
  color: ${FORGE_COLORS.iron};
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: clamp(1.25rem, 6.2vw, 1.5rem);
  font-weight: 600;
  line-height: 1.1;
  text-decoration: none;
  white-space: nowrap;

  span {
    display: block;
    color: ${FORGE_COLORS.textSecondary};
    font-family: ${FORGE_TYPOGRAPHY.body};
    font-size: 0.9375rem;
    font-weight: 400;
    line-height: 1.3;
  }
`

/** On phones, always at hand next to the menu button */
export const CallLink = styled(TextAnchor)`
  margin-left: auto;
  padding: 0.75rem 0;
  font-size: 1.0625rem;
  font-weight: 700;

  ${mq('medium')} {
    display: none;
  }
`

export const Navigation = styled.nav`
  position: fixed;
  inset: ${HEADER_HEIGHT} 0 0;
  overflow-y: auto;
  padding: 1rem ${PAGE_GUTTER} 2rem;
  background: ${FORGE_COLORS.white};
  /* Hidden, not only moved away, so the closed menu cannot take the focus */
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};

  ${mq('medium')} {
    position: static;
    overflow: visible;
    padding: 0;
    visibility: visible;
  }
`

export const NavItems = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    margin: 0;
    border-bottom: 1px solid ${FORGE_COLORS.cardBorder};
  }

  ${mq('medium')} {
    display: flex;
    gap: clamp(1rem, 1.7vw, 1.375rem);

    li {
      border: 0;
    }

    /* On wide screens the company name leads to the home page */
    li:first-of-type {
      display: none;
    }
  }
`

/** Last in the menu of a phone, with the whole name of the language */
export const MenuLanguage = styled.li`
  ${mq('medium')} {
    display: none;
  }
`

/** Next to the menu of a computer, only the code of the language */
export const HeaderLanguage = styled(StyledNavLink)`
  display: none;

  ${mq('medium')} {
    display: block;
  }
`

/** On screens wide enough for it to fit next to the menu */
export const HeaderPhone = styled.a`
  display: none;
  padding: 0.5rem 0.875rem;
  border: 2px solid ${FORGE_COLORS.iron};
  border-radius: 3px;
  color: ${FORGE_COLORS.iron};
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
  text-decoration: none;
  white-space: nowrap;
  ${heatOnHover}

  ${mq('large')} {
    display: block;
  }

  &:hover {
    border-color: ${FORGE_COLORS.ember};
  }
`
