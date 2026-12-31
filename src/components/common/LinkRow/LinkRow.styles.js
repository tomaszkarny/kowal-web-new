import styled from '@emotion/styled'

import {
  CitySection,
  FORGE_COLORS,
  FORGE_TYPOGRAPHY,
} from 'components/Cities/styles'

export const RowSection = styled(CitySection)`
  padding: 2rem 0;
  border-top: 1px solid ${FORGE_COLORS.cardBorder};

  > div {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.75rem 2rem;
  }
`

export const RowTitle = styled.h2`
  font-family: ${FORGE_TYPOGRAPHY.body};
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.5;
  margin: 0;
`

export const RowLinks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  list-style: none;
  font-size: 1.125rem;
  line-height: 1.5;
  margin: 0;
  padding: 0;

  li {
    margin: 0;
  }
`
