import styled from '@emotion/styled'

import {
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  FORGE_TYPOGRAPHY,
} from 'components/Cities/styles'
import { HOT } from 'components/common/animations/hotMetal'

export const PhoneLink = styled.a`
  display: inline-block;
  color: ${FORGE_COLORS.ember};
  font-family: ${FORGE_TYPOGRAPHY.heading};
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    color: ${FORGE_COLORS.emberDark};
  }
`

/** Dark end of the page, on which the phone number is the hot metal */
export const ContactSection = styled(CitySection)`
  background: ${FORGE_COLORS.iron};
  color: ${FORGE_COLORS.textOnDark};
  /* The header stays on top of the page */
  scroll-margin-top: 4rem;

  ${CityTitle} {
    color: ${FORGE_COLORS.white};
  }

  ${PhoneLink} {
    color: ${HOT};
  }

  dl + ${CityText} {
    margin: 2rem 0 1.25rem;
  }

  dl dt {
    color: ${FORGE_COLORS.textSecondaryOnDark};
  }

  dd a {
    color: ${FORGE_COLORS.white};
  }

  dd a:hover,
  ${PhoneLink}:hover {
    color: ${FORGE_COLORS.white};
  }

  a:focus-visible {
    outline-color: ${FORGE_COLORS.white};
  }
`
