import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import { HeroLead, HeroTitle } from 'components/common/PageHero/PageHero.styles'

export const HeaderSection = styled.section`
  padding: clamp(2.25rem, 6vw, 5rem) 0 clamp(2rem, 4vw, 3rem);
  color: ${FORGE_COLORS.iron};

  ${HeroTitle} {
    max-width: 21ch;
  }

  ${HeroLead} {
    max-width: 56ch;
  }
`
