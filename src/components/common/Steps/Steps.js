import React from 'react'

import { CityText } from 'components/Cities/styles'

import { StepList, StepTitle } from './Steps.styles'

/**
 * Steps that follow one another, such as placing an order
 *
 * @param {Array<{title: string, text: string}>} items
 */
export function Steps({ items }) {
  return (
    <StepList>
      {items.map(({ title, text }) => (
        <li key={title}>
          <StepTitle>{title}</StepTitle>
          <CityText>{text}</CityText>
        </li>
      ))}
    </StepList>
  )
}
