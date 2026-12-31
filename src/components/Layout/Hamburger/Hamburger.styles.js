import styled from '@emotion/styled'

import { FORGE_COLORS } from 'components/Cities/styles'
import { mq } from 'utils/mediaQueries'

export const StyledHamburger = styled.button`
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  margin-right: -0.75rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;

  ${mq('medium')} {
    display: none;
  }
`

export const InnerHamburger = styled.span`
  position: relative;
  width: 1.5rem;
  height: 2px;
  background-color: ${({ isOpen }) =>
    isOpen ? 'transparent' : FORGE_COLORS.iron};

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: ${FORGE_COLORS.iron};
    transition: transform 0.2s;
  }

  &::before {
    transform: ${({ isOpen }) => (isOpen ? 'rotate(45deg)' : 'translateY(-7px)')};
  }

  &::after {
    transform: ${({ isOpen }) => (isOpen ? 'rotate(-45deg)' : 'translateY(7px)')};
  }
`
