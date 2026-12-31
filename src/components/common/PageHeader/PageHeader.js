import React from 'react'

import { CityContainer } from 'components/Cities/styles'
import { HeroLead, HeroTitle } from 'components/common/PageHero/PageHero.styles'

import { HeaderSection } from './PageHeader.styles'

/**
 * Top of a page without a photo
 *
 * @param {string} title - Page heading
 * @param {string} [lead] - One or two sentences below it
 * @param {React.ReactNode} [children] - Buttons and links
 */
export function PageHeader({ title, lead, children }) {
  return (
    <HeaderSection>
      <CityContainer>
        <HeroTitle>{title}</HeroTitle>
        {lead && <HeroLead>{lead}</HeroLead>}
        {children}
      </CityContainer>
    </HeaderSection>
  )
}
