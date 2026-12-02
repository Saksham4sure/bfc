import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * Scroll smoothly to `#section-<key>` inside the admin scroll container
 * whenever the `?section=` query parameter changes or dependent items render.
 */
export function useAdminSectionScroll(dependency = null) {
  const [searchParams] = useSearchParams()
  const section = searchParams.get('section')

  useEffect(() => {
    if (!section) return

    let innerFrame = 0
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        const el = document.getElementById(`section-${section}`)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    })

    return () => {
      cancelAnimationFrame(outerFrame)
      if (innerFrame) cancelAnimationFrame(innerFrame)
    }
  }, [section, dependency])

  return section
}
