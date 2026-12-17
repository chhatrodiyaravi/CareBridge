import {
  Activity,
  Bell,
  ClipboardList,
  FileWarning,
  LayoutDashboard,
  LogOut,
  UserRound,
  Users,
  UserRoundCog,
  BriefcaseBusiness,
  Star,
} from 'lucide-react'
import DashboardSidebar from '../layout/DashboardSidebar.jsx'
import Button from '../ui/Button.jsx'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'

const navigationItems = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
  {
    to: '/admin/volunteers',
    label: 'Manage Volunteers',
    icon: UserRoundCog,
  },
  {
    to: '/admin/requests',
    label: 'Assistance Requests',
    icon: ClipboardList,
  },
  {
    to: '/admin/services',
    label: 'Manage Services',
    icon: BriefcaseBusiness,
  },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  {
    to: '/admin/reports',
    label: 'Reports & Issues',
    icon: FileWarning,
    end: true,
  },
  { to: '/admin/activity', label: 'Activity Logs', icon: Activity },
  { to: '/admin/profile', label: 'My Profile', icon: UserRound },
]

function AdminSidebar({ mobile = false, onNavigate, onLogout }) {
  const { profile } = useAdminDemo()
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
              {profile?.fullName}
            </p>
            <p className="text-xs text-secondary-text">Administrator account</p>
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

export default AdminSidebar
