import React from 'react'

import {
  StyledHamburger,
  InnerHamburger,
} from 'components/Layout/Hamburger/Hamburger.styles'

export function Hamburger({ isOpen, label, onClick }) {
  return (
    <StyledHamburger
      type="button"
      aria-label={label}
      aria-controls="main-navigation"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      <InnerHamburger isOpen={isOpen} />
    </StyledHamburger>
  )
}
