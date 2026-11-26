import Reveal from '../../../../components/common/Reveal.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function ProcessTimelineSection({ id, title, description, steps, tone = 'requester' }) {
  const isVolunteer = tone === 'volunteer'

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={`px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20 ${
        isVolunteer ? 'bg-background' : 'bg-white'
      }`}
      id={id}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-9"
            description={description}
            id={`${id}-heading`}
            title={title}
          />
        </Reveal>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-6 hidden h-px bg-border xl:block"
          />
          <ol className="relative grid gap-4 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-border md:grid-cols-2 xl:grid-cols-5 xl:gap-5 xl:before:hidden">
            {steps.map((step, index) => {
              const Icon = step.icon

              return (
                <li className="min-w-0" key={step.number}>
                  <Reveal delay={index * 0.04}>
                    <Card
                      as="article"
                      className="relative flex h-full gap-4 xl:flex-col xl:gap-3"
                      padding="md"
                    >
                      <div
                        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                          isVolunteer
                            ? 'bg-primary text-white'
                            : 'bg-soft-green text-primary-dark'
                        }`}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-primary">
                          STEP {step.number}
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-main-text">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-secondary-text">
                          {step.description}
                        </p>
                      </div>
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

export default ProcessTimelineSection
