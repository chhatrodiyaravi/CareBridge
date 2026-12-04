import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { userJourneys } from '../../../../data/howItWorksPageData.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import Button from '../../../../components/ui/Button.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function JourneyChoiceSection() {
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-8"
            description="Explore the user or volunteer flow. These are frontend demonstrations; no real requests or assignments are sent."
            title="Two Ways to Use CareBridge"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          {userJourneys.map((journey, index) => {
            const Icon = journey.icon
            const isVolunteer = journey.tone === 'volunteer'

            return (
              <Reveal key={journey.title} delay={index * 0.08}>
                <Card
                  as="article"
                  className="flex h-full flex-col transition-transform duration-200 hover:-translate-y-1"
                  interactive
                  padding="lg"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-control ${
                        isVolunteer
                          ? 'bg-primary text-white'
                          : 'bg-soft-green text-primary-dark'
                      }`}
                    >
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-primary">
                        {isVolunteer ? 'I WANT TO HELP' : 'I NEED HELP'}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold text-main-text">
                        {journey.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-secondary-text">
                    {journey.description}
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {journey.features.map((feature) => (
                      <li
                        className="flex items-start gap-2 text-sm text-main-text"
                        key={feature}
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Button
                      as={Link}
                      to={journey.to}
                      variant={isVolunteer ? 'primary' : 'secondary'}
                    >
                      {journey.action}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default JourneyChoiceSection
