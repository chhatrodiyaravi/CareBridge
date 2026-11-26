import {
  AtSign,
  Camera,
  HeartHandshake,
  MessageCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button } from '../../components/ui/index.js'
import { PublicFooter, PublicHeader } from '../../components/layout/index.js'
import { assistanceCategories } from '../../data/homePageData.js'
import AssistanceSection from './components/AssistanceSection.jsx'
import FinalCtaSection from './components/FinalCtaSection.jsx'
import HeroSection from './components/HeroSection.jsx'
import HowItWorksSection from './components/HowItWorksSection.jsx'
import ImpactSection from './components/ImpactSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import VolunteerCtaSection from './components/VolunteerCtaSection.jsx'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-main-text">
      <PublicHeader
        navigation={navigationLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={item.label === 'Home' ? 'page' : undefined}
            className="rounded-control px-3 py-2 text-sm font-medium text-secondary-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {item.label}
          </a>
        ))}
        actions={
          <>
            <Button
              as={Link}
              to="/auth/login"
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              Login
            </Button>
            <Button
              as={Link}
              to="/auth/register"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              Get Started
            </Button>
          </>
        }
      />

      <HeroSection />
      <ImpactSection />
      <AssistanceSection />
      <HowItWorksSection />
      <VolunteerCtaSection />
      <TestimonialsSection />
      <FinalCtaSection />

      <PublicFooter id="contact">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-control text-main-text"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-control bg-soft-green text-primary">
                <HeartHandshake size={21} aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                CareBridge
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-secondary-text">
              A community network connecting people who need practical support
              with neighbors who are ready to help.
            </p>
            <div className="mt-4">
              <Badge variant="outline">Support starts nearby</Badge>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-main-text">
              Quick links
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Assistance categories">
            <h2 className="text-sm font-semibold text-main-text">
              Get assistance
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {assistanceCategories.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#${category.id}`}
                    className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-main-text">
              Contact
            </h2>
            <p className="mt-4 text-xs text-secondary-text">
              Placeholder contact details
            </p>
            <a
              href="mailto:hello@carebridge.example"
              className="mt-2 block break-all text-sm text-secondary-text hover:text-primary"
            >
              hello@carebridge.example
            </a>
            <a
              href="tel:+15550100100"
              className="mt-2 block text-sm text-secondary-text hover:text-primary"
            >
              +1 (555) 010-0100
            </a>
            <h3 className="mt-5 text-sm font-semibold text-main-text">
              Social profiles coming soon
            </h3>
            <div className="mt-3 flex items-center gap-2 text-secondary-text">
              <span
                role="img"
                aria-label="Social contact icon placeholder"
                className="inline-flex size-9 items-center justify-center rounded-control border border-border bg-white"
              >
                <AtSign size={17} aria-hidden="true" />
              </span>
              <span
                role="img"
                aria-label="Photo-sharing social icon placeholder"
                className="inline-flex size-9 items-center justify-center rounded-control border border-border bg-white"
              >
                <Camera size={17} aria-hidden="true" />
              </span>
              <span
                role="img"
                aria-label="Community social icon placeholder"
                className="inline-flex size-9 items-center justify-center rounded-control border border-border bg-white"
              >
                <MessageCircle size={17} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </PublicFooter>
    </div>
  )
}

export default HomePage
