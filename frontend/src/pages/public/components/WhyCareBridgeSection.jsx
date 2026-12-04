import { createElement } from 'react'
import { Card, SectionHeading } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { waysWeHelp } from '../../../data/aboutPageData.js'

function WhyCareBridgeSection() {
  return (
    <section
      aria-labelledby="why-carebridge-heading"
      className="bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="why-carebridge-heading"
            eyebrow="Why CareBridge"
            title="Support Designed Around Everyday Needs"
            description="A straightforward way to share practical needs and find ways to help in your community."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {waysWeHelp.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <Card as="article" className="h-full">
                <span className="inline-flex size-11 items-center justify-center rounded-control bg-soft-green text-primary">
                  {createElement(item.icon, {
                    size: 21,
                    'aria-hidden': true,
                  })}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-main-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary-text">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyCareBridgeSection
