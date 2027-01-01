import React from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import { CityCtaButton } from 'components/Cities/CtaButton'
import {
  CityContainer,
  CitySection,
  CityText,
  CityTitle,
  FORGE_COLORS,
  SplitContainer,
  TextAnchor,
  TextLink,
} from 'components/Cities/styles'
import { ContactBlock, CONTACT_ANCHOR } from 'components/Contact/ContactBlock'
import { Layout } from 'components/Layout/Layout'
import { ServiceGuide } from 'components/Services/ServiceGuide'
import { FactList } from 'components/common/FactList'
import { LinkRow } from 'components/common/LinkRow'
import { HeroActions, PageHero } from 'components/common/PageHero'
import { PhotoRows } from 'components/common/PhotoRows'
import { QuestionList } from 'components/common/QuestionList'
import { Steps } from 'components/common/Steps'
import { PHONE_LINK, PHONE_NUMBER } from 'consts/contactDetails'

const SERVICES = {
  gates: {
    page: '/services/custom-gates/',
    gallery: '/gallery/wrought-iron-gates/',
  },
  railings: {
    page: '/services/custom-railings/',
    gallery: '/gallery/wrought-iron-railings/',
  },
  fences: {
    page: '/services/custom-fences/',
    gallery: '/gallery/wrought-iron-fences/',
  },
}

/**
 * Frame of a service page: the hero on top, then `children` (what is special
 * about the service), then everything all services have in common
 *
 * @param {'gates'|'railings'|'fences'} service - Key in services.json
 * @param {Object} hero - File node with the PageHeroPhoto fragment
 * @param {string} [heroFocus] - `focus` of the PageHero
 * @param {Object[]} photos - File nodes with the GalleryPhoto fragment
 * @param {number[]} photoRows - Number of photos in each row
 * @param {Object} guide - From src/data/serviceGuides, in one language
 * @param {Object[]} guidePhotos - File nodes for the ServiceGuide
 * @param {boolean} [hasProcess] - Whether services.json describes the order
 */
export function ServicePage({
  service,
  hero,
  heroFocus,
  photos,
  photoRows,
  guide,
  guidePhotos,
  hasProcess = true,
  children,
}) {
  const { t } = useTranslation(['services', 'gallery'])
  const text = key => t(`services:${service}.${key}`)
  const list = key =>
    t(`services:${service}.${key}`, { returnObjects: true })
  const others = Object.keys(SERVICES).filter(name => name !== service)

  return (
    <Layout>
      <PageHero
        title={text('hero.title')}
        lead={text('hero.lead')}
        photo={hero}
        alt={text('hero.alt')}
        focus={heroFocus}
      >
        <HeroActions>
          <CityCtaButton as="a" href={`#${CONTACT_ANCHOR}`}>
            {t('services:quoteButton')}
          </CityCtaButton>
          <TextAnchor href={PHONE_LINK}>
            {PHONE_NUMBER}
          </TextAnchor>
        </HeroActions>
      </PageHero>

      {children}

      {hasProcess && (
        <CitySection>
          <SplitContainer>
            <CityTitle $mb="0">{text('process.title')}</CityTitle>
            <Steps items={list('process.items')} />
          </SplitContainer>
        </CitySection>
      )}

      <CitySection $bg={FORGE_COLORS.sectionBg}>
        <SplitContainer>
          <CityTitle $mb="0">{text('why.title')}</CityTitle>
          <FactList items={list('why.items')} />
        </SplitContainer>
      </CitySection>

      <CitySection>
        <CityContainer>
          <CityTitle>{text('gallery.title')}</CityTitle>
          <PhotoRows
            rows={photoRows}
            photos={photos.map(photo => ({
              id: photo.id,
              photo,
              alt: t(`gallery:images.${photo.name}`),
            }))}
          />
          <CityText as="div" style={{ marginTop: '1.5rem' }}>
            <TextLink to={SERVICES[service].gallery}>
              {text('gallery.link')}
            </TextLink>
          </CityText>
        </CityContainer>
      </CitySection>

      <ServiceGuide guide={guide} photos={guidePhotos} />

      <CitySection>
        <SplitContainer>
          <CityTitle $mb="0">{text('faq.title')}</CityTitle>
          <QuestionList items={list('faq.items')} />
        </SplitContainer>
      </CitySection>

      <LinkRow
        title={t('services:related.title')}
        links={others.map(name => ({
          to: SERVICES[name].page,
          label: t(`services:related.${name}`),
        }))}
      />

      <ContactBlock text={text('contact.text')} />
    </Layout>
  )
}
