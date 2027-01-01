/**
 * Guides on the service pages: what to settle before placing an order. One
 * file per service, with `pl` and `en` versions.
 *
 * They live here and not in locales/* for the same reason as the city texts:
 * a page gets only its own guide (see createPages in gatsby-node.js).
 *
 * A chapter is a list of blocks. A string is a paragraph, the others are
 *   { facts: [{ title, text }] }
 *   { figures: [{ image | drawing, label, alt, caption }] } - `image` is a path
 *     below src/assets/images, `drawing` a name from DRAWINGS in ServiceGuide.js,
 *     `label` a word written on the drawing if it has room for one
 *   { links: [{ to | href, label }] } - `to` stays on the site
 *
 * The dimensions come from regulations. When one changes, look for it also in
 * cityContent/, galleryGroups.js and in railings.safety of services.json.
 */
const gates = require('./gates')
const fences = require('./fences')
const railings = require('./railings')

const SERVICE_GUIDES = { gates, fences, railings }

/** Paths of all photos in a guide */
const getGuideImages = ({ chapters }) =>
  chapters
    .flatMap(({ blocks }) => blocks)
    .flatMap(({ figures = [] }) => figures)
    .filter(({ image }) => image)
    .map(({ image }) => image)

module.exports = { SERVICE_GUIDES, getGuideImages }
