import { Bell, LogOut, Menu, UserRound } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import DashboardHeader from '../layout/DashboardHeader.jsx'
import Avatar from '../ui/Avatar.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import Button from '../ui/Button.jsx'
import { useUserDemo } from '../../context/UserDemoContext.jsx'

function getPageDetails(pathname) {
  if (pathname === '/user/dashboard') {
    return { title: 'Dashboard', description: 'Your CareBridge activity at a glance.' }
  }
  if (pathname === '/user/services') {
    return { title: 'Browse Services', description: 'Explore practical assistance categories.' }
  }
  if (pathname === '/user/requests/new') {
    return { title: 'Request Assistance', description: 'Share what support would be helpful.' }
  }
  if (pathname.endsWith('/requests/new')) {
    return { title: 'Request Assistance', description: 'Share what support would be helpful.' }
  }
  if (pathname.startsWith('/user/requests/')) {
    return { title: 'Request Details', description: 'Review the details and current progress.' }
  }
  if (pathname === '/user/requests') {
    return { title: 'My Requests', description: 'Review and manage your assistance requests.' }
  }
  if (pathname === '/user/notifications') {
    return { title: 'Notifications', description: 'Updates about your CareBridge activity.' }
  }
  if (pathname === '/user/profile') {
    return { title: 'My Profile', description: 'Manage your contact and location details.' }
  }
  return { title: 'User Dashboard', description: 'Your CareBridge account.' }
}

function UserHeader({ onMenuClick }) {
  const { profile, unreadNotificationCount } = useUserDemo()
  const { signOut } = useDemoSession()
  const { pathname } = useLocation()
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const page = getPageDetails(pathname)
  const breadcrumbs =
    pathname === '/user/dashboard'
      ? []
      : [
          { label: 'Dashboard', to: '/user/dashboard' },
          { label: page.title },
        ]

  async function handleLogout() {
    setProfileMenuOpen(false)
    try {
      await signOut()
      toast.success('You have been logged out.')
      navigate('/login?role=user', { replace: true })
    } catch (requestError) {
      toast.error(requestError.message)
    }
  }

  const actions = (
    <div className="flex items-center gap-2 sm:gap-3">
      <Link
        aria-label={
          unreadNotificationCount
            ? `Notifications, ${unreadNotificationCount} unread`
            : 'Notifications'
        }
        className="relative inline-flex size-10 items-center justify-center rounded-control text-secondary-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        to="/user/notifications"
      >
        <Bell aria-hidden="true" className="h-5 w-5" />
        {unreadNotificationCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-white"
          >
            {unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}
          </span>
        )}
      </Link>
      <div
        className="relative"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setProfileMenuOpen(false)
          }
        }}
      >
        <button
          aria-expanded={profileMenuOpen}
          aria-haspopup="menu"
          aria-label="Open profile menu"
          className="flex items-center gap-2 rounded-control p-1.5 text-main-text transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-primary"
          onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <Avatar name={profile?.fullName || ''} size="sm" />
          <span className="hidden max-w-32 truncate text-sm font-medium sm:block">
            {profile?.fullName}
          </span>
        </button>
        {profileMenuOpen && (
          <div
            className="absolute right-0 top-full z-30 mt-2 w-52 rounded-card border border-border bg-white p-2 shadow-popover"
            role="menu"
          >
            <Link
              className="flex items-center gap-2 rounded-control px-3 py-2 text-sm text-main-text hover:bg-background"
              onClick={() => setProfileMenuOpen(false)}
              role="menuitem"
              to="/user/profile"
            >
              <UserRound aria-hidden="true" className="h-4 w-4" />
              My Profile
            </Link>
            <Link
              className="flex items-center gap-2 rounded-control px-3 py-2 text-sm text-main-text hover:bg-background"
              onClick={() => setProfileMenuOpen(false)}
              role="menuitem"
              to="/"
            >
              CareBridge website
            </Link>
            <button
              className="flex w-full items-center gap-2 rounded-control px-3 py-2 text-left text-sm text-main-text hover:bg-background"
              onClick={handleLogout}
              role="menuitem"
              type="button"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Log out
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="border-b border-border bg-white">
      <div className="flex items-center gap-3 px-4 pt-3 md:hidden">
        <Button
          aria-label="Open dashboard navigation"
          className="shrink-0"
          onClick={onMenuClick}
          variant="outline"
        >
          <Menu aria-hidden="true" className="h-4 w-4" />
        </Button>
        <Link
          aria-label="CareBridge home"
          className="inline-flex items-center gap-2 rounded-control text-main-text"
          to="/"
        >
          <BrandLogo size={32} />
          <span className="font-semibold tracking-tight">CareBridge</span>
        </Link>
      </div>
      <DashboardHeader
        actions={actions}
        breadcrumbs={breadcrumbs}
        description={page.description}
        profile={null}
        title={page.title}
        className="border-0"
      />
    </div>
  )
}

export default UserHeader
