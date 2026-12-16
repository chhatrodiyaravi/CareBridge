import { useContext } from 'react'
import SmoothScrollContext from '../context/smoothScrollContext.js'

function useSmoothScroll() {
  const lenisRef = useContext(SmoothScrollContext)

  if (!lenisRef) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider')
  }

  return lenisRef
}

export default useSmoothScroll
