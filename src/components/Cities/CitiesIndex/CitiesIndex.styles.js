import styled from '@emotion/styled'

import { CitySection, FORGE_COLORS } from '../styles'

export const DistancesSection = styled(CitySection)`
  /* Two lines of the drawing run off the page */
  overflow: hidden;
  background: ${FORGE_COLORS.sectionBg};
`

export const AbroadSection = styled(CitySection)`
  /* The header stays on top of the page */
  scroll-margin-top: 4rem;
`
