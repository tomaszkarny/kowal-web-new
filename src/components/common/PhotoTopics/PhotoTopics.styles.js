import styled from '@emotion/styled'

import { CityTitle, FORGE_MEDIA } from 'components/Cities/styles'

export const TopicPhoto = styled.div`
  .gatsby-image-wrapper {
    display: block;
  }
`

export const TopicTitle = styled(CityTitle)`
  font-size: 1.625rem;
  margin-bottom: 0.75rem;
`

export const TopicBody = styled.div`
  padding-top: 1.25rem;
`

export const TopicLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: 1.25rem;
  font-size: 1.0625rem;
`

export const Topic = styled.article``

// The first topic is the main one: big photo with the text beside it.
// The others share the row below.
export const Topics = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 4.5rem) clamp(1.5rem, 4vw, 3.5rem);

  ${Topic}:first-of-type {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 1.5rem clamp(2rem, 4vw, 3.5rem);

    ${TopicBody} {
      align-self: center;
      padding: 0;
    }

    ${TopicTitle} {
      font-size: clamp(1.75rem, 3.2vw, 2.375rem);
      margin-bottom: 1rem;
    }
  }

  ${FORGE_MEDIA.tablet} {
    &,
    ${Topic}:first-of-type {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`
