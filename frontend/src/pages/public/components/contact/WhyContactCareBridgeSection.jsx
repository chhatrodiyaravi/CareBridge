import { contactReasons } from '../../../../data/contactPageData.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function WhyContactCareBridgeSection() {
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-8"
            description="Reach out about the support and ideas that help our community grow."
            title="Why Contact CareBridge?"
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {contactReasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <Reveal delay={index * 0.06} key={reason.title}>
                <Card
                  as="article"
                  className="h-full transition-transform duration-200 hover:-translate-y-1"
                  interactive
                  padding="lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-control bg-soft-green text-primary">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-main-text">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-secondary-text">
                    {reason.description}
                  </p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyContactCareBridgeSection
