import { Bell, LogOut, Menu, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import DashboardHeader from '../layout/DashboardHeader.jsx'
import Avatar from '../ui/Avatar.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import Button from '../ui/Button.jsx'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'

function getPageDetails(pathname) {
  if (pathname === '/volunteer/dashboard') {
    return { title: 'Dashboard', description: 'Your volunteer activity at a glance.' }
  }
  if (pathname === '/volunteer/requests') {
    return { title: 'Browse Requests', description: 'Find an assistance request that suits you.' }
  }
  if (pathname.startsWith('/volunteer/requests/')) {
    return { title: 'Request Details', description: 'Review the request before deciding to help.' }
  }
  if (pathname === '/volunteer/my-tasks') {
    return { title: 'My Tasks', description: 'Manage the requests you have accepted.' }
  }
  if (pathname.startsWith('/volunteer/my-tasks/')) {
    return { title: 'Task Details', description: 'Review the task and update its progress.' }
  }
  if (pathname === '/volunteer/notifications') {
    return { title: 'Notifications', description: 'Updates about your community activity.' }
  }
  if (pathname === '/volunteer/profile') {
    return { title: 'My Profile', description: 'Manage your volunteer information.' }
  }
  return { title: 'Volunteer Dashboard', description: 'Your CareBridge account.' }
}

function VolunteerHeader({ onMenuClick, onLogout }) {
  const { profile, unreadNotificationCount } = useVolunteerDemo()
  const { pathname } = useLocation()
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const page = getPageDetails(pathname)
  const breadcrumbs =
    pathname === '/volunteer/dashboard'
      ? []
      : [
          { label: 'Dashboard', to: '/volunteer/dashboard' },
          { label: page.title },
        ]

  const actions = (
    <div className="flex items-center gap-2 sm:gap-3">
      <Link
        aria-label={
          unreadNotificationCount
            ? `Notifications, ${unreadNotificationCount} unread`
            : 'Notifications'
        }
        className="relative inline-flex size-10 items-center justify-center rounded-control text-secondary-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        to="/volunteer/notifications"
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
              to="/volunteer/profile"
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
              onClick={() => {
                setProfileMenuOpen(false)
                onLogout()
              }}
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
      <div className="flex items-center gap-3 px-4 pt-3 lg:hidden">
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
        className="border-0"
        description={page.description}
        profile={null}
        title={page.title}
      />
    </div>
  )
}

export default VolunteerHeader
