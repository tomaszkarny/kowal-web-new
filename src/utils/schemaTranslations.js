/**
 * Schema translations helper for Gatsby Head API context
 * This reads translations directly since useTranslation doesn't work in Head
 */

import {
  BUSINESS_NAME_ML,
  BUSINESS_TYPE,
  PHONE_NUMBER,
  WEBSITE_URL
} from 'consts/contactDetails'
import { buildLanguagePath } from 'consts/languageConfig'
import plSeo from '../../locales/pl/seo.json'
import enSeo from '../../locales/en/seo.json'

const seoTranslations = {
  pl: plSeo,
  en: enSeo
}

/**
 * Get schema translations for the given language
 * @param {string} language - 'pl' or 'en'
 * @returns {object} Schema translations object
 */
export const getSchemaTranslations = (language) => seoTranslations[language]?.schema || seoTranslations.pl.schema

/**
 * Get translated value by key
 * @param {object} translations - The schema translations object
 * @param {string} key - Dot-notation key like 'services.fences.name'
 * @returns {string} Translated string, or the key when it is missing
 */
export const getSchemaValue = (translations, key) => {
  const keys = key.split('.')
  let value = translations

  for (let i = 0; i < keys.length; i += 1) {
    value = value?.[keys[i]]
    if (value === undefined) return key // fallback to key if not found
  }

  return value
}

const SERVICE_PATHS = {
  gates: '/services/custom-gates/',
  railings: '/services/custom-railings/',
  fences: '/services/custom-fences/'
}

/**
 * Get service schema data
 * @param {string} language - 'pl' or 'en'
 * @param {object} options
 * @param {string[]} options.services - Services to describe, all by default
 * @param {string} options.cityName - City served; the whole country when omitted
 * @returns {object} Service schema object
 */
export const getServiceSchemaData = (
  language,
  { services = Object.keys(SERVICE_PATHS), cityName } = {}
) => {
  const schema = getSchemaTranslations(language)
  const t = (key) => getSchemaValue(schema, key)
  const country = language === 'en' ? 'Poland' : 'Polska'

  return {
    "@context": "https://schema.org",
    "@graph": services.map(service => ({
      "@type": "Service",
      "name": t(`services.${service}.name`),
      "description": t(`services.${service}.description`),
      "url": `${WEBSITE_URL}${buildLanguagePath(SERVICE_PATHS[service], language)}`,
      // Same @id as in LocalBusinessSchema, so both describe one company
      "provider": {
        "@type": BUSINESS_TYPE,
        "@id": `${WEBSITE_URL}#localbusiness`,
        "name": BUSINESS_NAME_ML[language],
        "telephone": PHONE_NUMBER,
        "url": WEBSITE_URL
      },
      "areaServed": cityName
        ? { "@type": "City", "name": cityName }
        : { "@type": "Country", "name": country }
    }))
  }
}

/**
 * Get HowTo schema data
 * @param {string} language - 'pl' or 'en'
 * @param {string} schemaType - 'ordering' or 'maintenance'
 * @param {string} businessName - Business name in the given language
 * @param {string} phoneNumber - Business phone number
 * @param {string} websiteUrl - Website URL
 * @returns {object|null} HowTo schema object or null
 */
export const getHowToSchemaData = (language, schemaType, businessName, phoneNumber, websiteUrl) => {
  const schema = getSchemaTranslations(language)
  const t = (key) => getSchemaValue(schema, key)

  const schemas = {
    ordering: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": t('howTo.ordering.name'),
      "description": t('howTo.ordering.description'),
      "image": `${websiteUrl}/images/anvil_2.webp`,
      "totalTime": "PT4W",
      "estimatedCost": {
        "@type": "MonetaryAmount",
        "currency": "PLN",
        "value": t('howTo.ordering.estimatedCost')
      },
      "supply": [
        {
          "@type": "HowToSupply",
          "name": t('howTo.supplies.measurements')
        },
        {
          "@type": "HowToSupply",
          "name": t('howTo.supplies.concept')
        },
        {
          "@type": "HowToSupply",
          "name": t('howTo.supplies.materials')
        }
      ],
      "tool": [
        {
          "@type": "HowToTool",
          "name": t('howTo.tools.blacksmithing')
        },
        {
          "@type": "HowToTool",
          "name": t('howTo.tools.installation')
        }
      ],
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": t('howTo.steps.ordering.step1.name'),
          "text": t('howTo.steps.ordering.step1.text'),
          "url": `${websiteUrl}/contact/`,
          "image": `${websiteUrl}/images/workbench.png`
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": t('howTo.steps.ordering.step2.name'),
          "text": t('howTo.steps.ordering.step2.text'),
          "url": `${websiteUrl}/contact/`,
          "image": `${websiteUrl}/images/anvil_2.webp`
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": t('howTo.steps.ordering.step3.name'),
          "text": t('howTo.steps.ordering.step3.text'),
          "image": `${websiteUrl}/images/anvil_2.webp`
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": t('howTo.steps.ordering.step4.name'),
          "text": t('howTo.steps.ordering.step4.text'),
          "image": `${websiteUrl}/images/anvil_2.webp`
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": t('howTo.steps.ordering.step5.name'),
          "text": t('howTo.steps.ordering.step5.text'),
          "image": `${websiteUrl}/images/anvil_2.webp`
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": t('howTo.steps.ordering.step6.name'),
          "text": t('howTo.steps.ordering.step6.text'),
          "image": `${websiteUrl}/images/anvil_2.webp`
        },
        {
          "@type": "HowToStep",
          "position": 7,
          "name": t('howTo.steps.ordering.step7.name'),
          "text": t('howTo.steps.ordering.step7.text'),
          "url": `${websiteUrl}/contact/`,
          "image": `${websiteUrl}/images/anvil_2.webp`
        }
      ],
      "yield": t('howTo.ordering.yield'),
      "provider": {
        "@type": "LocalBusiness",
        "name": businessName,
        "telephone": phoneNumber,
        "url": websiteUrl
      },
      "potentialAction": {
        "@type": "ContactAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${websiteUrl}/contact/`,
          "inLanguage": language
        },
        "name": t('howTo.ordering.actionName')
      }
    },

    maintenance: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": t('howTo.maintenance.name'),
      "description": t('howTo.maintenance.description'),
      "image": `${websiteUrl}/images/anvil_2.webp`,
      "totalTime": "PT2H",
      "supply": [
        {
          "@type": "HowToSupply",
          "name": t('howTo.supplies.cloth')
        },
        {
          "@type": "HowToSupply",
          "name": t('howTo.supplies.soapyWater')
        },
        {
          "@type": "HowToSupply",
          "name": t('howTo.supplies.antiCorrosionPaint')
        }
      ],
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": t('howTo.steps.maintenance.step1.name'),
          "text": t('howTo.steps.maintenance.step1.text')
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": t('howTo.steps.maintenance.step2.name'),
          "text": t('howTo.steps.maintenance.step2.text')
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": t('howTo.steps.maintenance.step3.name'),
          "text": t('howTo.steps.maintenance.step3.text')
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": t('howTo.steps.maintenance.step4.name'),
          "text": t('howTo.steps.maintenance.step4.text')
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": t('howTo.steps.maintenance.step5.name'),
          "text": t('howTo.steps.maintenance.step5.text')
        }
      ],
      "yield": t('howTo.maintenance.yield')
    }
  }

  return schemas[schemaType] || null
}
