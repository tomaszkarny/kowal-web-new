import styled from '@emotion/styled'

import {
  FORGE_COLORS,
  FORGE_MEDIA,
  FORGE_TYPOGRAPHY,
  PAGE_GUTTER,
  PAGE_WIDTH,
} from 'components/Cities/styles'
import { HOT } from 'components/common/animations/hotMetal'

export const StyledFooter = styled.footer`
  background: ${FORGE_COLORS.ironDark};
  color: ${FORGE_COLORS.textOnDark};
  padding: clamp(3rem, 6vw, 5rem) 0 2rem;

  a:focus-visible {
    outline-color: ${FORGE_COLORS.white};
  }
`

export const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(13rem, 100%), 1fr));
  gap: 2.5rem clamp(1.5rem, 4vw, 3.5rem);
  max-width: ${PAGE_WIDTH};
  margin: 0 auto;
  padding: 0 ${PAGE_GUTTER};

  /* On phones the two short lists share a row */
  ${FORGE_MEDIA.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    > :nth-of-type(-n + 2) {
      grid-column: 1 / -1;
    }
  }
`

export const FooterTitle = styled.h2`
  color: ${FORGE_COLORS.white};
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.25;
  margin: 0 0 1rem;
`

export const FooterList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 1.0625rem;
  line-height: 1.45;

  li {
    margin: 0 0 0.625rem;
  }

  a {
    color: inherit;
    text-decoration: none;
    /* Heats up at once, cools down slowly */
    transition: color 0.9s ease-out;

    &:hover {
      color: ${HOT};
      transition-duration: 0.1s;
    }
  }
`
