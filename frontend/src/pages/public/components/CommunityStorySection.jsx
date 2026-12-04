import { ArrowRight } from 'lucide-react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Badge } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../data/imageAssets.js'

function CommunityStorySection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="community-story-heading"
      className="overflow-hidden bg-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative">
            <Motion.div
              initial={{
                opacity: shouldReduceMotion ? 1 : 0,
                scale: shouldReduceMotion ? 1 : 0.98,
              }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
              className="overflow-hidden rounded-panel shadow-card"
            >
              <img
                src={imageAssets.home.story}
                alt="Volunteers passing boxes of food supplies to community members"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </Motion.div>
            <Badge
              variant="primary"
              className="absolute bottom-4 left-4 shadow-card sm:bottom-6 sm:left-6"
            >
              Everyday support, close to home
            </Badge>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              Neighbors helping neighbors
            </p>
            <h2
              id="community-story-heading"
              className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-main-text sm:text-3xl"
            >
              The most meaningful help often starts with a small moment.
            </h2>
            <p className="mt-4 leading-7 text-secondary-text">
              A grocery pickup, a ride to an appointment, or an extra set of
              hands can make an ordinary day easier. CareBridge helps people
              describe practical needs and connect with volunteers willing to
              support their neighbors.
            </p>
            <Link
              to="/services"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-control font-medium text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore ways to help
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CommunityStorySection
