import React from 'react'
import { getImage, GatsbyImage } from 'gatsby-plugin-image'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import {
  CityContainer,
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  TextLink,
} from 'components/Cities/styles'

import { FenceSpan } from './FenceSpan'
import { Types, Type, TypeTitle, SpanFrame } from './FenceTypes.styles'

/**
 * Three styles of fences: one fence drawn above, photos of real ones below
 *
 * @param {{ classic: Object, modern: Object, decorative: Object }} photos -
 *   File nodes with the TopicPhoto fragment
 */
export function FenceTypes({ photos }) {
  const { t } = useTranslation('services')

  return (
    <CitySection $bg={FORGE_COLORS.sectionBg}>
      <CityContainer>
        <CityTitle>{t('fences.types.title')}</CityTitle>
        <Types>
          {['classic', 'modern', 'decorative'].map((type, order) => (
            <Type key={type}>
              <SpanFrame>
                <FenceSpan type={type} order={order} />
              </SpanFrame>
              <GatsbyImage
                image={getImage(photos[type])}
                alt={t(`fences.types.${type}.alt`)}
              />
              <TypeTitle as="h3">{t(`fences.types.${type}.title`)}</TypeTitle>
              <CityText>{t(`fences.types.${type}.text`)}</CityText>
              <CityText>
                <TextLink to={`/gallery/wrought-iron-fences/#${type}`}>
                  {t(`fences.types.${type}.link`)}
                </TextLink>
              </CityText>
            </Type>
          ))}
        </Types>
      </CityContainer>
    </CitySection>
  )
}
