import { CircleUserRound } from 'lucide-react'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import ProfileForm from '../../components/user-dashboard/ProfileForm.jsx'
import Card from '../../components/ui/Card.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import ProfileImageEditor from '../../components/common/ProfileImageEditor.jsx'
import {
  deleteProfileImage,
  uploadProfileImage,
} from '../../services/uploadService.js'

function UserProfilePage() {
  const { profile, loading, error, refresh } = useUserDemo()

  if (loading || error) {
    return (
      <DashboardPageContent className="max-w-5xl">
        <ApiState error={error} loading={loading} onRetry={refresh} />
      </DashboardPageContent>
    )
  }

  return (
    <DashboardPageContent className="max-w-5xl">
      <Card className="flex flex-col items-center gap-4 sm:flex-row" padding="md">
        <ProfileImageEditor
          imageUrl={profile.profileImage?.url || ''}
          name={profile.fullName}
          onDelete={async () => {
            await deleteProfileImage()
            await refresh()
          }}
          onUpload={async (file) => {
            await uploadProfileImage(file)
            await refresh()
          }}
        />
        <div className="min-w-0 text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <CircleUserRound
              aria-hidden="true"
              className="h-4 w-4 text-primary"
            />
            <p className="text-sm font-medium text-primary">
              Assistance requester
            </p>
          </div>
          <h2 className="mt-1 text-xl font-semibold text-main-text">
            {profile.fullName}
          </h2>
          <p className="mt-1 break-all text-sm text-secondary-text">
            {profile.email}
          </p>
        </div>
      </Card>
      <ProfileForm />
    </DashboardPageContent>
  )
}

export default UserProfilePage
