import { css } from '@emotion/react'
import styled from '@emotion/styled'

import {
  CityText,
  FORGE_COLORS,
  FORGE_MEDIA,
  FORGE_TYPOGRAPHY,
} from 'components/Cities/styles'

const sideBySide = css`
  > div {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 0 clamp(2rem, 5vw, 5rem);
  }

  ${FORGE_MEDIA.tablet} {
    > div {
      display: block;
    }
  }
`

export const Questions = styled.div`
  > div + div {
    margin-top: 1.75rem;
    padding-top: 1.75rem;
    border-top: 1px solid ${FORGE_COLORS.cardBorder};
  }

  ${({ $wide }) => $wide && sideBySide}
`

export const Question = styled.h3`
  font-family: ${FORGE_TYPOGRAPHY.body};
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.35;
  margin: 0 0 0.5rem;
`

export const Answer = styled(CityText)`
  margin: 0;
`
