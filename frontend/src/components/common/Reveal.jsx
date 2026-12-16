import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function Reveal({ children, className = '', delay = 0 }) {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const container = containerRef.current

    if (!container || shouldReduceMotion) {
      return undefined
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 88%',
          once: true,
        },
      })

      timeline.fromTo(
        container,
        { autoAlpha: 0, y: 18, scale: 0.99 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          delay,
          ease: 'power2.out',
        },
      )

      const images = container.querySelectorAll('[data-image-reveal]')
      if (images.length > 0) {
        timeline.fromTo(
          images,
          { clipPath: 'inset(0 8% 0 8%)' },
          {
            clipPath: 'inset(0 0 0 0)',
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          },
          0,
        )
      }
    }, container)

    return () => context.revert()
  }, [delay, shouldReduceMotion])

  return (
    <div className={className} ref={containerRef}>
      {children}
    </div>
  )
}

export default Reveal
