import styled from '@emotion/styled'

import {
  Label,
  Line,
  Tick,
} from 'components/common/DimensionLine/DimensionLine.styles'
import { drawingStages } from 'components/common/animations/hotMetal'

import { FORGE_COLORS, FORGE_MEDIA, FORGE_TYPOGRAPHY, TextLink } from '../styles'

export const Ladder = styled.div`
  --names: 12rem;
  position: relative;
  padding-top: 2.5rem;
  color: ${FORGE_COLORS.iron};
  ${drawingStages(Line, Tick, Label)}

  ${FORGE_MEDIA.tablet} {
    --names: 0rem;
  }
`

export const Workshop = styled.p`
  position: absolute;
  top: 0;
  left: var(--names);
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`

// Starts at the workshop, as wide as the distance with free delivery
export const FreeZone = styled.div`
  position: absolute;
  inset: 2.5rem auto 2.25rem var(--names);
  width: calc((100% - var(--names)) * ${({ $share }) => $share});
  background: ${FORGE_COLORS.white};
  border-left: 1px solid ${FORGE_COLORS.iron};

  span {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    font-size: 1.0625rem;
    line-height: 1.5;
    white-space: nowrap;
  }
`

export const Rungs = styled.ul`
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0 0 3.25rem;
`

export const Rung = styled.li`
  display: grid;
  grid-template-columns: var(--names) minmax(0, 1fr);
  margin: 0;
  padding: 0.75rem 0;

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: minmax(0, 1fr);
    padding: 1rem 0 0.5rem;
  }
`

export const CityLink = styled(TextLink)`
  align-self: end;
  justify-self: start;
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: 1.625rem;
  font-weight: 600;
  line-height: 1;

  ${FORGE_MEDIA.tablet} {
    margin-left: 0.75rem;
  }
`

export const Distance = styled.div`
  --label-height: 2rem;
  --start: 0s;
  --time: ${({ $share }) => `${($share * 1.6).toFixed(2)}s`};
  position: relative;
  width: ${({ $share }) => `${$share * 100}%`};

  ${Label} {
    justify-content: flex-start;
    padding-left: 0.75rem;
    font-size: 1.125rem;
    font-weight: 400;
  }
`
