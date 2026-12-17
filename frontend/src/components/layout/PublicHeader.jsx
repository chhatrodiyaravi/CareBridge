import { createElement, useCallback, useEffect, useRef, useState } from 'react'
import {
  Activity,
  Bell,
  ChevronDown,
  ClipboardList,
  FileWarning,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  UserRoundCog,
  Users,
  X,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

const roleNavigation = {
  user: {
    label: 'User',
    dashboard: '/user/dashboard',
    links: [
      { to: '/user/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/user/requests', label: 'My Requests', icon: ClipboardList },
      { to: '/user/notifications', label: 'Notifications', icon: Bell },
      { to: '/user/profile', label: 'My Profile', icon: UserRound },
    ],
  },
  volunteer: {
    label: 'Volunteer',
    dashboard: '/volunteer/dashboard',
    links: [
      { to: '/volunteer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      {
        to: '/volunteer/requests',
        label: 'Available Requests',
        icon: ClipboardList,
      },
      { to: '/volunteer/my-tasks', label: 'My Tasks', icon: ClipboardList },
      { to: '/volunteer/notifications', label: 'Notifications', icon: Bell },
      { to: '/volunteer/profile', label: 'My Profile', icon: UserRound },
    ],
  },
  admin: {
    label: 'Admin',
    dashboard: '/admin/dashboard',
    links: [
      { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/admin/users', label: 'User Management', icon: Users },
      {
        to: '/admin/volunteers',
        label: 'Volunteer Management',
        icon: UserRoundCog,
      },
      { to: '/admin/requests', label: 'Requests', icon: ClipboardList },
      { to: '/admin/reports', label: 'Reports', icon: FileWarning },
      { to: '/admin/activity', label: 'Activity Logs', icon: Activity },
      { to: '/admin/profile', label: 'My Profile', icon: UserRound },
    ],
  },
}

function PublicHeader({
  brandHref = '/',
  navigation,
  actions,
  className = '',
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  const profileMenuRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { role, signOut } = useDemoSession()
  const { theme, onChange } = useTheme()
  const navigate = useNavigate()
  const account = roleNavigation[role]
  const menuId = `public-account-menu-${role || 'visitor'}`
  const headerActions = actions ?? (
    account ? (
      <>
        <Button
          as={Link}
          className="hidden lg:inline-flex"
          size="sm"
          to={account.dashboard}
          variant="outline"
        >
          <LayoutDashboard aria-hidden="true" className="h-4 w-4" />
          Dashboard
        </Button>
        <div
          className="relative"
          ref={profileMenuRef}
        >
          <button
            aria-expanded={profileMenuOpen}
            aria-label={`Open ${account.label.toLowerCase()} account menu`}
            className="inline-flex min-h-10 items-center gap-2 rounded-control border border-border bg-white px-3 text-sm font-medium text-main-text transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <UserRound aria-hidden="true" className="h-4 w-4" />
            <span>{account.label}</span>
            <ChevronDown aria-hidden="true" className="h-4 w-4" />
          </button>
          <AnimatePresence>
            {profileMenuOpen &&
              createElement(
                motion.div,
                {
                  animate: { opacity: 1, scale: 1, y: 0 },
                  className:
                    'absolute right-0 top-full z-50 mt-2 w-60 origin-top-right rounded-card border border-border bg-white p-2 shadow-popover',
                  exit: {
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 0.98,
                    y: shouldReduceMotion ? 0 : -4,
                  },
                  id: menuId,
                  initial: {
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 0.98,
                    y: shouldReduceMotion ? 0 : -4,
                  },
                  role: 'group',
                  transition: { duration: shouldReduceMotion ? 0 : 0.16 },
                },
                <>
                <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-secondary-text">
                  {account.label} account
                </p>
                <nav aria-label={`${account.label} account links`}>
                  {account.links.map(({ to, label, icon: Icon }) => (
                    <Link
                      className="flex min-h-10 items-center gap-2.5 rounded-control px-3 py-2 text-sm text-main-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                      key={to}
                      onClick={() => {
                        setProfileMenuOpen(false)
                        setMenuOpen(false)
                      }}
                      to={to}
                    >
                      {createElement(Icon, {
                        'aria-hidden': 'true',
                        className: 'h-4 w-4 shrink-0 text-secondary-text',
                      })}
                      {label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-1 border-t border-border pt-1">
                  <button
                    className="flex min-h-10 w-full items-center gap-2.5 rounded-control px-3 py-2 text-left text-sm text-secondary-text transition-colors hover:bg-background hover:text-main-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                    onClick={async () => {
                      const destination =
                        role === 'admin'
                          ? '/admin/login'
                          : `/login?role=${role}`
                      setProfileMenuOpen(false)
                      setMenuOpen(false)
                      try {
                        await signOut()
                        toast.success('You have been logged out.')
                        navigate(destination, { replace: true })
                      } catch (requestError) {
                        toast.error(requestError.message)
                      }
                    }}
                    type="button"
                  >
                    <LogOut aria-hidden="true" className="h-4 w-4" />
                    Log out
                  </button>
                </div>
                </>,
              )}
          </AnimatePresence>
        </div>
      </>
    ) : (
      <>
        <Button
          as={Link}
          className="flex-1 lg:flex-none"
          size="sm"
          to="/login"
          variant="outline"
        >
          Login
        </Button>
        <Button
          as={Link}
          className="flex-1 lg:flex-none"
          size="sm"
          to="/register"
        >
          Get Started
        </Button>
      </>
    )
  )

  const closeMenus = useCallback(() => {
    setMenuOpen(false)
    setProfileMenuOpen(false)
  }, [])

  useEffect(() => {
    function updateScrolledState() {
      setScrolled(window.scrollY > 8)
    }

    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    if (!menuOpen && !profileMenuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenus()
      }
    }

    function handlePointerDown(event) {
      if (
        profileMenuOpen &&
        !profileMenuRef.current?.contains(event.target)
      ) {
        setProfileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [closeMenus, menuOpen, profileMenuOpen])

  return (
    <header
      className={`sticky top-0 z-40 w-full overflow-x-clip border-b border-border bg-white/95 backdrop-blur transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      } ${className}`.trim()}
    >
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4 py-3 lg:col-start-1 lg:row-start-1">
          <Link
            to={brandHref}
            aria-label="CareBridge home"
            className="inline-flex w-fit items-center gap-2.5 rounded-control text-main-text"
          >
            <BrandLogo />
            <span className="text-lg font-semibold tracking-tight">
              CareBridge
            </span>
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="public-navigation-menu"
            onClick={() => {
              setMenuOpen((isOpen) => !isOpen)
              setProfileMenuOpen(false)
            }}
            className="inline-flex size-11 items-center justify-center rounded-control border border-border text-main-text transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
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
          className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out lg:contents ${
            menuOpen
              ? 'visible grid-rows-[1fr] opacity-100'
              : 'invisible grid-rows-[0fr] opacity-0 lg:visible lg:grid-rows-[1fr] lg:opacity-100'
          }`}
        >
          <div className="min-h-0 overflow-hidden lg:contents">
            <div className="flex flex-col gap-3 pb-4 lg:contents">
              {navigation && (
                <nav
                  aria-label="Main navigation"
                  className="flex flex-col items-center gap-1 lg:col-start-2 lg:row-start-1 lg:flex-row lg:justify-self-center lg:gap-1"
                  onClick={(event) => {
                    if (event.target.closest('a')) {
                      closeMenus()
                    }
                  }}
                >
                  {navigation}
                </nav>
              )}
              <div className="flex flex-wrap items-center justify-center gap-2 lg:col-start-3 lg:row-start-1 lg:justify-self-end">
                <ThemeToggle
                  onChange={onChange}
                  theme={theme}
                />
                {headerActions}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default PublicHeader
