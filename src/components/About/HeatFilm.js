import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'gatsby-plugin-react-i18next'

import film from 'assets/video/RedToWhiteHeat.mp4'
import poster from 'assets/video/RedToWhiteHeat.jpg'

import { Film, FilmButton } from './About.styles'

/**
 * Silent loop of steel in the fire. Plays only while it is on the screen, and
 * waits for a click when the visitor prefers no motion.
 */
export function HeatFilm() {
  const { t } = useTranslation('about')
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  // After a click on pause the film no longer starts by itself
  const startsAlone = useRef(true)

  useEffect(() => {
    const video = videoRef.current
    if (!('IntersectionObserver' in window)) return undefined

    startsAlone.current = !window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches

    // eslint-disable-next-line no-undef
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (startsAlone.current) video.play().catch(() => {})
      },
      { threshold: 0.4 }
    )
    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    startsAlone.current = !isPlaying
    if (isPlaying) videoRef.current.pause()
    else videoRef.current.play()
  }

  return (
    <Film>
      <video
        ref={videoRef}
        src={film}
        poster={poster}
        preload="none"
        aria-label={t('craft.video')}
        loop
        muted
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <FilmButton
        type="button"
        aria-label={t(isPlaying ? 'craft.pause' : 'craft.play')}
        onClick={toggle}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d={isPlaying ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 2.5v15l12-7.5z'} />
        </svg>
      </FilmButton>
    </Film>
  )
}
