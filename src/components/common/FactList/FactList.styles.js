import styled from '@emotion/styled'

import { FORGE_COLORS, FORGE_MEDIA } from 'components/Cities/styles'

export const Facts = styled.dl`
  margin: 0;
  font-size: 1.125rem;
  line-height: 1.6;

  > div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 0.25rem 1.5rem;
    padding: 1.125rem 0;
    border-top: 1px solid ${FORGE_COLORS.cardBorder};
  }

  > div:first-of-type {
    padding-top: 0;
    border-top: 0;
  }

  dt {
    font-weight: 700;
  }

  dd {
    margin: 0;
  }

  ${FORGE_MEDIA.mobile} {
    > div {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`
