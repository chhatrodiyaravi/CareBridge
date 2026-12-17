import { Bell, LogOut, Menu, UserRound } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useLocation } from 'react-router-dom'
import { formatDateTime } from '../../utils/dateFormatting.js'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import Avatar from '../ui/Avatar.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import Button from '../ui/Button.jsx'
import DashboardHeader from '../layout/DashboardHeader.jsx'

function getPageDetails(pathname) {
  if (pathname === '/admin/dashboard') {
    return { title: 'Overview', description: 'CareBridge platform overview.' }
  }
  if (pathname === '/admin/users') {
    return { title: 'Manage Users', description: 'Review CareBridge user accounts.' }
  }
  if (pathname.startsWith('/admin/users/')) {
    return { title: 'User Details', description: 'Review the account and request history.' }
  }
  if (pathname === '/admin/volunteers') {
    return { title: 'Manage Volunteers', description: 'Review volunteer profiles and activity.' }
  }
  if (pathname.startsWith('/admin/volunteers/')) {
    return { title: 'Volunteer Details', description: 'Review volunteer profile and tasks.' }
  }
  if (pathname === '/admin/requests') {
    return { title: 'Assistance Requests', description: 'Monitor request status and assignments.' }
  }
  if (pathname === '/admin/services') {
    return { title: 'Manage Services', description: 'Manage published service listings.' }
  }
  if (pathname === '/admin/reviews') {
    return { title: 'Reviews', description: 'Review and moderate customer feedback.' }
  }
  if (pathname === '/admin/notifications') {
    return { title: 'Notifications', description: 'Updates about CareBridge activity.' }
  }
  if (pathname.startsWith('/admin/requests/')) {
    return { title: 'Request Details', description: 'Review request history and update its status.' }
  }
  if (pathname === '/admin/reports') {
    return { title: 'Reports & Issues', description: 'Report management is not available in the backend yet.' }
  }
  if (pathname === '/admin/activity') {
    return { title: 'Activity Logs', description: 'Activity logs are not available in the backend yet.' }
  }
  if (pathname === '/admin/profile') {
    return { title: 'My Profile', description: 'View your administrator account details.' }
  }
  return { title: 'Admin Dashboard', description: 'CareBridge administration.' }
}

function AdminHeader({ onMenuClick, onLogout }) {
  const {
    profile,
    notifications,
    unreadNotificationCount,
    notificationsLoading,
    notificationsError,
    refreshNotifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAdminDemo()
  const { pathname } = useLocation()
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const page = getPageDetails(pathname)
  const breadcrumbs =
    pathname === '/admin/dashboard'
      ? []
      : [
          { label: 'Overview', to: '/admin/dashboard' },
          { label: page.title },
        ]
  const orderedNotifications = [...notifications]
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
    .slice(0, 3)

  async function handleMarkNotificationRead(id) {
    try {
      await markNotificationRead(id)
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function handleMarkAllNotificationsRead() {
    try {
      await markAllNotificationsRead()
    } catch (error) {
      toast.error(error.message)
    }
  }

  const actions = (
    <div className="flex items-center gap-2 sm:gap-3">
      <div
        className="relative"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setNotificationsOpen(false)
          }
        }}
      >
        <button
          aria-expanded={notificationsOpen}
          aria-haspopup="menu"
          aria-label={
            unreadNotificationCount
              ? `Notifications, ${unreadNotificationCount} unread`
              : 'Notifications'
          }
          className="relative inline-flex size-10 items-center justify-center rounded-control text-secondary-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
          onClick={() => setNotificationsOpen((open) => !open)}
          type="button"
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
        </button>
        {notificationsOpen && (
          <div
            className="absolute right-0 top-full z-30 mt-2 w-[min(22rem,90vw)] rounded-card border border-border bg-white p-3 shadow-popover"
            role="menu"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border pb-2">
              <p className="text-sm font-semibold text-main-text">
                Notifications
              </p>
              {unreadNotificationCount > 0 && (
                <button
                  className="text-xs font-medium text-primary hover:text-primary-dark"
                  onClick={handleMarkAllNotificationsRead}
                  type="button"
                >
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto py-1">
              {notificationsLoading ? (
                <p className="px-2 py-4 text-sm text-secondary-text">
                  Loading notifications...
                </p>
              ) : notificationsError ? (
                <div className="px-2 py-4 text-sm" role="alert">
                  <p className="text-secondary-text">
                    {notificationsError}
                  </p>
                  <button
                    className="mt-2 font-medium text-primary hover:text-primary-dark"
                    onClick={() => refreshNotifications()}
                    type="button"
                  >
                    Try again
                  </button>
                </div>
              ) : orderedNotifications.length ? (
                orderedNotifications.map((notification) => (
                  <button
                    className="block w-full rounded-control px-2 py-2 text-left hover:bg-background"
                    key={notification.id}
                    onClick={() =>
                      handleMarkNotificationRead(notification.id)
                    }
                    role="menuitem"
                    type="button"
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-medium text-main-text">
                      {notification.title}
                      {!notification.isRead && (
                        <span className="size-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </span>
                    <span className="mt-1 block text-xs text-secondary-text">
                      {notification.message}
                    </span>
                    <span className="mt-1 block text-[11px] text-secondary-text">
                      {formatDateTime(notification.createdAt)}
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-2 py-4 text-sm text-secondary-text">
                  No notifications yet.
                </p>
              )}
            </div>
            <Link
              className="mt-1 block border-t border-border px-2 pt-2 text-sm font-medium text-primary hover:text-primary-dark"
              onClick={() => setNotificationsOpen(false)}
              role="menuitem"
              to="/admin/notifications"
            >
              View all notifications
            </Link>
          </div>
        )}
      </div>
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
          aria-label="Open admin profile menu"
          className="flex items-center gap-2 rounded-control p-1.5 text-main-text transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-primary"
          onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <Avatar name={profile?.fullName || ''} size="sm" />
          <span className="hidden max-w-36 truncate text-sm font-medium sm:block">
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
              to="/admin/profile"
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
          aria-label="Open admin navigation"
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

export default AdminHeader
