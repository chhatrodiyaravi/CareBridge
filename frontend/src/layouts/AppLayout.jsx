import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

function AppLayout() {
  return (
    <>
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Toaster position="top-right" />
    </>
  )
}

export default AppLayout
