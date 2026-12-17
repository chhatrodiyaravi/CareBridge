import { ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import BrandLogo from '../components/ui/BrandLogo.jsx'
import { PublicFooter, PublicHeader } from '../components/layout/index.js'
import { useServices } from '../context/ServiceContext.jsx'

const navigationLinks = [
  { label: 'Home', section: 'home' },
  { label: 'About', path: '/about' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
]

const navLinkClass =
  'relative rounded-control px-3 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

function getSectionHref(section, isHomePage, isServicesPage) {
  const isLocalSection =
    section === 'contact' ||
    isHomePage ||
    (isServicesPage && section === 'how-it-works')

  return `${isLocalSection ? '' : '/'}#${section}`
}

function PublicSiteLayout({ children }) {
  const { services } = useServices()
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
          className={`${navLinkClass} ${
            isCurrent
              ? 'bg-primary/10 text-primary-dark after:scale-x-100'
              : 'text-secondary-text after:scale-x-0 hover:bg-background hover:text-primary hover:after:scale-x-100'
          }`}
        >
          {item.label}
        </Link>
      )
    }

    return (
      <Link
        key={item.label}
        to={getSectionHref(item.section, isHomePage, isServicesPage)}
        aria-current={isCurrent ? 'page' : undefined}
        className={`${navLinkClass} ${
          isCurrent
            ? 'bg-primary/10 text-primary-dark after:scale-x-100'
            : 'text-secondary-text after:scale-x-0 hover:bg-background hover:text-primary hover:after:scale-x-100'
        }`}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div className="min-h-screen bg-background text-main-text">
      <PublicHeader
        navigation={navigationLinks.map(renderNavigationLink)}
      />

      {children}

      <PublicFooter id="contact">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-control text-main-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <BrandLogo />
              <span className="text-lg font-semibold tracking-tight">
                CareBridge
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-secondary-text">
              A community network connecting people who need practical support
              with neighbors who are ready to help.
            </p>
            <p className="mt-4 text-sm font-medium text-secondary">
              Neighbors helping neighbors.
            </p>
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
                      aria-current={
                        item.path === pathname ? 'page' : undefined
                      }
                      className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <Link
                      to={getSectionHref(
                        item.section,
                        isHomePage,
                        isServicesPage,
                      )}
                      aria-current={
                        item.section === 'home' && isHomePage
                          ? 'page'
                          : undefined
                      }
                      className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our services">
            <h2 className="text-sm font-semibold text-main-text">
              Our services
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${encodeURIComponent(service.slug)}`}
                    className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              {services.length === 0 && (
                <li>
                  <Link
                    to="/services"
                    className="rounded-sm text-secondary-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Browse available services
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-main-text">
              Contact CareBridge
            </h2>
            <p className="mt-4 text-sm leading-6 text-secondary-text">
              Public phone and email details are not available yet.
            </p>
            <Link
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              to="/contact"
            >
              Visit our contact page
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </PublicFooter>
    </div>
  )
}

export default PublicSiteLayout
