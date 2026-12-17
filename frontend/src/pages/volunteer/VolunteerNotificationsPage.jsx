import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import NotificationCenter from '../../components/common/NotificationCenter.jsx'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'

function VolunteerNotificationsPage() {
  const notifications = useVolunteerDemo()

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Notifications"
        description="Updates about your service requests and volunteer account."
      />
      <NotificationCenter
        {...notifications}
      />
    </DashboardPageContent>
  )
}

export default VolunteerNotificationsPage
