import React from 'react'
import { getServiceSchemaData } from 'utils/schemaTranslations'

export function ServiceSchema({ language, services, cityName }) {
  const schema = getServiceSchemaData(language, { services, cityName })

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default ServiceSchema
