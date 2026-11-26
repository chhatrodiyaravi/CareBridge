import { ArrowRight, ChevronRight, HandHeart } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../../../../components/ui/Badge.jsx'
import Button from '../../../../components/ui/Button.jsx'
import Reveal from '../../../../components/common/Reveal.jsx'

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
            Making Helping Others Simple.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg">
            Whether you need a helping hand or want to make a difference,
            CareBridge makes connecting with your community simple.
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
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-xl">
          <img
            alt="Community volunteers working together to support their neighbors"
            className="aspect-[4/3] w-full rounded-card object-cover shadow-card"
            height="900"
            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85"
            width="1200"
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
