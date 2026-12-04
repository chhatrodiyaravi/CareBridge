import { useEffect, useRef } from 'react'
import {
  animate,
  motion as Motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { Badge, Card } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { impactStats } from '../../../data/homePageData.js'

function AnimatedStat({ value, active }) {
  const target = Number.parseInt(value, 10)
  const suffix = value.slice(String(target).length)
  const count = useMotionValue(0)
  const displayValue = useTransform(
    count,
    (currentValue) => `${Math.round(currentValue)}${suffix}`,
  )
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!active) {
      return undefined
    }

    if (shouldReduceMotion) {
      count.set(target)
      return undefined
    }

    const controls = animate(count, target, {
      duration: 1.15,
      ease: 'easeOut',
    })
    return () => controls.stop()
  }, [active, count, shouldReduceMotion, target])

  return (
    <Motion.span aria-label={value} className="tabular-nums">
      {displayValue}
    </Motion.span>
  )
}

function ImpactSection() {
  const statsRef = useRef(null)
  const isInView = useInView(statsRef, { once: true, amount: 0.3 })

  return (
    <section
      id="about"
      aria-labelledby="impact-heading"
      className="scroll-mt-24 border-y border-border bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="impact-heading"
                className="text-xl font-semibold text-main-text sm:text-2xl"
              >
                A little help goes a long way
              </h2>
              <p className="mt-1 text-sm text-secondary-text">
                Community support grows one thoughtful act at a time.
              </p>
            </div>
            <Badge variant="outline">Illustrative sample data</Badge>
          </div>
          <div
            ref={statsRef}
            className="grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {impactStats.map((stat) => (
              <Card
                key={stat.label}
                padding="sm"
                className="border-transparent bg-background shadow-none sm:p-5"
              >
                <p className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                  <AnimatedStat value={stat.value} active={isInView} />
                </p>
                <p className="mt-1 text-sm text-secondary-text">{stat.label}</p>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-xs text-secondary-text">
            Sample figures for design purposes; replace with verified platform
            metrics.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default ImpactSection
