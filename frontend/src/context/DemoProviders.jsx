import { AdminDemoProvider } from './AdminDemoContext.jsx'
import { UserDemoProvider } from './UserDemoContext.jsx'
import { VolunteerDemoProvider } from './VolunteerDemoContext.jsx'
import { ServiceProvider } from './ServiceContext.jsx'

function DemoProviders({ children }) {
  return (
    <ServiceProvider>
      <UserDemoProvider>
        <VolunteerDemoProvider>
          <AdminDemoProvider>{children}</AdminDemoProvider>
        </VolunteerDemoProvider>
      </UserDemoProvider>
    </ServiceProvider>
  )
}

export default DemoProviders
