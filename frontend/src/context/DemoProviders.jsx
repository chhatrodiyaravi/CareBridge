import { AdminDemoProvider } from './AdminDemoContext.jsx'
import { SharedRequestProvider } from './SharedRequestContext.jsx'
import { UserDemoProvider } from './UserDemoContext.jsx'
import { VolunteerDemoProvider } from './VolunteerDemoContext.jsx'

function DemoProviders({ children }) {
  return (
    <SharedRequestProvider>
      <UserDemoProvider>
        <VolunteerDemoProvider>
          <AdminDemoProvider>{children}</AdminDemoProvider>
        </VolunteerDemoProvider>
      </UserDemoProvider>
    </SharedRequestProvider>
  )
}

export default DemoProviders
