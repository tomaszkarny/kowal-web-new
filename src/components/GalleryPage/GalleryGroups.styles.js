import styled from '@emotion/styled'

import { CityContainer, CityText, FORGE_MEDIA } from 'components/Cities/styles'
import { HEADER_HEIGHT } from 'components/Layout/MainNav/MainNav.styles'

export const Groups = styled(CityContainer)`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(3.5rem, 7vw, 6rem);
  padding-top: clamp(2rem, 4vw, 3rem);
  padding-bottom: clamp(3rem, 6.5vw, 5.5rem);
`

// Header and the bar with links, which stays below it on computers
export const Group = styled.section`
  scroll-margin-top: calc(${HEADER_HEIGHT} + 6rem);

  ${FORGE_MEDIA.tablet} {
    scroll-margin-top: calc(${HEADER_HEIGHT} + 1.5rem);
  }
`

export const GroupIntro = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 1rem clamp(2rem, 5vw, 5rem);
  margin-bottom: 1.75rem;

  ${CityText} {
    margin-bottom: 0.5rem;
  }

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`
