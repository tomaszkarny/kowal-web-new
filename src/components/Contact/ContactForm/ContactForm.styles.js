import styled from '@emotion/styled'
import { css } from '@emotion/react'

import { FORGE_COLORS } from 'components/Cities/styles'
import {
  coolStroke,
  drawPath,
} from 'components/common/animations/hotMetal'

export const Form = styled.form`
  max-width: 40rem;
  margin: 0;
`

export const Field = styled.div`
  margin-bottom: 1.25rem;

  label {
    display: block;
    margin-bottom: 0.375rem;
    font-size: 1.0625rem;
    font-weight: 700;
  }
`

// The frame heats up at once when chosen and cools down slowly afterwards
const inputStyles = css`
  display: block;
  width: 100%;
  padding: 0.75rem 0.875rem;
  border: 1px solid ${FORGE_COLORS.textSecondary};
  border-radius: 0;
  background: ${FORGE_COLORS.white};
  color: ${FORGE_COLORS.iron};
  font: inherit;
  font-size: 1.0625rem;
  line-height: 1.5;
  appearance: none;
  transition: border-color 0.9s ease-out, box-shadow 0.9s ease-out;

  &:focus {
    outline: none;
    border-color: ${FORGE_COLORS.ember};
    box-shadow: inset 0 0 0 1px ${FORGE_COLORS.ember};
    transition-duration: 0.1s;
  }
`

export const Input = styled.input(inputStyles)

export const TextArea = styled.textarea`
  ${inputStyles}
  min-height: 10rem;
  resize: vertical;
`

export const FormError = styled.p`
  margin: 0 0 1.25rem;
  color: ${FORGE_COLORS.emberDark};
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.5;
`

export const Check = styled.svg`
  display: block;
  width: 4rem;
  height: 4rem;
  margin-bottom: 1rem;

  path {
    fill: none;
    stroke: ${FORGE_COLORS.iron};
    stroke-width: 5;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1 2;
    animation: ${drawPath} 0.5s ease-out both, ${coolStroke} 3s linear both;
  }

  @media (prefers-reduced-motion: reduce) {
    path {
      animation: none;
    }
  }
`
