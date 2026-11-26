import { createElement } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function Reveal({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()

  return createElement(motion.div, {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.4,
      delay: shouldReduceMotion ? 0 : delay,
      ease: 'easeOut',
    },
    className,
    children,
  })
}

export default Reveal
