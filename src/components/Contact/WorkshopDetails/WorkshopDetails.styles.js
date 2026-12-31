import styled from '@emotion/styled'

import { FORGE_COLORS, FORGE_MEDIA } from 'components/Cities/styles'

export const Details = styled.dl`
  display: grid;
  grid-template-columns: minmax(8rem, auto) minmax(0, 1fr);
  gap: 0.75rem 1.5rem;
  font-size: 1.125rem;
  line-height: 1.5;
  margin: 0;

  dt {
    color: ${FORGE_COLORS.textSecondary};
    font-weight: 400;
  }

  dd {
    margin: 0;
  }

  ${FORGE_MEDIA.mobile} {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;

    dd {
      margin-bottom: 0.875rem;
    }
  }
`
