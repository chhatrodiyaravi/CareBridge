import { ArrowRight, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Card } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../data/imageAssets.js'

function VolunteerCtaSection() {
  return (
    <section
      id="volunteer"
      className="scroll-mt-24 bg-background px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Card
            padding="none"
            className="relative isolate overflow-hidden border-0 bg-primary-dark shadow-none"
          >
            <img
              src={imageAssets.home.cta}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover"
              data-scroll-parallax
              loading="lazy"
              decoding="async"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-slate-900/45"
            />
            <div className="relative flex flex-col gap-8 px-6 py-9 sm:px-9 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
              <div className="max-w-2xl">
                <span className="mb-4 inline-flex size-11 items-center justify-center rounded-control bg-white/10 text-white">
                  <HeartHandshake size={22} aria-hidden="true" />
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Your Time Can Make a Difference
                </h2>
                <p className="mt-3 text-base leading-7 text-white/80">
                  Join a community of caring volunteers and help someone
                  nearby.
                </p>
              </div>
              <Button
                as={Link}
                to="/auth/register?role=volunteer"
                variant="outline"
                size="lg"
                className="w-full shrink-0 shadow-md sm:w-auto"
              >
                Become a Volunteer
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default VolunteerCtaSection
