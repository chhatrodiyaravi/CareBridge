import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function AdminProfilePage() {
  const { profile, loading, error, refresh } = useAdminDemo()

  if (loading || error) {
    return (
      <DashboardPageContent>
        <ApiState error={error} loading={loading} onRetry={refresh} />
      </DashboardPageContent>
    )
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="My Profile"
        description="Administrator account details returned by CareBridge."
      />
      <Card>
        <div className="flex items-center gap-4 border-b border-border pb-6">
          <Avatar name={profile.fullName} size="xl" />
          <div>
            <h2 className="text-lg font-semibold text-main-text">
              {profile.fullName}
            </h2>
            <p className="text-sm text-secondary-text">{profile.role}</p>
          </div>
        </div>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-secondary-text">Email</dt>
            <dd className="mt-1 break-all text-sm font-medium text-main-text">
              {profile.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-secondary-text">Phone</dt>
            <dd className="mt-1 text-sm font-medium text-main-text">
              {profile.phone || 'Not provided'}
            </dd>
          </div>
        </dl>
        <p className="mt-6 border-t border-border pt-4 text-sm leading-6 text-secondary-text">
          Administrator profile updates are not supported by the backend yet.
        </p>
      </Card>
    </DashboardPageContent>
  )
}

export default AdminProfilePage
