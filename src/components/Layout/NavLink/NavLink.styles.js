import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import { heatOnHover } from 'components/common/animations/hotMetal'
import { mq } from 'utils/mediaQueries'

/**
 * NavLink.js renders it as the Link that keeps the language of the page
 */
export const StyledNavLink = styled.a`
  display: block;
  padding: 0.875rem 0;
  color: ${FORGE_COLORS.iron};
  font-size: 1.1875rem;
  line-height: 1.3;
  text-decoration: none;
  white-space: nowrap;
  ${heatOnHover}

  ${mq('medium')} {
    padding: 0.5rem 0;
    border-bottom: 2px solid transparent;
    font-size: 1rem;
  }

  &.current-page {
    border-color: ${FORGE_COLORS.ember};
    font-weight: 700;
  }
`
