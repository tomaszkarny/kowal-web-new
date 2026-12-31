import React, { useState, useRef } from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { Hamburger } from 'components/Layout/Hamburger/Hamburger'
import { LanguageLink } from 'components/Layout/LanguageLink'
import { NavLink } from 'components/Layout/NavLink/NavLink'
import { NavLinkData } from 'components/Layout/NavLink/NavLinkData'
import { StyledNavLink } from 'components/Layout/NavLink/NavLink.styles'
import {
  Header,
  HeaderInner,
  Wordmark,
  CallLink,
  Navigation,
  NavItems,
  MenuLanguage,
  HeaderLanguage,
  HeaderPhone,
} from 'components/Layout/MainNav/MainNav.styles'

import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'
import { useOnClickOutside } from 'utils/hooks/useOnClickOutside'

export function MainNav() {
  const { t } = useTranslation('common')
  const [isOpen, setOpen] = useState(false)
  const node = useRef()

  useOnClickOutside(node, () => setOpen(false))

  return (
    <Header ref={node}>
      <HeaderInner>
        <Wordmark to="/" onClick={() => setOpen(false)}>
          Tadeusz Karny
          <span>{t('craft')}</span>
        </Wordmark>
        <CallLink href={PHONE_LINK}>{t('call')}</CallLink>
        <Hamburger
          label={t('menu')}
          onClick={() => setOpen(!isOpen)}
          isOpen={isOpen}
        />
        <Navigation id="main-navigation" isOpen={isOpen}>
          <NavItems>
            {NavLinkData.map(({ to, translationKey }) => (
              <li key={to}>
                <NavLink
                  text={t(translationKey)}
                  to={to}
                  onClick={() => setOpen(false)}
                />
              </li>
            ))}
            <MenuLanguage>
              <StyledNavLink as={LanguageLink} onClick={() => setOpen(false)} />
            </MenuLanguage>
          </NavItems>
        </Navigation>
        <HeaderLanguage as={LanguageLink} short />
        <HeaderPhone href={PHONE_LINK}>{PHONE_NUMBER}</HeaderPhone>
      </HeaderInner>
    </Header>
  )
}
