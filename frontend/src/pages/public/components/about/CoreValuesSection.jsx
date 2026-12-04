import { createElement } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { coreValues } from '../../../../data/aboutPageData.js'

function CoreValuesSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="core-values-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="core-values-heading"
            title="Our Core Values"
            description="The principles behind every connection CareBridge hopes to make."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.05}>
              <Card
                as="article"
                interactive={!shouldReduceMotion}
                className="h-full"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-control bg-soft-green text-primary">
                  {createElement(value.icon, {
                    size: 21,
                    'aria-hidden': true,
                  })}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-main-text">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary-text">
                  {value.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoreValuesSection
