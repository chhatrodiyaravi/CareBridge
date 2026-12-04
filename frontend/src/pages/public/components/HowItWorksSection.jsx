import { useRef } from 'react'
import {
  CheckCircle2,
  ClipboardList,
  HandHeart,
  Search,
} from 'lucide-react'
import { motion as Motion, useInView, useReducedMotion } from 'framer-motion'
import { Card, SectionHeading } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { howItWorksSteps } from '../../../data/homePageData.js'

const stepIcons = [ClipboardList, Search, HandHeart, CheckCircle2]

function HowItWorksSection() {
  const stepsRef = useRef(null)
  const isInView = useInView(stepsRef, { once: true, amount: 0.3 })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="how-it-works-heading"
            title="Getting Help Is Simple"
            description="A clear, neighbor-to-neighbor process from the first request to a helping hand."
          />
        </Reveal>
        <div ref={stepsRef} className="relative mt-8 md:mt-10">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 rounded-full bg-border lg:block"
          />
          <Motion.div
            aria-hidden="true"
            initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
            animate={
              isInView || shouldReduceMotion
                ? { scaleX: 1 }
                : { scaleX: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-[12.5%] right-[12.5%] top-8 z-0 hidden h-0.5 origin-left rounded-full bg-primary lg:block"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step, index) => {
              const StepIcon = stepIcons[index]

              return (
                <Reveal key={step.number} delay={index * 0.06}>
                  <article className="relative z-10 flex h-full flex-col">
                    <div className="flex justify-center">
                      <span className="inline-flex size-16 items-center justify-center rounded-full border border-border bg-white text-sm font-semibold text-primary shadow-card">
                        {step.number}
                      </span>
                    </div>
                    <Card className="mt-4 flex-1">
                      <span className="inline-flex size-10 items-center justify-center rounded-control bg-soft-green text-primary">
                        <StepIcon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-semibold text-main-text">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-secondary-text">
                        {step.description}
                      </p>
                    </Card>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
