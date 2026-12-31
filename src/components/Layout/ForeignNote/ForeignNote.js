import React from 'react'
import { useI18next } from 'gatsby-plugin-react-i18next'

import { LanguageLink } from 'components/Layout/LanguageLink'

import { Note } from './ForeignNote.styles'

/**
 * First line of a Polish page for visitors from abroad who do not read Polish,
 * so always in English. src/html.js decides who sees it.
 */
export function ForeignNote() {
  const { language } = useI18next()
  if (language !== 'pl') return null

  return (
    <Note lang="en">
      <p>
        Gates, railings and fences forged in Poland and delivered abroad.{' '}
        <LanguageLink>View in English</LanguageLink>
      </p>
    </Note>
  )
}
