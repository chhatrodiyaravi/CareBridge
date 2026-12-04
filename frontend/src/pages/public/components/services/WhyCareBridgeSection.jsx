import { ClipboardList, HandHeart, HeartHandshake, Users } from 'lucide-react'
import Reveal from '../../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../../data/imageAssets.js'

const reasons = [
  {
    title: 'Community-focused support',
    description:
      'Bring people seeking practical help together with volunteers in their community.',
    icon: Users,
  },
  {
    title: 'A simple request process',
    description:
      'Choose a category and explain the assistance you are looking for.',
    icon: ClipboardList,
  },
  {
    title: 'Volunteer participation',
    description:
      'Volunteers can review requests and accept tasks they can reasonably complete.',
    icon: HeartHandshake,
  },
  {
    title: 'Everyday practical help',
    description:
      'Find a place to request support with errands, transportation, and other daily needs.',
    icon: HandHeart,
  },
]

function WhyCareBridgeSection() {
  return (
    <section
      aria-labelledby="why-carebridge-heading"
      className="overflow-hidden bg-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 size-28 rounded-full bg-soft-green sm:size-40"
            />
            <img
              src={imageAssets.home.hero}
              alt="Volunteers working together during a community activity"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
              className="community-photo relative aspect-[4/3] w-full rounded-panel object-cover shadow-card"
            />
            <p className="absolute bottom-4 left-4 rounded-control bg-white/95 px-4 py-3 text-sm font-semibold text-main-text shadow-card">
              Neighbors helping neighbors.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary">
              PRACTICAL SUPPORT, TOGETHER
            </p>
            <h2
              id="why-carebridge-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-main-text sm:text-4xl"
            >
              Why Choose CareBridge?
            </h2>
            <p className="mt-4 text-base leading-7 text-secondary-text">
              CareBridge offers a straightforward way to ask for everyday help
              and for volunteers to support people in their community.
            </p>

            <ul className="mt-7 grid gap-5 sm:grid-cols-2">
              {reasons.map((reason) => {
                const Icon = reason.icon

                return (
                  <li className="flex items-start gap-3" key={reason.title}>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-main-text">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-secondary-text">
                        {reason.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default WhyCareBridgeSection
