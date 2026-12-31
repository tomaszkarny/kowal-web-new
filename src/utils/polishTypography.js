/**
 * Polish line-breaking rules: a one- or two-letter preposition moves to the next
 * line with the word after it, a number stays with its unit and in one piece
 * (also a range such as 1–2), a first name with the surname.
 */
const NO_BREAK_SPACE = '\u00a0'
const WORD_JOINER = '\u2060'

const UNITS =
  'km|m|cm|mm|zł|lat|lata|roku|dni|h|min|tygodni|tygodnie|metr[óya]w?|realizacji'

// One or more in a row. No lookbehind here and below: this file is also sent to
// the browser, and iPhones older than iOS 16.4 reject a whole script with one.
const SHORT_WORDS =
  /(^|[^\p{L}\p{N}])((?:(?:[aiouwz]|na|do|od|po|za|ze|we) )+)(?=\S)/giu
const NUMBER_AND_UNIT = new RegExp(
  `(\\d|\\}\\}) (?=(?:${UNITS})(?!\\p{L}))`,
  'gu'
)

// 604 253 145
const DIGIT_GROUPS = /(\d) (?=\d{3}(?!\d))/g
const NUMBER_RANGE = /(\d)–(?=\d)/g
const OWNER_NAME = /(Tadeusz\p{L}*) (?=Karn)/gu

/** The part of the rules that works in any language */
const keepNameAndPhone = text =>
  text
    .replace(DIGIT_GROUPS, `$1${NO_BREAK_SPACE}`)
    .replace(NUMBER_RANGE, `$1${WORD_JOINER}–${WORD_JOINER}`)
    .replace(OWNER_NAME, `$1${NO_BREAK_SPACE}`)

const keepTogether = text =>
  keepNameAndPhone(text)
    .replace(
      SHORT_WORDS,
      (match, before, words) => before + words.replace(/ /g, NO_BREAK_SPACE)
    )
    .replace(NUMBER_AND_UNIT, `$1${NO_BREAK_SPACE}`)
    .replace(/(^|[^\p{L}])(e)-(?=mail)/giu, `$1$2${WORD_JOINER}-${WORD_JOINER}`)

module.exports = { keepNameAndPhone, keepTogether }
