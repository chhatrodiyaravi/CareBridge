import { CircleUserRound } from 'lucide-react'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import ProfileForm from '../../components/user-dashboard/ProfileForm.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import Card from '../../components/ui/Card.jsx'

function UserProfilePage() {
  const { profile } = useUserDemo()

  return (
    <DashboardPageContent className="max-w-5xl">
      <Card className="flex flex-col items-center gap-4 sm:flex-row" padding="md">
        <Avatar name={profile.fullName} size="xl" />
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
      <p className="text-xs leading-5 text-secondary-text">
        Profile edits exist only in the current React session. No profile data is
        sent to a backend or saved in browser storage.
      </p>
    </DashboardPageContent>
  )
}

export default UserProfilePage
