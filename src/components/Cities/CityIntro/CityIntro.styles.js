import styled from '@emotion/styled'

import { FORGE_COLORS, FORGE_SPACING } from '../styles'

export const IntroText = styled.p`
  color: ${FORGE_COLORS.iron};
  font-size: 1.1rem;
  line-height: 1.7;
  margin: 0 0 ${FORGE_SPACING.md};

  &:last-child {
    margin-bottom: 0;
  }
`
