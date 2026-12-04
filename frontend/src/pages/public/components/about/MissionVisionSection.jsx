import { createElement } from 'react'
import { Eye, Target } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

const principles = [
  {
    title: 'Our Mission',
    description:
      'To make everyday assistance more accessible by connecting people who need help with volunteers willing to support their community.',
    icon: Target,
    image: '/assets/community-mission.svg',
  },
  {
    title: 'Our Vision',
    description:
      'To build a connected and supportive community where people can easily offer and receive practical assistance.',
    icon: Eye,
    image: '/assets/community-vision.svg',
  },
]

function MissionVisionSection() {
  const shouldReduceMotion = useReducedMotion()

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
                interactive={!shouldReduceMotion}
                className="h-full"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                    {createElement(principle.icon, {
                      size: 23,
                      'aria-hidden': true,
                    })}
                  </span>
                  <img
                    alt=""
                    aria-hidden="true"
                    className="h-20 w-28 object-contain sm:h-24 sm:w-32"
                    height="120"
                    loading="lazy"
                    src={principle.image}
                    width="180"
                  />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-main-text">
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
