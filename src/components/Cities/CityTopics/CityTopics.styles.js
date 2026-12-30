import styled from '@emotion/styled'
import { Link } from 'gatsby-plugin-react-i18next'

import {
  FORGE_COLORS,
  FORGE_MEDIA,
  FORGE_RADIUS,
  FORGE_SHADOWS,
  FORGE_SPACING,
  FORGE_TYPOGRAPHY,
  SITE_COLORS,
} from '../styles'

export const TopicPhoto = styled.div`
  .gatsby-image-wrapper {
    display: block;
    height: 100%;
  }
`

export const TopicCard = styled.article`
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: ${FORGE_COLORS.white};
  border: 1px solid ${FORGE_COLORS.cardBorder};
  border-top: 3px solid ${FORGE_COLORS.iron};
  border-radius: ${FORGE_RADIUS.cardWithCorner};
  box-shadow: ${FORGE_SHADOWS.cardSubtle};
  overflow: hidden;

  &:not(:last-child) {
    margin-bottom: ${FORGE_SPACING.xl};
  }

  /* Every second photo sits on the right */
  &:nth-of-type(even) ${TopicPhoto} {
    order: 1;
  }

  ${FORGE_MEDIA.tablet} {
    grid-template-columns: 1fr;

    &:nth-of-type(even) ${TopicPhoto} {
      order: 0;
    }
  }
`

export const TopicBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;

  ${FORGE_MEDIA.tablet} {
    padding: ${FORGE_SPACING.lg};
  }
`

export const TopicTitle = styled.h2`
  color: ${FORGE_COLORS.iron};
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: 1.6rem;
  line-height: 1.3;
  margin: 0 0 ${FORGE_SPACING.md};

  ${FORGE_MEDIA.tablet} {
    font-size: 1.4rem;
  }
`

export const TopicText = styled.p`
  color: ${FORGE_COLORS.iron};
  line-height: 1.7;
  margin: 0 0 ${FORGE_SPACING.md};
`

export const TopicLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${FORGE_SPACING.xs} ${FORGE_SPACING.lg};
`

export const TopicLink = styled(Link)`
  color: ${SITE_COLORS.primaryHover};
  font-weight: 600;
  padding: 0.25rem 0;

  &:hover {
    color: ${FORGE_COLORS.iron};
  }
`
