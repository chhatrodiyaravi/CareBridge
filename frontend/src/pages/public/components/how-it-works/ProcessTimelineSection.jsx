import Reveal from '../../../../components/common/Reveal.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function ProcessTimelineSection({
  id,
  title,
  description,
  steps,
  image,
  imageAlt,
  tone = 'requester',
}) {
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
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className={isVolunteer ? 'lg:order-2' : undefined}>
            <ol className="relative space-y-3 before:absolute before:bottom-11 before:left-11 before:top-11 before:w-px before:bg-border sm:before:bottom-12 sm:before:left-12 sm:before:top-12">
              {steps.map((step, index) => {
                const Icon = step.icon

                return (
                  <li className="min-w-0" key={step.number}>
                    <Reveal delay={index * 0.04}>
                      <Card
                        as="article"
                        className="relative flex h-full items-start gap-4"
                        padding="md"
                      >
                        <div
                          className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-4 ${
                            isVolunteer
                              ? 'bg-primary text-white ring-background'
                              : 'bg-soft-green text-primary-dark ring-white'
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
          <Reveal
            className={`relative mx-auto w-full max-w-xl lg:max-w-none ${
              isVolunteer ? 'lg:order-1' : undefined
            }`}
            delay={0.08}
          >
            <img
              alt={imageAlt}
              className="community-photo aspect-[4/3] w-full rounded-panel object-cover shadow-card"
              decoding="async"
              height="900"
              loading="lazy"
              src={image}
              width="1200"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default ProcessTimelineSection
