import { useEffect } from 'react'

/**
 * The browser resolves a #fragment before React has mounted the sections, so a
 * deep link such as /#gallery would otherwise land at the top of the page.
 */
export function useHashScroll() {
  useEffect(() => {
    const { hash } = window.location
    if (hash.length < 2) return

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      target?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])
}
