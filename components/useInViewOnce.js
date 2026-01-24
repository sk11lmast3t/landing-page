import { useEffect, useState } from 'react'

/**
 * Minimal IntersectionObserver hook.
 * - Triggers once when the element enters the viewport.
 * - Respects prefers-reduced-motion by immediately returning true.
 */
export function useInViewOnce(ref, { rootMargin = '0px 0px -10% 0px', threshold = 0.15 } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (inView) return
    if (!ref?.current) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        })
      },
      { root: null, rootMargin, threshold }
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [inView, ref, rootMargin, threshold])

  return inView
}

