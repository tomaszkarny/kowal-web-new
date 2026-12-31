import React from 'react'
import { graphql } from 'gatsby'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { TextLink } from 'components/Cities/styles'
import { Layout } from 'components/Layout/Layout'
import { EnhancedSEO } from 'components/SEO/EnhancedSEO'
import { HeroActions } from 'components/common/PageHero'
import { PageHeader } from 'components/common/PageHeader'

/**
 * NotFoundPage component - Custom 404 page
 * Automatically used by Gatsby for 404 errors
 */
function NotFoundPage() {
  const { t } = useTranslation(['common', 'services'])

  const links = [
    { to: '/', label: t('goHome') },
    { to: '/gallery/', label: t('gallery') },
    { to: '/services/custom-gates/', label: t('services:related.gates') },
    { to: '/services/custom-railings/', label: t('services:related.railings') },
    { to: '/services/custom-fences/', label: t('services:related.fences') },
    { to: '/contact/', label: t('contact') },
  ]

  return (
    <Layout>
      <PageHeader title={t('notFoundTitle')} lead={t('notFoundMessage')}>
        <HeroActions>
          {links.map(({ to, label }) => (
            <TextLink key={to} to={to}>
              {label}
            </TextLink>
          ))}
        </HeroActions>
      </PageHeader>
    </Layout>
  )
}

export default NotFoundPage

// SEO Metadata for the 404 page - z SEO-przyjaznym tytułem
export function Head({ location, pageContext }) {
  // Get language from pageContext instead of useI18next
  const language = pageContext?.language || 'pl';
  
  // Użyj SEO-przyjaznego tytułu zamiast "Page Not Found"
  // To zapobiegnie problemom z indeksacją Google i migotaniem tytułu 404
  const seoTitle = language === 'en'
    ? 'Tadeusz Karny - Artistic Blacksmith'
    : 'Kowalstwo Artystyczne - Tadeusz Karny';
    
  const descriptionFallback = language === 'en'
    ? "The page you're looking for is currently unavailable. Please use navigation menu."
    : 'Strona której szukasz jest aktualnie niedostępna. Skorzystaj z menu nawigacyjnego.';

  return (
    <EnhancedSEO
      title={seoTitle}
      description={descriptionFallback}
      pathname={location.pathname}
      pageType="other" // zmiana z "error" na "other" dla lepszej indeksacji
      noindex // prevent indexing of 404 page
    />
  );
}

// Required for i18n support
export const query = graphql`
  query($language: String!) {
    locales: allLocale(filter: { language: { eq: $language } }) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`
