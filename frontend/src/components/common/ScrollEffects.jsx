import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function ScrollEffects() {
  const progressRef = useRef(null)
  const { pathname } = useLocation()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined
    }

    const progress = progressRef.current
    const setProgress = gsap.quickSetter(progress, 'scaleX')
    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => setProgress(self.progress),
      onRefresh: (self) => setProgress(self.progress),
    })
    const parallaxMedia = gsap.matchMedia()

    parallaxMedia.add('(min-width: 768px)', () => {
      gsap.utils.toArray('[data-scroll-parallax]').forEach((image) => {
        gsap.fromTo(image, { yPercent: -3 }, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: image.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        })
      })
    })

    ScrollTrigger.refresh()

    return () => {
      progressTrigger.kill()
      parallaxMedia.revert()
    }
  }, [pathname, shouldReduceMotion])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-primary"
      ref={progressRef}
      style={{ transform: 'scaleX(0)' }}
    />
  )
}

export default ScrollEffects
