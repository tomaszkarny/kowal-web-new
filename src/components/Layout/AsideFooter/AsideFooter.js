import React from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { useI18next } from 'gatsby-plugin-react-i18next'

import { BUSINESS_NAME_ML } from 'consts/contactDetails'
import { keepTogether } from 'utils/polishTypography'
import { Copyright } from 'components/Layout/AsideFooter/AsideFooter.styles'

export function AsideFooter() {
  const { language } = useI18next()
  // Year of the build: the same in the HTML and in the browser
  const { siteBuildMetadata } = useStaticQuery(graphql`
    query BuildYearQuery {
      siteBuildMetadata {
        buildTime(formatString: "YYYY")
      }
    }
  `)

  return (
    <Copyright>
      © {siteBuildMetadata.buildTime}{' '}
      {keepTogether(BUSINESS_NAME_ML[language])}
    </Copyright>
  )
}
