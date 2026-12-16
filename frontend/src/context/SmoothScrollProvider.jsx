import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import SmoothScrollContext from './smoothScrollContext.js'

gsap.registerPlugin(ScrollTrigger)

function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    let lenis
    let updateLenis
    let updateScrollTriggers

    const stopLenis = () => {
      if (!lenis) {
        return
      }

      gsap.ticker.remove(updateLenis)
      lenis.off('scroll', updateScrollTriggers)
      lenis.destroy()
      lenis = null
      lenisRef.current = null
      gsap.ticker.lagSmoothing(500, 33)
      ScrollTrigger.refresh()
    }

    const startLenis = () => {
      if (reducedMotion.matches || lenis) {
        return
      }

      lenis = new Lenis({
        anchors: false,
        autoRaf: false,
        allowNestedScroll: true,
        duration: 0.9,
        smoothWheel: true,
        syncTouch: false,
      })
      updateScrollTriggers = () => ScrollTrigger.update()
      updateLenis = (time) => lenis.raf(time * 1000)

      lenisRef.current = lenis
      lenis.on('scroll', updateScrollTriggers)
      gsap.ticker.lagSmoothing(0)
      gsap.ticker.add(updateLenis)
      ScrollTrigger.refresh()
    }

    const updateScrollingMode = () => {
      if (reducedMotion.matches) {
        stopLenis()
      } else {
        startLenis()
      }
    }

    startLenis()
    reducedMotion.addEventListener('change', updateScrollingMode)

    return () => {
      reducedMotion.removeEventListener('change', updateScrollingMode)
      stopLenis()
    }
  }, [])

  return (
    <SmoothScrollContext.Provider value={lenisRef}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export default SmoothScrollProvider
