import React from 'react'
import { graphql } from 'gatsby'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'

import {
  HeroSection,
  HeroPhoto,
  HeroText,
  HeroTitle,
  HeroLead,
} from './PageHero.styles'

/**
 * Top of a page: photo from edge to edge with the text below it, so that
 * nothing covers the ironwork
 *
 * @param {string} title - Page heading
 * @param {string} lead - One or two sentences next to it
 * @param {Object} photo - File node with childImageSharp
 * @param {string} [alt] - Empty when the photo only sets the mood
 * @param {string} [focus] - Which part of the photo stays when a wide screen
 *   cuts off its top and bottom: 0% is the top, 100% the bottom
 * @param {React.ReactNode} [children] - Buttons and links
 */
export function PageHero({
  title,
  lead,
  photo,
  alt = '',
  focus = '50%',
  children,
}) {
  return (
    <HeroSection>
      <HeroPhoto>
        <GatsbyImage
          image={getImage(photo)}
          alt={alt}
          objectPosition={`50% ${focus}`}
          loading="eager"
          fetchpriority="high"
        />
      </HeroPhoto>
      <HeroText>
        <HeroTitle>{title}</HeroTitle>
        <div>
          <HeroLead>{lead}</HeroLead>
          {children}
        </div>
      </HeroText>
    </HeroSection>
  )
}

export const photoFragment = graphql`
  fragment PageHeroPhoto on ImageSharp {
    gatsbyImageData(
      layout: FULL_WIDTH
      # Phones with three pixels per CSS pixel do well with a photo made for two
      sizes: "(min-width: 900px) 100vw, (min-resolution: 2.5dppx) 70vw, 100vw"
      # One size more than usual, because it fills the screen of a computer
      breakpoints: [420, 680, 828, 1080, 1366, 1920]
      placeholder: BLURRED
      formats: [AUTO, WEBP, AVIF]
    )
  }
`
