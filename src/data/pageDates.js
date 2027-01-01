/**
 * When the content of each page last changed, published as `lastmod` in the
 * sitemap. Google uses these dates only while they are accurate, so change one
 * together with the texts, photos or links of its page, never for style or code.
 */
const LAST_SITE_WIDE_CHANGE = '2026-12-31'

// Polish paths; the English version of a page shares its date
const CHANGED_LATER = {
  '/': '2027-01-02',
  '/cities/augustow/': '2027-01-02',
  '/cities/suwalki/': '2027-01-02',
  '/contact/': '2027-01-02',
  '/faq/': '2027-01-02',
  '/gallery/': '2027-01-02',
  '/gallery/wrought-iron-fences/': '2027-01-02',
  '/gallery/wrought-iron-gates/': '2027-01-02',
  '/gallery/wrought-iron-railings/': '2027-01-02',
  '/services/custom-fences/': '2027-01-02',
  '/services/custom-gates/': '2027-01-02',
  '/services/custom-railings/': '2027-01-02',
}

const getPageDate = polishPath =>
  CHANGED_LATER[polishPath] || LAST_SITE_WIDE_CHANGE

module.exports = { getPageDate }
