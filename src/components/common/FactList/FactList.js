import React from 'react'

import { Facts } from './FactList.styles'

/**
 * Names on the left, what they mean on the right
 *
 * @param {Array<{title: string, text: string}>} items
 */
export function FactList({ items, className }) {
  return (
    <Facts className={className}>
      {items.map(({ title, text }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </Facts>
  )
}
