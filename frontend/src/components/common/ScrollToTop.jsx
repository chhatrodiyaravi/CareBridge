import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import useSmoothScroll from '../../hooks/useSmoothScroll.js'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const lenisRef = useSmoothScroll()

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    let firstFrame
    let secondFrame
    let observer
    let observerTimeout

    const scrollToHashTarget = () => {
      let targetId = hash.slice(1)
      try {
        targetId = decodeURIComponent(targetId)
      } catch {
        targetId = hash.slice(1)
      }
      const target = document.getElementById(targetId)

      if (!target) {
        return false
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -96 })
      } else {
        window.scrollTo({
          left: 0,
          top: target.getBoundingClientRect().top + window.scrollY - 96,
          behavior: 'instant',
        })
      }

      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
      firstFrame = undefined
      secondFrame = undefined
      observer?.disconnect()
      window.clearTimeout(observerTimeout)
      return true
    }

    if (hash) {
      observer = new MutationObserver(scrollToHashTarget)
      observer.observe(document.getElementById('root') || document.body, {
        childList: true,
        subtree: true,
      })
      observerTimeout = window.setTimeout(() => observer.disconnect(), 5000)
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(() => {
          scrollToHashTarget()
        })
      })
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo({ left: 0, top: 0, behavior: 'instant' })
    }

    return () => {
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
      observer?.disconnect()
      window.clearTimeout(observerTimeout)
    }
  }, [hash, lenisRef, pathname])

  return null
}

export default ScrollToTop
