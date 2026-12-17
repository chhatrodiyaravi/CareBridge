import { Bell } from 'lucide-react'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function VolunteerNotificationsPage() {
  return (
    <DashboardPageContent>
      <SectionHeading
        title="Notifications"
        description="Updates about your service requests and volunteer account."
      />
      <Card className="flex items-start gap-3" padding="lg">
        <Bell aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary" />
        <div>
          <h2 className="font-semibold text-main-text">
            Notifications are not available yet
          </h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">
            The backend does not currently provide notification listing,
            unread counts, or mark-as-read APIs. No sample notifications are
            shown.
          </p>
        </div>
      </Card>
    </DashboardPageContent>
  )
}

export default VolunteerNotificationsPage
