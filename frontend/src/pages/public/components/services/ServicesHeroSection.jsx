import { ArrowDown, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../../data/imageAssets.js'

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
              Support That Makes Everyday Life Easier
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg sm:leading-8">
              From essential errands to transportation, CareBridge connects
              people with volunteers who are ready to make a difference.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                as="a"
                href="#services"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Our Services
                <ArrowDown size={18} aria-hidden="true" />
              </Button>
              <Button
                as={Link}
                to="/auth/request-help"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Request Help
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
              src={imageAssets.services.hero}
              alt="A group of people walking together outdoors, representing community connection"
              width="1200"
              height="900"
              className="community-photo relative aspect-[4/3] w-full rounded-panel object-cover shadow-card"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ServicesHeroSection
