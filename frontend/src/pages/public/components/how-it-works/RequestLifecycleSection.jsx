import { requestStatuses } from '../../../../data/howItWorksPageData.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import Badge from '../../../../components/ui/Badge.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function RequestLifecycleSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-8"
            description="A simple example of how an assistance request may move from submission to completion."
            title="Every Request Has a Clear Journey"
          />
        </Reveal>
        <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {requestStatuses.map((status, index) => {
            const Icon = status.icon

            return (
              <li key={status.title}>
                <Reveal delay={index * 0.05}>
                  <Card as="article" className="h-full" padding="md">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-control bg-soft-green text-primary">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <Badge variant={status.variant}>{status.title}</Badge>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-secondary-text">
                      {status.description}
                    </p>
                  </Card>
                </Reveal>
              </li>
            )
          })}
        </ol>
        <p className="mt-5 text-sm text-secondary-text">
          This is an explanatory example, not live request tracking. Final
          workflows may depend on platform policies and availability.
        </p>
      </div>
    </section>
  )
}

export default RequestLifecycleSection
