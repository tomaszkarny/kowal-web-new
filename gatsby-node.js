/**
 * Gatsby Node API implementation
 * 
 * This file provides customizations for the Gatsby build process.
 * Includes city page generation and other build-time modifications.
 */

const fs = require('fs')
const path = require('path')
const { CITIES } = require('./src/data/cities')
const { getCityContent } = require('./src/data/cityContent')
const { processCityData } = require('./src/utils/cityDistanceCalculator')
const { keepNameAndPhone, keepTogether } = require('./src/utils/polishTypography')

// Simple example to demonstrate the file exists and is properly configured
exports.onPreInit = () => {
  console.log('Gatsby Node APIs are working!');
};

// Polish texts get their non-breaking spaces here, so that nobody has to type
// them into the locale files. SEO tags read those files directly.
exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    Locale: {
      data: {
        resolve: ({ language, data }) =>
          language === 'pl' ? keepTogether(data) : keepNameAndPhone(data),
      },
    },
  })
}

// Validation function for city data
const validateCityData = (city, reporter) => {
  const errors = []
  
  // Check required fields
  if (!city.id) errors.push(`Missing id for city`)
  if (!city.name || !city.name.pl || !city.name.en) errors.push(`Missing name translations for city ${city.id}`)
  if (!city.nameIn || !city.nameIn.pl || !city.nameIn.en) errors.push(`Missing nameIn forms for city ${city.id}`)
  if (!city.slug || !city.slug.pl || !city.slug.en) errors.push(`Missing slug translations for city ${city.id}`)
  if (!city.coordinates || typeof city.coordinates.lat !== 'number' || typeof city.coordinates.lng !== 'number') {
    errors.push(`Invalid coordinates for city ${city.id}`)
  }
  if (!city.region || !city.region.pl || !city.region.en) errors.push(`Missing region translations for city ${city.id}`)
  
  // Log errors if any
  if (errors.length > 0) {
    reporter.error(`City validation failed for ${city.id || 'unknown'}:`)
    errors.forEach(error => reporter.error(`  - ${error}`))
    return false
  }
  
  return true
}

// Texts and photo paths for one city page. A gap stops the build, because
// the alternative is publishing a city page without its content.
const getCityPageContent = (city, language, reporter) => {
  const content = getCityContent(city, language)
  if (!content) {
    reporter.panicOnBuild(`No ${language} texts for city ${city.id} in src/data/cityContent`)
    return {}
  }

  const heroImage = `cities/${city.heroImage}`
  const topicImages = content.topics.map(topic => topic.image)
  const photos = [heroImage, ...topicImages]
  photos.forEach(image => {
    if (!fs.existsSync(path.resolve('./src/assets/images', image))) {
      reporter.panicOnBuild(`City ${city.id} (${language}) uses a missing photo: ${image}`)
    }
  })

  // Same treatment as in createResolvers above, titles and descriptions for
  // Google stay as they are
  const texts =
    language === 'pl'
      ? { ...JSON.parse(keepTogether(JSON.stringify(content))), seo: content.seo }
      : content

  return { content: texts, heroImage, topicImages }
}

// Create city pages programmatically
exports.createPages = async ({ actions, reporter }) => {
  const { createPage } = actions
  
  // Create pages for each city
  const cityTemplate = path.resolve('./src/templates/CityPage.js')
  
  let validCities = 0
  let skippedCities = 0
  
  CITIES.forEach(city => {
    try {
      // Validate city data first
      if (!validateCityData(city, reporter)) {
        skippedCities += 1
        return
      }
      
      // Process city data to calculate distances and travel times
      const processedCity = processCityData(city)
      
      // Validate processed city data
      if (!processedCity || !processedCity.distance || !processedCity.travelTime) {
        reporter.error(`Failed to process city data for ${city.id}`)
        skippedCities += 1
        return
      }
    
    // Polish city page - create only the base version (without /pl/ prefix)
    const plPathBase = `/cities/${city.slug.en}/`
    
    // Create base Polish page (without /pl/ prefix)
    console.log(`[gatsby-node] Creating Polish city page: ${plPathBase}`)
    createPage({
      path: plPathBase,
      component: cityTemplate,
      context: {
        city: processedCity,
        ...getCityPageContent(processedCity, 'pl', reporter),
        language: 'pl',
        cityId: city.id,
        i18n: {
          language: 'pl',
          languages: ['pl', 'en'],
          defaultLanguage: 'pl',
          generateDefaultLanguagePage: false,
          routed: false,
          originalPath: plPathBase,
          path: plPathBase
        }
      }
    })
    
    // English city page - use English slug for consistency
    const enPath = `/en/cities/${city.slug.en}/`
    console.log(`[gatsby-node] Creating English city page: ${enPath}`)
    
    createPage({
      path: enPath,
      component: cityTemplate,
      context: {
        city: processedCity,
        ...getCityPageContent(processedCity, 'en', reporter),
        language: 'en',
        cityId: city.id,
        i18n: {
          language: 'en',
          languages: ['pl', 'en'],
          defaultLanguage: 'pl',
          generateDefaultLanguagePage: false,
          routed: true,
          originalPath: `/cities/${city.slug.en}/`,
          path: enPath
        }
      }
    })
    
    validCities += 1
    
    } catch (error) {
      reporter.error(`Error creating pages for city ${city.id}: ${error.message}`)
      skippedCities += 1
    }
  })
  
  reporter.info(`City page generation complete: ${validCities} cities processed, ${skippedCities} skipped`)
  reporter.info(`Created ${validCities * 2} city pages (${validCities} Polish + ${validCities} English)`)
  
  // Create English service pages with English URLs
  const servicePages = [
    {
      plPath: '/services/custom-fences/',
      enPath: '/en/services/custom-fences/',
      component: path.resolve('./src/pages/services/custom-fences.js')
    },
    {
      plPath: '/services/custom-gates/',
      enPath: '/en/services/custom-gates/',
      component: path.resolve('./src/pages/services/custom-gates.js')
    },
    {
      plPath: '/services/custom-railings/',
      enPath: '/en/services/custom-railings/',
      component: path.resolve('./src/pages/services/custom-railings.js')
    }
  ]
  
  servicePages.forEach(({ plPath, enPath, component }) => {
    // Create Polish version (without /pl/ prefix)
    console.log(`[gatsby-node] Creating Polish service page: ${plPath}`)
    createPage({
      path: plPath,
      component,
      context: {
        language: 'pl',
        i18n: {
          language: 'pl',
          languages: ['pl', 'en'],
          defaultLanguage: 'pl',
          generateDefaultLanguagePage: false,
          routed: false,
          originalPath: plPath,
          path: plPath
        }
      }
    })


    // Create English version
    console.log(`[gatsby-node] Creating English service page: ${enPath}`)
    createPage({
      path: enPath,
      component,
      context: {
        language: 'en',
        i18n: {
          language: 'en',
          languages: ['pl', 'en'],
          defaultLanguage: 'pl',
          generateDefaultLanguagePage: false,
          routed: true,
          originalPath: plPath,
          path: enPath
        }
      }
    })
  })

  // Pricing page - EN version
  const pricingComponent = path.resolve('./src/pages/pricing.js')
  console.log('[gatsby-node] Creating English pricing page: /en/pricing/')
  createPage({
    path: '/en/pricing/',
    component: pricingComponent,
    context: {
      language: 'en',
      i18n: {
        language: 'en',
        languages: ['pl', 'en'],
        defaultLanguage: 'pl',
        generateDefaultLanguagePage: false,
        routed: true,
        originalPath: '/pricing/',
        path: '/en/pricing/'
      }
    }
  })
  reporter.info('Created English pricing page at /en/pricing/')

  // Gallery category pages
  const galleryCategoryTemplate = path.resolve('./src/templates/GalleryCategoryPage.js')
  const galleryCategories = [
    { id: 'gates', slug: 'wrought-iron-gates', imagePrefix: 'bramy', imageDir: 'gates' },
    { id: 'balustrades', slug: 'wrought-iron-railings', imagePrefix: 'balu', imageDir: 'balustrades' },
    { id: 'fences', slug: 'wrought-iron-fences', imagePrefix: 'ogrodz', imageDir: 'fences' },
  ]

  galleryCategories.forEach(category => {
    const plPath = `/gallery/${category.slug}/`
    const enPath = `/en/gallery/${category.slug}/`

    console.log(`[gatsby-node] Creating Polish gallery category page: ${plPath}`)
    createPage({
      path: plPath,
      component: galleryCategoryTemplate,
      context: {
        category: category.id,
        categorySlug: category.slug,
        photoPattern: `/^gallery/(${category.imageDir}/|${category.imagePrefix})/`,
        language: 'pl',
        i18n: {
          language: 'pl',
          languages: ['pl', 'en'],
          defaultLanguage: 'pl',
          generateDefaultLanguagePage: false,
          routed: false,
          originalPath: plPath,
          path: plPath
        }
      }
    })

    console.log(`[gatsby-node] Creating English gallery category page: ${enPath}`)
    createPage({
      path: enPath,
      component: galleryCategoryTemplate,
      context: {
        category: category.id,
        categorySlug: category.slug,
        photoPattern: `/^gallery/(${category.imageDir}/|${category.imagePrefix})/`,
        language: 'en',
        i18n: {
          language: 'en',
          languages: ['pl', 'en'],
          defaultLanguage: 'pl',
          generateDefaultLanguagePage: false,
          routed: true,
          originalPath: plPath,
          path: enPath
        }
      }
    })
  })

  reporter.info(`Created ${galleryCategories.length * 2} gallery category pages`)
};

// Add debugging for page creation
exports.onCreatePage = ({ page }) => {
  // Log page creation and context for debugging
  console.log(`[gatsby-node] Creating page: ${page.path}`);
  // City texts are left out, they would flood the log
  const logValue = (key, value) => (key === 'content' ? '(city texts)' : value)
  console.log(`[gatsby-node] Page context:`, JSON.stringify(page.context, logValue, 2));
  
  // Check if language is in pageContext
  if (page.context && page.context.language) {
    console.log(`[gatsby-node] Language detected in pageContext: ${page.context.language}`);
  } else {
    console.log(`[gatsby-node] WARNING: No language in pageContext for ${page.path}`);
  }

  // Ensure EN pages are created properly
  if (page.path.startsWith('/en/')) {
    console.log(`[gatsby-node] EN page created: ${page.path}`);
  }
};

// Debug build completion
exports.onPostBuild = ({ reporter }) => {
  reporter.info('Build completed successfully');
  console.log('All pages should now be available, including /en/* routes');
};

// Removed conflicting redirect - now handled by netlify.toml
// exports.createPages = ({ actions }) => {
//   const { createRedirect } = actions;
//   
//   // Redirect root page to Polish version - MOVED TO NETLIFY.TOML
//   createRedirect({
//     fromPath: `/`,
//     toPath: `/pl/`,
//     redirectInBrowser: true,
//     isPermanent: false, // Use 302 redirect for flexibility
//   });
// };

// We can re-implement lastModified dates for pages in the future
// using a more compatible approach with gatsby-plugin-sitemap

