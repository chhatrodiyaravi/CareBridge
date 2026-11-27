import {
  Bell,
  ClipboardList,
  Compass,
  LayoutDashboard,
  LogOut,
  UserRound,
} from 'lucide-react'
import DashboardSidebar from '../layout/DashboardSidebar.jsx'
import Button from '../ui/Button.jsx'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'

const navigationItems = [
  {
    to: '/volunteer/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: '/volunteer/requests',
    label: 'Browse Requests',
    icon: Compass,
    end: true,
  },
  {
    to: '/volunteer/my-tasks',
    label: 'My Tasks',
    icon: ClipboardList,
  },
  {
    to: '/volunteer/notifications',
    label: 'Notifications',
    icon: Bell,
  },
  {
    to: '/volunteer/profile',
    label: 'My Profile',
    icon: UserRound,
  },
]

function VolunteerSidebar({ mobile = false, onNavigate, onLogout }) {
  const { profile } = useVolunteerDemo()
  const logoutAction = (
    <Button
      className="w-full justify-start"
      onClick={() => {
        onLogout()
        onNavigate?.()
      }}
      variant="outline"
    >
      <LogOut aria-hidden="true" className="h-4 w-4" />
      Logout
    </Button>
  )

  if (mobile) {
    return (
      <div className="flex h-full flex-col">
        <DashboardSidebar
          className="flex-1 border-0 [&_nav]:pb-4 [&_ul]:flex-col [&_ul]:overflow-visible"
          items={navigationItems}
          onNavigate={onNavigate}
        />
        <div className="border-t border-border p-4 md:hidden">
          <div className="mb-3">
            <p className="truncate text-sm font-medium text-main-text">
              {profile.fullName}
            </p>
            <p className="text-xs text-secondary-text">Volunteer demo account</p>
          </div>
          {logoutAction}
        </div>
      </div>
    )
  }

  return (
    <DashboardSidebar
      className="h-full"
      footer={logoutAction}
      items={navigationItems}
    />
  )
}

export default VolunteerSidebar
