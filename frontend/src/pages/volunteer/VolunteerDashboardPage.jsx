import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Compass,
  HandHeart,
  MapPin,
  Sparkles,
  HeartHandshake,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import VolunteerRequestCard from '../../components/volunteer-dashboard/VolunteerRequestCard.jsx'
import Reveal from '../../components/common/Reveal.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'

function VolunteerDashboardPage() {
  const {
    profile,
    applicationStatus,
    applicationDetails,
    availableRequests,
    myTasks,
    stats,
    loading,
    error,
    refresh,
  } = useVolunteerDemo()
  const displayName = profile?.fullName?.trim()
  const recommendedRequests = [...availableRequests]
    .sort((first, second) => second.postedDate.localeCompare(first.postedDate))
    .slice(0, 4)
  const statisticCards = [
    {
      icon: Compass,
      title: 'Available Requests',
      value: stats.availableRequests,
    },
    {
      icon: CalendarCheck,
      title: 'Accepted Requests',
      value: myTasks.filter((task) => task.status === 'Accepted').length,
    },
    {
      icon: Clock3,
      title: 'In Progress',
      value: myTasks.filter((task) => task.status === 'In Progress').length,
    },
    {
      icon: CheckCircle2,
      title: 'Completed Assistance',
      tone: 'success',
      value: myTasks.filter((task) => task.status === 'Completed').length,
    },
  ]

  if (loading || error) {
    return (
      <DashboardPageContent>
        <ApiState error={error} loading={loading} onRetry={refresh} />
      </DashboardPageContent>
    )
  }

  if (applicationStatus !== 'approved') {
    const statusMessage =
      applicationStatus === 'not_submitted'
        ? 'Submit your volunteer application to be reviewed by CareBridge.'
        : applicationStatus === 'pending'
          ? 'Your application is awaiting administrator review.'
          : `Your application was not approved. ${applicationDetails?.rejectionReason || ''}`
    return (
      <DashboardPageContent>
        <Card className="max-w-2xl" padding="lg">
          <h2 className="text-xl font-semibold text-main-text">
            Volunteer application status
          </h2>
          <p className="mt-3 text-sm leading-6 text-secondary-text">
            {statusMessage}
          </p>
          {applicationStatus === 'not_submitted' && (
            <Button as={Link} className="mt-5" to="/volunteer/profile">
              Complete your application
            </Button>
          )}
        </Card>
      </DashboardPageContent>
    )
  }

  return (
    <DashboardPageContent>
      <Reveal>
        <section className="flex flex-col justify-between gap-5 rounded-panel border border-border bg-white p-5 shadow-card sm:flex-row sm:items-center sm:p-7">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-medium text-primary">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              Small acts, stronger communities
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
              Welcome back{displayName ? `, ${displayName}` : ''}!
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary-text">
              Your time and kindness can make a real difference. Explore
              assistance requests and support people in your community.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <span
              aria-hidden="true"
              className="hidden size-16 items-center justify-center rounded-full bg-soft-green text-primary sm:flex"
            >
              <HeartHandshake className="size-8" />
            </span>
            <Button
              as={Link}
              className="w-full sm:w-auto"
              size="lg"
              to="/volunteer/requests"
            >
              <HandHeart aria-hidden="true" className="h-5 w-5" />
              Explore Requests
            </Button>
          </div>
        </section>
      </Reveal>

      <section
        aria-label="Volunteer activity summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {statisticCards.map((card, index) => (
          <Reveal delay={index * 0.06} key={card.title}>
            <StatsCard {...card} interactive />
          </Reveal>
        ))}
      </section>

      <Card className="text-sm leading-6 text-secondary-text" padding="md">
        Volunteer activity history is not available because the backend does
        not currently provide an activity-log API.
      </Card>

      <section className="space-y-4">
        <SectionHeading
          action={
            <Button as={Link} to="/volunteer/requests" variant="outline">
              Explore All Requests
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          }
          title="Recommended Requests"
          description="Open assistance requests you can review and consider."
        />
        {recommendedRequests.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {recommendedRequests.map((request) => (
              <VolunteerRequestCard
                compact
                key={request.id}
                request={request}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            action={
              <Button as={Link} to="/volunteer/requests" variant="outline">
                View Available Requests
              </Button>
            }
            description="There are no open service requests available right now."
            icon={MapPin}
            title="No available requests"
          />
        )}
      </section>
    </DashboardPageContent>
  )
}

export default VolunteerDashboardPage
