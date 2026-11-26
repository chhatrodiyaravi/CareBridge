import { createElement } from 'react'
import { Eye, Target } from 'lucide-react'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

const principles = [
  {
    title: 'Our Mission',
    description:
      'To connect people in need with caring volunteers and make everyday assistance accessible to everyone.',
    icon: Target,
  },
  {
    title: 'Our Vision',
    description:
      'To build stronger communities where kindness, cooperation and mutual support become part of everyday life.',
    icon: Eye,
  },
]

function MissionVisionSection() {
  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="mission-vision-heading"
            title="What Guides Us"
            description="A shared purpose for making local support easier to find and offer."
          />
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.07}>
              <Card
                as="article"
                interactive
                className="h-full transition-transform hover:-translate-y-0.5"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-control bg-soft-green text-primary">
                  {createElement(principle.icon, {
                    size: 23,
                    'aria-hidden': true,
                  })}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-main-text">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-xl leading-7 text-secondary-text">
                  {principle.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MissionVisionSection
