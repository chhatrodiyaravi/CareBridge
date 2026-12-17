import NotificationCenter from '../../components/common/NotificationCenter.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'

function AdminNotificationsPage() {
  const notifications = useAdminDemo()

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Notifications"
        description="Updates about CareBridge requests and volunteer applications."
      />
      <NotificationCenter {...notifications} />
    </DashboardPageContent>
  )
}

export default AdminNotificationsPage
