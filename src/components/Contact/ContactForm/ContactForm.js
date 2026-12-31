import React, { useState } from 'react'
import { useI18next, useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import { CityText, CityTitle } from 'components/Cities/styles'
import { PHONE_NUMBER } from 'consts/contactDetails'
import { buildLanguagePath } from 'consts/languageConfig'

import { EMAIL_REGEX, FORM_INPUTS, getInvalidFields } from './ContactFormUtils'
import { Form, Field, FormError, Input, TextArea } from './ContactForm.styles'

const isLocal = () =>
  ['localhost', '127.0.0.1'].includes(window.location.hostname)

const wait = time =>
  new Promise(resolve => {
    setTimeout(resolve, time)
  })

/** Netlify collects forms posted to any page of the site */
async function sendToNetlify(formData) {
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(formData).toString(),
  })

  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`)
  }
}

/**
 * Netlify finds this form in the built HTML, so its name, its data attributes
 * and the names of the fields have to stay as they are
 */
export function ContactForm({ onSent }) {
  const { t } = useTranslation('contact')
  const { language } = useI18next()
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async event => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (getInvalidFields(formData).length) {
      setError(t('form_validation_error'))
      return
    }

    setError(null)
    setIsSending(true)
    try {
      // The local preview has no Netlify behind it, so it only pretends to send
      if (isLocal()) await wait(1000)
      else await sendToNetlify(formData)
      onSent()
    } catch (sendingError) {
      console.error('Form submission error:', sendingError)
      setError(t('form_error', { phone: PHONE_NUMBER }))
      setIsSending(false)
    }
  }

  return (
    <>
      <CityTitle $mb="1rem">{t('writeToUs')}</CityTitle>
      <CityText>{t('formLead')}</CityText>
      <Form
        name="contact"
        method="POST"
        action={buildLanguagePath('/contact/?success=true', language)}
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="contact" />
        <p hidden>
          <label htmlFor="bot-field">
            Don&apos;t fill this out if you&apos;re human:{' '}
            <input id="bot-field" name="bot-field" />
          </label>
        </p>
        {FORM_INPUTS.map(
          ({ name, translationKey, type, autoComplete, minLength, maxLength }) => {
            const props = {
              id: name,
              name,
              autoComplete,
              minLength,
              maxLength,
              required: true,
            }

            return (
              <Field key={name}>
                <label htmlFor={name}>{t(`form_${translationKey}`)}</label>
                {type === 'textarea' ? (
                  <TextArea {...props} />
                ) : (
                  <Input
                    {...props}
                    type={type}
                    pattern={type === 'email' ? EMAIL_REGEX.source : undefined}
                  />
                )}
              </Field>
            )
          }
        )}
        {error && <FormError role="alert">{error}</FormError>}
        <CityCtaButton type="submit" disabled={isSending}>
          {t(isSending ? 'form_sending' : 'form_send')}
        </CityCtaButton>
      </Form>
    </>
  )
}
