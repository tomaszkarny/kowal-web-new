/**
 * When the content of each page last changed, published as `lastmod` in the
 * sitemap. Google uses these dates only while they are accurate, so change one
 * together with the texts, photos or links of its page, never for style or code.
 */
const LAST_SITE_WIDE_CHANGE = '2026-12-31'

// Polish paths; the English version of a page shares its date
const CHANGED_LATER = {
  // '/cities/bialystok/': '2027-01-15',
}

const getPageDate = polishPath =>
  CHANGED_LATER[polishPath] || LAST_SITE_WIDE_CHANGE

module.exports = { getPageDate }
