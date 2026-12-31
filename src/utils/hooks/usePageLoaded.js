import { useEffect, useState } from 'react'

// For the browser to draw what has just loaded
const DRAWING_TIME = 200

/**
 * Whether everything the page needs from the start is loaded and on the screen
 *
 * @returns {boolean} Always false in the HTML made during the build
 */
export function usePageLoaded() {
  const [isLoaded, setLoaded] = useState(false)

  useEffect(() => {
    let timer
    const finish = () => {
      timer = setTimeout(() => setLoaded(true), DRAWING_TIME)
    }

    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })

    return () => {
      window.removeEventListener('load', finish)
      clearTimeout(timer)
    }
  }, [])

  return isLoaded
}
