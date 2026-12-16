import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ScrollEffects from '../components/common/ScrollEffects.jsx'

function AppLayout() {
  const { pathname } = useLocation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <Motion.main
        key={pathname}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen"
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 6 }
        }
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
      >
        <Outlet />
      </Motion.main>
      <ScrollEffects />
      <Toaster position="top-right" />
    </>
  )
}

export default AppLayout
