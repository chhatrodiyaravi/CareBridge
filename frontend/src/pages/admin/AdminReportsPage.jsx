import { FileWarning } from 'lucide-react'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function AdminReportsPage() {
  return (
    <DashboardPageContent>
      <SectionHeading
        title="Reports & Issues"
        description="Review reports submitted by CareBridge users."
      />
      <Card className="flex items-start gap-3" padding="lg">
        <FileWarning
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 text-primary"
        />
        <div>
          <h2 className="font-semibold text-main-text">
            Report management is not available yet
          </h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">
            The backend does not currently provide report creation, listing, or
            review APIs. No sample reports or internal notes are shown.
          </p>
        </div>
      </Card>
    </DashboardPageContent>
  )
}

export default AdminReportsPage
