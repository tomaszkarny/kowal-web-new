/**
 * Dane miast obsługiwanych przez warsztat kowalski
 * Używane do generowania lokalnych stron SEO
 */

const CITIES = [
  {
    id: 'bialystok',
    slug: {
      pl: 'bialystok',
      en: 'bialystok'
    },
    name: {
      pl: 'Białystok',
      en: 'Białystok'
    },
    // nazwa po przyimku „w”
    nameIn: {
      pl: 'Białymstoku',
      en: 'Białystok'
    },
    region: {
      pl: 'województwo podlaskie',
      en: 'Podlaskie Voivodeship'
    },
    population: 297554,
    priority: 1, // dla SEO - im wyższy tym ważniejszy
    coordinates: {
      lat: 53.1325,  // Białystok city center
      lng: 23.1688
    },
    heroImage: 'hero-bialystok.webp',
    serviceArea: {
      radius: 50 // km - promień obsługi dla Białegostoku
    },
    featured: true // czy pokazywać na stronie głównej
  },
  {
    id: 'warszawa',
    slug: {
      pl: 'warszawa',
      en: 'warsaw'
    },
    name: {
      pl: 'Warszawa',
      en: 'Warsaw'
    },
    // nazwa po przyimku „w”
    nameIn: {
      pl: 'Warszawie',
      en: 'Warsaw'
    },
    region: {
      pl: 'województwo mazowieckie',
      en: 'Masovian Voivodeship'
    },
    population: 1794166,
    priority: 2,
    coordinates: {
      lat: 52.2297,
      lng: 21.0122
    },
    heroImage: 'hero-warszawa.webp',
    heroFocus: '60%',
    serviceArea: {
      radius: 150 // km - promień obsługi dla Warszawy
    },
    featured: true
  },
  {
    id: 'suwalki',
    slug: {
      pl: 'suwalki',
      en: 'suwalki'
    },
    name: {
      pl: 'Suwałki',
      en: 'Suwałki'
    },
    // nazwa po przyimku „w”
    nameIn: {
      pl: 'Suwałkach',
      en: 'Suwałki'
    },
    region: {
      pl: 'województwo podlaskie',
      en: 'Podlaskie Voivodeship'
    },
    population: 69827,
    priority: 3,
    coordinates: {
      lat: 54.1020,
      lng: 22.9308
    },
    heroImage: 'hero-suwalki.webp',
    heroFocus: '62%',
    serviceArea: {
      radius: 100 // km - promień obsługi dla Suwałk
    },
    featured: true
  },
  {
    id: 'augustow',
    slug: {
      pl: 'augustow',
      en: 'augustow'
    },
    name: {
      pl: 'Augustów',
      en: 'Augustów'
    },
    // nazwa po przyimku „w”
    nameIn: {
      pl: 'Augustowie',
      en: 'Augustów'
    },
    region: {
      pl: 'województwo podlaskie',
      en: 'Podlaskie Voivodeship'
    },
    population: 30709,
    priority: 4,
    coordinates: {
      lat: 53.8433,
      lng: 23.0181
    },
    heroImage: 'hero-augustow.webp',
    heroFocus: '42%',
    serviceArea: {
      radius: 80 // km - promień obsługi dla Augustowa
    },
    featured: false
  },
  {
    id: 'lomza',
    slug: {
      pl: 'lomza',
      en: 'lomza'
    },
    name: {
      pl: 'Łomża',
      en: 'Łomża'
    },
    // nazwa po przyimku „w”
    nameIn: {
      pl: 'Łomży',
      en: 'Łomża'
    },
    region: {
      pl: 'województwo podlaskie',
      en: 'Podlaskie Voivodeship'
    },
    population: 62918,
    priority: 5,
    coordinates: {
      lat: 53.1781,
      lng: 22.0585
    },
    heroImage: 'hero-lomza.webp',
    heroFocus: '42%',
    serviceArea: {
      radius: 100 // km - promień obsługi dla Łomży
    },
    featured: false
  }
]

/**
 * Pomocnicze funkcje do pracy z danymi miast
 */

// Zwraca miasto po ID
const getCityById = (id) => CITIES.find(city => city.id === id)

// Zwraca miasta według priorytetu
const getCitiesByPriority = () => [...CITIES].sort((a, b) => a.priority - b.priority)

// Zwraca tylko miasta wyróżnione
const getFeaturedCities = () => CITIES.filter(city => city.featured)

// Zwraca miasto po slugu
const getCityBySlug = (slug, language = 'pl') => CITIES.find(city => city.slug[language] === slug)

// Zwraca wszystkie slugi dla sitemap
const getAllCitySlugs = () => {
  const slugs = []
  CITIES.forEach(city => {
    slugs.push({
      pl: city.slug.pl,
      en: city.slug.en,
      id: city.id,
      priority: city.priority
    })
  })
  return slugs
}

// Zwraca miasta w promieniu od punktu
const getCitiesInRadius = (lat, lng, radiusKm) => {
  const toRad = (value) => (value * Math.PI) / 180
  
  return CITIES.filter(city => {
    const R = 6371 // promień Ziemi w km
    const dLat = toRad(city.coordinates.lat - lat)
    const dLng = toRad(city.coordinates.lng - lng)
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat)) * Math.cos(toRad(city.coordinates.lat)) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2)
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const distance = R * c
    
    return distance <= radiusKm
  })
}

// CommonJS exports for compatibility with gatsby-node.js
module.exports = {
  CITIES,
  getCityById,
  getCitiesByPriority,
  getFeaturedCities,
  getCityBySlug,
  getAllCitySlugs,
  getCitiesInRadius,
  default: CITIES
}
