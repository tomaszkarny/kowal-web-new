import styled from '@emotion/styled'

import { CityTitle, FORGE_MEDIA } from 'components/Cities/styles'
import { FactList } from 'components/common/FactList'

export const Types = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3rem clamp(2rem, 5vw, 5rem);
  margin-top: 2.5rem;

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const TypeTitle = styled(CityTitle)`
  font-size: 1.625rem;
  margin: 1.75rem 0 0.75rem;
`

export const TypeFacts = styled(FactList)`
  margin-top: 1.75rem;

  /* Values are short enough to stay beside their names on phones */
  ${FORGE_MEDIA.mobile} {
    > div {
      grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
      padding: 0.75rem 0;
    }
  }
`
