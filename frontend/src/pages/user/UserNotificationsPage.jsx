import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import NotificationCenter from '../../components/common/NotificationCenter.jsx'
import { useUserDemo } from '../../context/UserDemoContext.jsx'

function UserNotificationsPage() {
  const notifications = useUserDemo()

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Notifications"
        description="Updates about your service requests."
      />
      <NotificationCenter
        {...notifications}
        requestPath={(id) => `/user/requests/${id}`}
      />
    </DashboardPageContent>
  )
}

export default UserNotificationsPage
