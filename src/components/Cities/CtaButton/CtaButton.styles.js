import styled from '@emotion/styled'

import { FORGE_COLORS, FORGE_TYPOGRAPHY } from '../styles'

const { ember, emberDark, iron, white } = FORGE_COLORS

// Filled button for the main action, outlined for the second one
const LOOKS = {
  primary: { fill: ember, text: white, hover: emberDark, hoverText: white },
  secondary: {
    fill: 'transparent',
    text: iron,
    border: iron,
    hover: iron,
    hoverText: white,
  },
  secondaryOnDark: {
    fill: 'transparent',
    text: white,
    border: white,
    hover: white,
    hoverText: iron,
  },
}

// Emotion turns the button into a link only when `as` is not passed on
const OWN_PROPS = ['$variant', 'as']

export const StyledCtaButton = styled('button', {
  shouldForwardProp: prop => !OWN_PROPS.includes(prop),
})`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.25rem;
  padding: 0.75rem 1.5rem;
  border: 2px solid
    ${({ $variant }) => LOOKS[$variant].border || LOOKS[$variant].fill};
  border-radius: 3px;
  background: ${({ $variant }) => LOOKS[$variant].fill};
  color: ${({ $variant }) => LOOKS[$variant].text};
  font-family: ${FORGE_TYPOGRAPHY.body};
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s,
    color 0.15s;

  &:hover {
    border-color: ${({ $variant }) => LOOKS[$variant].hover};
    background: ${({ $variant }) => LOOKS[$variant].hover};
    color: ${({ $variant }) => LOOKS[$variant].hoverText};
  }
`
