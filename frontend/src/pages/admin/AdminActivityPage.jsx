import { Activity } from 'lucide-react'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function AdminActivityPage() {
  return (
    <DashboardPageContent>
      <SectionHeading
        title="Activity Logs"
        description="Review a chronological history of platform activity."
      />
      <Card className="flex items-start gap-3" padding="lg">
        <Activity aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary" />
        <div>
          <h2 className="font-semibold text-main-text">
            Activity logs are not available yet
          </h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">
            The backend does not currently provide an activity-log API. No
            sample actions are presented as platform history.
          </p>
        </div>
      </Card>
    </DashboardPageContent>
  )
}

export default AdminActivityPage
