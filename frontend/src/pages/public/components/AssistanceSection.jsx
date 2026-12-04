import { createElement } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card, SectionHeading } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { assistanceCategories } from '../../../data/homePageData.js'

function AssistanceSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="services-heading"
            title="How Can We Help You Today?"
            description="Practical help for everyday needs, offered with care by people in your community."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {assistanceCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05}>
              <Motion.div
                className="h-full"
                initial="rest"
                whileHover={shouldReduceMotion ? undefined : 'hover'}
                variants={{
                  rest: { y: 0 },
                  hover: { y: -4 },
                }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              >
                <Card
                  as="article"
                  id={category.id}
                  className="h-full transition-shadow hover:shadow-md"
                >
                  <Motion.span
                    variants={{
                      rest: { scale: 1, rotate: 0 },
                      hover: { scale: 1.08, rotate: -3 },
                    }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                    className="inline-flex size-11 items-center justify-center rounded-control bg-soft-green text-primary"
                  >
                    {createElement(category.icon, {
                      size: 21,
                      'aria-hidden': true,
                    })}
                  </Motion.span>
                  <h3 className="mt-5 text-lg font-semibold text-main-text">
                    {category.title}
                  </h3>
                  <p className="mt-2 min-h-16 text-sm leading-6 text-secondary-text">
                    {category.description}
                  </p>
                  <Link
                    to={`/auth/request-help?category=${category.requestCategory}`}
                    aria-label={`Explore ${category.title} assistance`}
                    className="mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Explore assistance
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </Card>
              </Motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AssistanceSection
