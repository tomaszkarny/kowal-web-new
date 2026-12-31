import { useEffect, useRef, useState } from 'react'

/**
 * Plays a line drawing when it scrolls into view.
 *
 * The drawing starts by itself in CSS, so it works without JavaScript. When it
 * sits below the fold, nobody would see that, so it waits and starts again once
 * the visitor gets there.
 *
 * @returns {[React.RefObject, 'waiting' | 'drawing']} ref and value for data-stage
 */
export function useDrawing() {
  const ref = useRef(null)
  const [stage, setStage] = useState('drawing')

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return undefined
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
      return undefined
    }

    setStage('waiting')
    // eslint-disable-next-line no-undef
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setStage('drawing')
        observer.disconnect()
      },
      { threshold: 0.5 }
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return [ref, stage]
}
