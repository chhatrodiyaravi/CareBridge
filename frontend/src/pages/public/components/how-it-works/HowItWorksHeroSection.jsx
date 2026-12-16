import { ArrowRight, ChevronRight, HandHeart, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../../../../components/ui/Badge.jsx'
import Button from '../../../../components/ui/Button.jsx'
import Reveal from '../../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../../data/imageAssets.js'

function HowItWorksHeroSection() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
        <Reveal className="max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-secondary-text">
              <li>
                <Link className="transition-colors hover:text-primary" to="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-medium text-main-text">
                How It Works
              </li>
            </ol>
          </nav>
          <Badge variant="primary">HOW IT WORKS</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-main-text sm:text-5xl">
            Helping Each Other Has Never Been Easier
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg">
            CareBridge brings people together by connecting those who need a
            helping hand with volunteers who are ready to make a difference.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/auth/request-help" size="lg">
              Request Help <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button
              as={Link}
              to="/auth/register?role=volunteer"
              size="lg"
              variant="outline"
            >
              Become a Volunteer
            </Button>
          </div>
          <p className="mt-5 flex max-w-xl items-start gap-2 text-sm leading-6 text-secondary-text">
            <Info
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
            />
            <span>
              Frontend demo: registrations, submitted requests, and contact
              messages are not saved to or sent to a backend.
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-xl">
          <img
            alt="Illustration showing four steps for neighbors to connect and help one another"
            className="community-photo aspect-[16/9] w-full rounded-card object-contain shadow-card"
            decoding="async"
            height="768"
            fetchPriority="high"
            src={imageAssets.howItWorks.hero}
            width="1365"
          />
          <div className="absolute -bottom-4 left-3 flex max-w-[17rem] items-center gap-3 rounded-card border border-border bg-white p-3 shadow-card sm:-left-5 sm:bottom-6 sm:p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary">
              <HandHeart aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-main-text">A helping hand, nearby</p>
              <p className="mt-0.5 text-sm text-secondary-text">
                Everyday support starts with connection.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HowItWorksHeroSection
