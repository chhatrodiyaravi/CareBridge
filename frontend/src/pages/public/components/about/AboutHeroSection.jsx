import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-heading"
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
                  About Us
                </li>
              </ol>
            </nav>
            <Badge variant="primary">ABOUT CAREBRIDGE</Badge>
            <h1
              id="about-heading"
              className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-main-text sm:text-5xl"
            >
              Building Stronger Communities Through Kindness.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg sm:leading-8">
              We believe that a little help can make a big difference.
              CareBridge brings people together to make everyday assistance
              easier, more accessible and more meaningful.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-5 -top-5 size-36 rounded-full bg-soft-green sm:size-48"
            />
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85"
              alt="Volunteers coming together to support people in their community"
              className="relative aspect-[4/3] w-full rounded-panel object-cover shadow-card"
              fetchPriority="high"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutHeroSection
