import React from 'react'

import { CityContainer, TextLink } from 'components/Cities/styles'

import { RowSection, RowTitle, RowLinks } from './LinkRow.styles'

/**
 * Links to related pages in one line, at the bottom of a page
 *
 * @param {string} title
 * @param {Array<{to: string, label: string}>} links
 */
export function LinkRow({ title, links }) {
  return (
    <RowSection>
      <CityContainer>
        <RowTitle>{title}</RowTitle>
        <RowLinks>
          {links.map(({ to, label }) => (
            <li key={to}>
              <TextLink to={to}>{label}</TextLink>
            </li>
          ))}
        </RowLinks>
      </CityContainer>
    </RowSection>
  )
}
