import styled from '@emotion/styled'

import { FORGE_COLORS, PAGE_GUTTER, PAGE_WIDTH } from 'components/Cities/styles'

export const Note = styled.div`
  display: none;
  background: ${FORGE_COLORS.iron};
  color: ${FORGE_COLORS.white};

  html[data-foreign] & {
    display: block;
  }

  p {
    max-width: ${PAGE_WIDTH};
    margin: 0 auto;
    padding: 0.75rem ${PAGE_GUTTER};
    font-size: 1.0625rem;
    line-height: 1.45;
  }

  a {
    color: inherit;
    font-weight: 700;
    text-underline-offset: 0.2em;
  }

  a:focus-visible {
    outline-color: ${FORGE_COLORS.white};
  }
`
