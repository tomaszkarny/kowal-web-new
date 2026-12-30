/**
 * Texts of the city pages, one file per city with `pl` and `en` versions.
 *
 * They live here and not in locales/*, because every page ships all locale
 * namespaces, while this content is passed only to its own page
 * (see createPages in gatsby-node.js).
 */
const bialystok = require('./bialystok')
const lomza = require('./lomza')
const warszawa = require('./warszawa')
const suwalki = require('./suwalki')
const augustow = require('./augustow')

const CITY_CONTENT = { bialystok, lomza, warszawa, suwalki, augustow }

// Returns the content for one page with {{distance}} filled in from city data
const getCityContent = (city, language) => {
  const content = CITY_CONTENT[city.id]?.[language]
  if (!content) return null

  return JSON.parse(
    JSON.stringify(content).replace(/\{\{distance\}\}/g, city.distance)
  )
}

module.exports = { getCityContent }
