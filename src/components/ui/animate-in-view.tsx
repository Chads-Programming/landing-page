'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type ReactNode, useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface AnimateInViewProps {
  children: ReactNode
  /** Seconds to wait once the element enters the viewport. */
  delay?: number
  className?: string
}

/** Fades and slides its children up the first time they scroll into view. */
export function AnimateInView({
  children,
  delay = 0,
  className,
}: AnimateInViewProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (reduceMotion) {
        gsap.set(el, { autoAlpha: 1, y: 0 })
        return
      }

      gsap.to(el, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          // clamp() keeps elements near the end of the page reachable on tall
          // screens, where the page can't scroll far enough to hit 90%.
          start: 'clamp(top 90%)',
          once: true,
        },
      })
    },
    { scope: ref, dependencies: [delay] },
  )

  return (
    // Hidden until GSAP reveals it, so there is no flash before hydration.
    <div
      ref={ref}
      className={className}
      style={{
        opacity: 0,
        visibility: 'hidden',
        transform: 'translateY(50px)',
      }}
    >
      {children}
    </div>
  )
}
