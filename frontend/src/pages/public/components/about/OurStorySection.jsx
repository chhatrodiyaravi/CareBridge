import { Check } from 'lucide-react'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../../data/imageAssets.js'

const storyPoints = [
  'Everyday activities can become difficult when someone has no support nearby.',
  'Many people are willing to help, but may not know who could use support.',
  'CareBridge is designed to connect those who need help with people ready to offer it.',
  'The platform aims to make requesting and offering assistance simple.',
]

function OurStorySection() {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="bg-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-panel shadow-card">
              <img
                src={imageAssets.about.story}
                alt="Community volunteers joining hands before a group activity"
                width="640"
                height="480"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <Card className="absolute -bottom-5 right-3 max-w-xs sm:right-6">
              <p className="text-sm font-medium text-primary-dark">
                Small actions can bring neighbors closer.
              </p>
            </Card>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <SectionHeading
              id="our-story-heading"
              title="Every Community Needs a Helping Hand"
            />
            <p className="mt-5 text-base leading-7 text-secondary-text">
              CareBridge is built around a simple idea: people should be able
              to ask for practical help, and people who want to help should
              have a clear way to find them. Everyday tasks like a grocery
              pickup or a ride can become difficult when support is hard to
              find. The platform is designed to make those local connections
              easier to start.
            </p>
            <ul className="mt-6 space-y-4">
              {storyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary">
                    <Check size={15} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-6 text-main-text">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default OurStorySection
