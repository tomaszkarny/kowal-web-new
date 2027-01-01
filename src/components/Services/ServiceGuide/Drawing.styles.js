import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'

/** What the drawings of a guide have in common. They fill the same width. */
export const Drawing = styled.svg`
  display: block;
  width: 100%;
  height: auto;
`

export const Iron = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.iron};
  stroke-width: ${({ $width }) => $width};
`

/** Ground, edges of walls and lines that lead to a label */
export const ThinLine = styled.path`
  fill: none;
  stroke: ${FORGE_COLORS.textSecondary};
  stroke-width: 1;
`

export const Concrete = styled.path`
  fill: ${FORGE_COLORS.cardBorder};
`

export const Label = styled.text`
  fill: ${FORGE_COLORS.iron};
  font-size: 12px;
`
