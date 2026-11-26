import {
  AtSign,
  Camera,
  HeartHandshake,
  MessageCircle,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Badge, Button } from '../components/ui/index.js'
import { PublicFooter, PublicHeader } from '../components/layout/index.js'
import { assistanceCategories } from '../data/homePageData.js'

const navigationLinks = [
  { label: 'Home', section: 'home' },
  { label: 'About', path: '/about' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
]

const navLinkClass =
  'rounded-control px-3 py-2 text-sm font-medium text-secondary-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

function getSectionHref(section, isHomePage, isServicesPage) {
  const isLocalSection =
    section === 'contact' ||
    isHomePage ||
    (isServicesPage && section === 'how-it-works')

  return `${isLocalSection ? '' : '/'}#${section}`
}

function PublicSiteLayout({ children }) {
  const { pathname } = useLocation()
  const isHomePage = pathname === '/'
  const isAboutPage = pathname === '/about'
  const isServicesPage = pathname === '/services'
  const isHowItWorksPage = pathname === '/how-it-works'
  const isContactPage = pathname === '/contact'

  const renderNavigationLink = (item) => {
    const isCurrent =
      (item.section === 'home' && isHomePage) ||
      (item.path === '/about' && isAboutPage) ||
      (item.path === '/services' && isServicesPage) ||
      (item.path === '/how-it-works' && isHowItWorksPage) ||
      (item.path === '/contact' && isContactPage)

    if (item.path) {
      return (
        <Link
          key={item.label}
          to={item.path}
          aria-current={isCurrent ? 'page' : undefined}
          className={navLinkClass}
        >
          {item.label}
        </Link>
      )
    }

    return (
      <a
        key={item.label}
        href={getSectionHref(item.section, isHomePage, isServicesPage)}
        className={navLinkClass}
      >
        {item.label}
      </a>
    )
  }

  return (
    <div className="min-h-screen bg-background text-main-text">
      <PublicHeader
        navigation={navigationLinks.map(renderNavigationLink)}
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

      {children}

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
                <li key={item.label}>
                  {item.path ? (
                    <Link
                      to={item.path}
                      className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={getSectionHref(
                        item.section,
                        isHomePage,
                        isServicesPage,
                      )}
                      className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {item.label}
                    </a>
                  )}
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
                    href={
                      isHomePage || isServicesPage
                        ? `#${category.id}`
                        : `/#${category.id}`
                    }
                    className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-main-text">Contact</h2>
            <p className="mt-4 text-xs text-secondary-text">
              Contact information will be provided later.
            </p>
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

export default PublicSiteLayout
