import React from 'react'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'

import {
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
  TextAnchor,
  TextLink,
  TextLinks,
} from 'components/Cities/styles'
import { FactList } from 'components/common/FactList'

import { FixingDrawing } from './FixingDrawing'
import {
  Chapter,
  ChapterLinks,
  ChapterTitle,
  Contents,
  Figures,
} from './ServiceGuide.styles'
import { SlopeDrawing } from './SlopeDrawing'

const TITLE_ID = 'guide'

const DRAWINGS = {
  stepped: SlopeDrawing,
  parallel: SlopeDrawing,
  onTop: FixingDrawing,
  toSide: FixingDrawing,
}

function Figure({ image, drawing, label, alt, caption, photos }) {
  const Drawing = DRAWINGS[drawing]

  return (
    <figure>
      {Drawing ? (
        <Drawing type={drawing} title={alt} label={label} />
      ) : (
        <GatsbyImage
          image={getImage(
            photos.find(({ relativePath }) => relativePath === image)
          )}
          alt={alt}
        />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function Block({ block, photos }) {
  if (typeof block === 'string') return <CityText>{block}</CityText>

  if (block.facts) return <FactList items={block.facts} />

  if (block.figures) {
    return (
      <Figures $columns={block.figures.length}>
        {block.figures.map(({ image, drawing, label, alt, caption }) => (
          <Figure
            key={caption}
            image={image}
            drawing={drawing}
            label={label}
            alt={alt}
            caption={caption}
            photos={photos}
          />
        ))}
      </Figures>
    )
  }

  return (
    <TextLinks>
      {block.links.map(({ to, href, label }) =>
        to ? (
          <TextLink key={label} to={to}>
            {label}
          </TextLink>
        ) : (
          <TextAnchor
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </TextAnchor>
        )
      )}
    </TextLinks>
  )
}

/**
 * What to settle before placing an order, in chapters with links to them
 *
 * @param {{ title: string, chapters: Object[] }} guide - From
 *   src/data/serviceGuides, where the blocks of a chapter are described
 * @param {Object[]} photos - File nodes with relativePath and the TopicPhoto
 *   fragment
 */
export function ServiceGuide({ guide: { title, chapters }, photos }) {
  return (
    <CitySection $bg={FORGE_COLORS.sectionBg}>
      <SplitContainer>
        <Contents>
          <CityTitle id={TITLE_ID} $mb="1.25rem">
            {title}
          </CityTitle>
          <nav aria-labelledby={TITLE_ID}>
            <ChapterLinks>
              {chapters.map(chapter => (
                <li key={chapter.id}>
                  <TextAnchor href={`#${chapter.id}`}>
                    {chapter.title}
                  </TextAnchor>
                </li>
              ))}
            </ChapterLinks>
          </nav>
        </Contents>
        <div>
          {chapters.map(chapter => (
            <Chapter key={chapter.id} id={chapter.id}>
              <ChapterTitle as="h3">{chapter.title}</ChapterTitle>
              {chapter.blocks.map((block, index) => (
                // The blocks of a page never change their order
                // eslint-disable-next-line react/no-array-index-key
                <Block key={index} block={block} photos={photos} />
              ))}
            </Chapter>
          ))}
        </div>
      </SplitContainer>
    </CitySection>
  )
}
