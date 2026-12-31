import styled from '@emotion/styled'

import { CityText, FORGE_TYPOGRAPHY } from 'components/Cities/styles'

export const StepTitle = styled.h3`
  font-family: ${FORGE_TYPOGRAPHY.body};
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.35;
  margin: 0 0 0.375rem;
`

export const StepList = styled.ol`
  counter-reset: step;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    counter-increment: step;
    display: grid;
    grid-template-columns: 2.75rem minmax(0, 1fr);
    margin: 0;
  }

  li + li {
    margin-top: 1.75rem;
  }

  li::before {
    content: counter(step);
    grid-row: span 2;
    font-family: ${FORGE_TYPOGRAPHY.heading};
    font-size: 2rem;
    font-weight: 600;
    line-height: 0.8;
  }

  ${CityText} {
    margin: 0;
  }
`
