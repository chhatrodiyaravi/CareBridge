import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { serviceSteps } from '../../../../data/servicesPageData.js'

function ServiceStepsSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="service-steps-heading"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="service-steps-heading"
            title="Simple Steps to Get the Help You Need"
          />
        </Reveal>
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3">
          {serviceSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <Card as="article" className="h-full">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-soft-green text-sm font-semibold text-primary-dark">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-main-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary-text">
                  {step.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceStepsSection
