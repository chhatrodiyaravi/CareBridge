import Card from '../../../../components/ui/Card.jsx'
import Reveal from '../../../../components/common/Reveal.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'
import { overviewSteps } from '../../../../data/howItWorksPageData.js'

function OverviewStepsSection() {
  return (
    <section
      aria-labelledby="overview-steps-heading"
      className="bg-background px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-9"
            description="A simple outline of how people can request support and volunteers can take part."
            id="overview-steps-heading"
            title="How CareBridge Works"
          />
        </Reveal>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-11 hidden h-px bg-border sm:top-12 lg:block"
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {overviewSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <li className="min-w-0" key={step.number}>
                  <Reveal delay={index * 0.06}>
                    <Card as="article" className="h-full text-center">
                      <span className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-full bg-soft-green text-primary ring-8 ring-background">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-primary">
                        STEP {step.number}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-main-text">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-secondary-text">
                        {step.description}
                      </p>
                    </Card>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default OverviewStepsSection
