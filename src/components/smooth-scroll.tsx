'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ReactNode } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother)

/**
 * Wraps the page in GSAP ScrollSmoother for inertia-based scrolling.
 * Anything `position: fixed` must live outside this wrapper.
 */
export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  useGSAP(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduceMotion) return

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.1,
      smoothTouch: 0.1,
      effects: true,
    })
    // Child reveal triggers are created before the smoother, so re-measure.
    ScrollTrigger.refresh()

    return () => smoother.kill()
  })

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  )
}
