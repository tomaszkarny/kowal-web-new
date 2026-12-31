import React from 'react'
import { Link, useI18next } from 'gatsby-plugin-react-i18next'

const LANGUAGE_NAMES = { pl: 'Polski', en: 'English' }

/**
 * Link to this page in the other language
 *
 * @param {boolean} [short] - Two letters where the whole name has no room
 * @param {React.ReactNode} [children] - Replaces the name of the language
 */
export function LanguageLink({ short, children, ...props }) {
  const { languages, language, originalPath } = useI18next()
  const other = languages.find(lng => lng !== language)
  // Path of this page without the language prefix
  const path = (originalPath || '/').replace(/^\/en\//, '/')
  const name = LANGUAGE_NAMES[other]
  const code = other.toUpperCase()

  return (
    <Link
      {...props}
      to={path}
      language={other}
      lang={other}
      aria-label={short ? `${name} (${code})` : undefined}
    >
      {children || (short ? code : name)}
    </Link>
  )
}
