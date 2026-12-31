import React from 'react'
import { Link } from 'gatsby-plugin-react-i18next'
import { StyledNavLink } from 'components/Layout/NavLink/NavLink.styles'

export function NavLink({ text, onClick, to }) {
  return (
    <StyledNavLink
      as={Link} // keeps the language of the page
      to={to}
      onClick={onClick}
      activeClassName="current-page"
      partiallyActive={to !== '/'} // a city page belongs to "Delivery"
    >
      {text}
    </StyledNavLink>
  )
}
