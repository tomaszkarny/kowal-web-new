import React from 'react'
import { graphql } from 'gatsby'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'

import { CityText, TextLink } from 'components/Cities/styles'

import {
  Topics,
  Topic,
  TopicPhoto,
  TopicTitle,
  TopicBody,
  TopicLinks,
} from './PhotoTopics.styles'

/**
 * Photos with texts: a large one first, the others in a row below it
 *
 * @param {Array<{
 *   heading: string,
 *   photo: Object,
 *   alt: string,
 *   paragraphs: string[],
 *   links?: Array<{ to: string, label: string }>
 * }>} topics - `photo` is a file node with childImageSharp
 * @param {string} [headingLevel]
 */
export function PhotoTopics({ topics, headingLevel = 'h2' }) {
  return (
    <Topics $columns={topics.length - 1}>
      {topics.map(({ heading, photo, alt, paragraphs, links = [] }) => (
        <Topic key={heading}>
          <TopicPhoto>
            <GatsbyImage image={getImage(photo)} alt={alt} />
          </TopicPhoto>
          <TopicBody>
            <TopicTitle as={headingLevel}>{heading}</TopicTitle>
            {paragraphs.map(paragraph => (
              <CityText key={paragraph}>{paragraph}</CityText>
            ))}
            {links.length > 0 && (
              <TopicLinks>
                {links.map(({ to, label }) => (
                  <TextLink key={to} to={to}>
                    {label}
                  </TextLink>
                ))}
              </TopicLinks>
            )}
          </TopicBody>
        </Topic>
      ))}
    </Topics>
  )
}

export const topicPhotoFragment = graphql`
  fragment TopicPhoto on ImageSharp {
    gatsbyImageData(
      width: 680
      aspectRatio: 1.333
      sizes: "auto, (min-width: 769px) min(55vw, 650px), calc(100vw - 40px)"
      placeholder: BLURRED
      formats: [AUTO, WEBP, AVIF]
    )
  }
`
