import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {
  Badge,
  Button,
} from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

function ServicesHeroSection() {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex items-center gap-2 text-sm text-secondary-text">
                <li>
                  <Link
                    to="/"
                    className="rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={15} />
                </li>
                <li aria-current="page" className="font-medium text-main-text">
                  Services
                </li>
              </ol>
            </nav>
            <Badge variant="primary">OUR SERVICES</Badge>
            <h1
              id="services-hero-heading"
              className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-main-text sm:text-5xl"
            >
              A Little Help Can Make a Big Difference.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg sm:leading-8">
              From everyday errands to essential transportation, CareBridge
              connects you with people who are ready to lend a helping hand.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                as={Link}
                to="/auth/request-help"
                size="lg"
                className="w-full sm:w-auto"
              >
                Request Help
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button
                as={Link}
                to="/auth/register?role=volunteer"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Become a Volunteer
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 size-36 rounded-full bg-soft-green sm:size-48"
            />
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=85"
              alt="Community volunteers sharing practical support with neighbors"
              className="relative aspect-[4/3] w-full rounded-panel object-cover shadow-card"
              fetchPriority="high"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ServicesHeroSection
