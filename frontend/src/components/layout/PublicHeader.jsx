import { useState } from 'react'
import { HeartHandshake, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

function PublicHeader({
  brandHref = '/',
  navigation,
  actions,
  className = '',
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur ${className}`.trim()}
    >
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4 py-3 sm:shrink-0">
          <Link
            to={brandHref}
            aria-label="CareBridge home"
            className="inline-flex w-fit items-center gap-2.5 rounded-control text-main-text"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-control bg-soft-green text-primary">
              <HeartHandshake size={21} aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              CareBridge
            </span>
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="public-navigation-menu"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            className="inline-flex size-10 items-center justify-center rounded-control border border-border text-main-text transition-colors hover:bg-background sm:hidden"
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
        <div
          id="public-navigation-menu"
          className={`${menuOpen ? 'flex' : 'hidden'} flex-col gap-3 pb-4 sm:flex sm:flex-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pb-0`}
        >
          {navigation && (
            <nav
              aria-label="Main navigation"
              onClick={() => setMenuOpen(false)}
              className="flex flex-col gap-1 sm:flex-1 sm:flex-row sm:justify-center sm:gap-1"
            >
              {navigation}
            </nav>
          )}
          {actions && (
            <div
              onClick={() => setMenuOpen(false)}
              className="flex flex-wrap items-center gap-2 sm:ml-auto"
            >
              {actions}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default PublicHeader
