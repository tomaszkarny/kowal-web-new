import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'

export const MapFrame = styled.div`
  display: grid;
  height: clamp(20rem, 45vw, 32rem);
  margin-top: 1.5rem;
  background: ${FORGE_COLORS.cardBorder};

  /* LoadScript puts an empty element before the map */
  > * {
    grid-area: 1 / 1;
  }
`

export const MapMessage = styled.p`
  place-self: center;
  margin: 0;
  padding: 1rem;
  font-size: 1.0625rem;
`

export const MarkerInfo = styled.p`
  margin: 0;
  color: ${FORGE_COLORS.iron};
  font-size: 0.9375rem;
  line-height: 1.5;
`

export const mapSize = { width: '100%', height: '100%' }
