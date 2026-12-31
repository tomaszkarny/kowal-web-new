import React from 'react'

import { Questions, Question, Answer } from './QuestionList.styles'

/**
 * Questions with their answers, always open
 *
 * @param {Array<{question: string, answer: string}>} items
 * @param {string} [headingLevel]
 * @param {boolean} [wide] - Answers beside the questions, for the full page width
 */
export function QuestionList({ items, headingLevel = 'h3', wide = false }) {
  return (
    <Questions $wide={wide}>
      {items.map(({ question, answer }) => (
        <div key={question}>
          <Question as={headingLevel}>{question}</Question>
          <Answer>{answer}</Answer>
        </div>
      ))}
    </Questions>
  )
}
