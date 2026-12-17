import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Outlet, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import Button from '../ui/Button.jsx'
import Modal from '../ui/Modal.jsx'
import VolunteerHeader from './VolunteerHeader.jsx'
import VolunteerSidebar from './VolunteerSidebar.jsx'

function VolunteerDashboardFrame() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const navigate = useNavigate()
  const { signOut } = useDemoSession()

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

  async function confirmLogout() {
    setIsLoggingOut(true)
    try {
      await signOut()
      setLogoutDialogOpen(false)
      toast.success('You have been logged out.')
      navigate('/login?role=volunteer', { replace: true })
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-background md:flex">
      <div className="hidden lg:block lg:w-64 lg:shrink-0">
        <VolunteerSidebar onLogout={() => setLogoutDialogOpen(true)} />
      </div>
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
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
            <VolunteerSidebar
              mobile
              onLogout={() => setLogoutDialogOpen(true)}
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </aside>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <VolunteerHeader
          onLogout={() => setLogoutDialogOpen(true)}
          onMenuClick={() => setMobileMenuOpen(true)}
        />
        <main className="min-h-[calc(100vh-7rem)]">
          <Outlet />
        </main>
      </div>
      <Modal
        description="This will end your CareBridge session on this device."
        onClose={() => setLogoutDialogOpen(false)}
        open={logoutDialogOpen}
        title="Log out?"
      >
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            disabled={isLoggingOut}
            onClick={() => setLogoutDialogOpen(false)}
            variant="outline"
          >
            Stay here
          </Button>
          <Button disabled={isLoggingOut} loading={isLoggingOut} onClick={confirmLogout} variant="danger">
            Logout
          </Button>
        </div>
      </Modal>
    </div>
  )
}

function VolunteerDashboardLayout() {
  return <VolunteerDashboardFrame />
}

export default VolunteerDashboardLayout
