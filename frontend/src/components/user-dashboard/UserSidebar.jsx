import {
  Bell,
  ClipboardList,
  Compass,
  LayoutDashboard,
  LogOut,
  Plus,
  UserRound,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import DashboardSidebar from '../layout/DashboardSidebar.jsx'
import Button from '../ui/Button.jsx'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'

const navigationItems = [
  { to: '/user/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/user/services', label: 'Browse Services', icon: Compass },
  { to: '/user/requests/new', label: 'Request Help', icon: Plus },
  { to: '/user/requests', label: 'My Requests', icon: ClipboardList, end: true },
  { to: '/user/notifications', label: 'Notifications', icon: Bell },
  { to: '/user/profile', label: 'Profile', icon: UserRound },
]

function UserSidebar({ mobile = false, onNavigate }) {
  const navigate = useNavigate()
  const { profile } = useUserDemo()
  const { signOut } = useDemoSession()

  async function handleLogout() {
    try {
      await signOut()
      toast.success('You have been logged out.')
      navigate('/login?role=user', { replace: true })
      onNavigate?.()
    } catch (requestError) {
      toast.error(requestError.message)
    }
  }

  const signOutAction = (
    <Button
      className="w-full justify-start"
      onClick={handleLogout}
      variant="outline"
    >
      <LogOut aria-hidden="true" className="h-4 w-4" />
      Log out
    </Button>
  )

  if (mobile) {
    return (
      <div className="flex h-full flex-col">
        <DashboardSidebar
          className="flex-1 border-0 [&_nav]:pb-4 [&_ul]:flex-col [&_ul]:overflow-visible"
          footer={signOutAction}
          items={navigationItems}
        />
        <div className="border-t border-border p-4 md:hidden">
          <div className="mb-3">
            <p className="truncate text-sm font-medium text-main-text">
              {profile?.fullName}
            </p>
            <p className="text-xs text-secondary-text">CareBridge account</p>
          </div>
          {signOutAction}
        </div>
      </div>
    )
  }

  return (
    <DashboardSidebar
      className="h-full"
      footer={signOutAction}
      items={navigationItems}
    />
  )
}

export default UserSidebar
