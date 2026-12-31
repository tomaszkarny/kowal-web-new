import React from 'react'

import { AddressPart } from './Address.styles'

/**
 * Postal address that breaks into lines only after a comma
 *
 * @param {string} text - Such as "Hryniewicze 31, 15-378 Białystok, Polska"
 */
export function Address({ text }) {
  return text.split(', ').map((part, index) => (
    <React.Fragment key={part}>
      {index > 0 && ', '}
      <AddressPart>{part}</AddressPart>
    </React.Fragment>
  ))
}
