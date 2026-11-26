import { Link } from 'react-router-dom'
import {
  ArrowRight,
  HeartHandshake,
  ShoppingBasket,
} from 'lucide-react'
import { Badge, Button, Card } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'

function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-24 overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <Badge variant="primary">Neighbors helping neighbors</Badge>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-main-text sm:text-5xl lg:text-6xl">
              Small Acts of Kindness. Big Changes in Lives.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg sm:leading-8">
              CareBridge connects people who need a helping hand with
              volunteers who care. Together, we make everyday life easier and
              communities stronger.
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
            <p className="mt-4 text-sm text-secondary-text">
              Practical support, built around the people who live nearby.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative px-2 pb-14 sm:px-8 sm:pb-12">
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 size-48 rounded-full bg-soft-green sm:size-64"
            />
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85"
              alt="Community volunteers working together to support their neighbors"
              className="relative aspect-[4/3] w-full rounded-panel object-cover shadow-card"
              fetchPriority="high"
            />
            <Card className="absolute bottom-1 left-0 right-0 max-w-sm sm:bottom-0 sm:left-0">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                  <ShoppingBasket size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <Badge variant="primary">Example request</Badge>
                  <p className="mt-2 font-semibold text-main-text">
                    Grocery pickup
                  </p>
                  <p className="mt-1 text-sm text-secondary-text">
                    A neighbor is ready to lend a hand.
                  </p>
                </div>
                <HeartHandshake
                  size={19}
                  aria-hidden="true"
                  className="ml-auto mt-1 shrink-0 text-primary"
                />
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HeroSection
