import { createElement } from 'react'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Button,
  Card,
  SectionHeading,
} from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { serviceAudiences } from '../../../../data/servicesPageData.js'

function ServiceAudienceSection() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="audience-heading"
            title="Who Can Use CareBridge?"
            description="CareBridge is designed for both people looking for support and neighbors who want to lend a hand."
          />
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {serviceAudiences.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 0.07}>
              <Card
                as="article"
                className="flex h-full flex-col"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                    {createElement(audience.icon, {
                      size: 21,
                      'aria-hidden': true,
                    })}
                  </span>
                  <h3 className="text-lg font-semibold text-main-text sm:text-xl">
                    {audience.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-secondary-text">
                  {audience.description}
                </p>
                <ul className="mt-5 flex-1 space-y-3">
                  {audience.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        size={17}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <span className="text-sm text-main-text">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  as={Link}
                  to={audience.to}
                  variant={index === 0 ? 'primary' : 'outline'}
                  className="mt-6 w-full sm:w-fit"
                >
                  {audience.action}
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceAudienceSection
