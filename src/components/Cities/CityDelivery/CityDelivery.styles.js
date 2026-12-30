import styled from '@emotion/styled'
import { Link } from 'gatsby-plugin-react-i18next'

import {
  FORGE_COLORS,
  FORGE_RADIUS,
  FORGE_SPACING,
  SITE_COLORS,
} from '../styles'

export const DeliveryText = styled.p`
  color: ${FORGE_COLORS.iron};
  font-size: 1.1rem;
  line-height: 1.7;
  margin: 0 0 ${FORGE_SPACING.xl};
`

export const MetricsGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: ${FORGE_SPACING.md};
  margin: 0 0 ${FORGE_SPACING.lg};
`

export const Metric = styled.div`
  background: ${FORGE_COLORS.sectionBg};
  border-left: 3px solid
    ${({ $highlight }) => ($highlight ? FORGE_COLORS.ember : FORGE_COLORS.iron)};
  border-radius: ${FORGE_RADIUS.tag};
  color: ${FORGE_COLORS.iron};
  padding: ${FORGE_SPACING.md};

  dt {
    font-size: 0.9rem;
    font-weight: 400;
    margin-bottom: 0.25rem;
  }

  dd {
    font-size: 1.2rem;
    font-weight: 700;
    margin: 0;
  }
`

export const DeliveryNote = styled.p`
  color: ${FORGE_COLORS.iron};
  line-height: 1.7;
  margin: 0;
`

export const QuoteLink = styled(Link)`
  color: ${SITE_COLORS.primaryHover};
  font-weight: 600;

  &:hover {
    color: ${FORGE_COLORS.iron};
  }
`
