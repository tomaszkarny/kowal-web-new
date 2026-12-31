export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const FORM_INPUTS = [
  {
    name: 'name',
    translationKey: 'fullName',
    type: 'text',
    autoComplete: 'name',
    minLength: 2,
    maxLength: 120,
  },
  {
    name: 'email',
    translationKey: 'email',
    type: 'email',
    autoComplete: 'email',
    maxLength: 254, // RFC guideline
  },
  {
    name: 'title',
    translationKey: 'subject',
    type: 'text',
    minLength: 3,
    maxLength: 160,
  },
  {
    name: 'message',
    translationKey: 'message',
    type: 'textarea',
    minLength: 10,
    maxLength: 2000,
  },
]

/**
 * Trims the values and checks them again, because browsers count spaces as
 * characters
 *
 * @param {FormData} formData
 * @returns {string[]} names of the fields to correct
 */
export function getInvalidFields(formData) {
  return FORM_INPUTS.filter(({ name, type, minLength = 1, maxLength }) => {
    const value = (formData.get(name) || '').toString().trim()
    formData.set(name, value)

    return (
      value.length < minLength ||
      value.length > maxLength ||
      (type === 'email' && !EMAIL_REGEX.test(value))
    )
  }).map(({ name }) => name)
}
