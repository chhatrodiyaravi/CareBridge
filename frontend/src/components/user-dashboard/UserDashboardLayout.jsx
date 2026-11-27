import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { UserDemoProvider } from '../../context/UserDemoContext.jsx'
import UserHeader from './UserHeader.jsx'
import UserSidebar from './UserSidebar.jsx'

function UserDashboardFrame() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <div className="min-h-screen bg-background md:flex">
      <div className="hidden md:block md:w-64 md:shrink-0">
        <UserSidebar />
      </div>
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="Close dashboard navigation"
            className="absolute inset-0 h-full w-full bg-main-text/40"
            onClick={() => setMobileMenuOpen(false)}
            type="button"
          />
          <aside
            aria-label="Mobile dashboard navigation"
            className="relative z-10 h-full w-[min(20rem,85vw)] overflow-y-auto bg-white shadow-popover"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex justify-end p-2">
              <button
                aria-label="Close dashboard navigation"
                className="rounded-control p-2 text-secondary-text hover:bg-background hover:text-main-text"
                onClick={() => setMobileMenuOpen(false)}
                type="button"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <UserSidebar
              mobile
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </aside>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <UserHeader onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="min-h-[calc(100vh-7rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function UserDashboardLayout() {
  return (
    <UserDemoProvider>
      <UserDashboardFrame />
    </UserDemoProvider>
  )
}

export default UserDashboardLayout
