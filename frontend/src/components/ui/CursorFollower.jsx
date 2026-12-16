import { useEffect, useRef } from 'react'

function CursorFollower() {
  const followerRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined
    }

    const follower = followerRef.current
    const moveFollower = (event) => {
      if (event.pointerType !== 'mouse') {
        follower.style.opacity = '0'
        return
      }

      follower.style.transform = `translate3d(${event.clientX + 14}px, ${event.clientY + 14}px, 0)`
      follower.style.opacity = '1'
    }
    const hideFollower = () => {
      follower.style.opacity = '0'
    }

    window.addEventListener('pointermove', moveFollower)
    window.addEventListener('blur', hideFollower)
    document.addEventListener('visibilitychange', hideFollower)
    document.documentElement.addEventListener('pointerleave', hideFollower)

    return () => {
      window.removeEventListener('pointermove', moveFollower)
      window.removeEventListener('blur', hideFollower)
      document.removeEventListener('visibilitychange', hideFollower)
      document.documentElement.removeEventListener('pointerleave', hideFollower)
    }
  }, [])

  return <span aria-hidden="true" className="cursor-follower" ref={followerRef} />
}

export default CursorFollower
