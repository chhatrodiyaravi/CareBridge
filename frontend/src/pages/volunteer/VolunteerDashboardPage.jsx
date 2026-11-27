import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  HandHeart,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/dateFormatting.js'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import VolunteerRequestCard from '../../components/volunteer-dashboard/VolunteerRequestCard.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function VolunteerDashboardPage() {
  const { profile, availableRequests, activity, stats } = useVolunteerDemo()
  const firstName = profile.fullName.split(/\s+/)[0] || 'there'
  const recommendedRequests = [...availableRequests]
    .sort((first, second) => second.postedDate.localeCompare(first.postedDate))
    .slice(0, 4)

  return (
    <DashboardPageContent>
      <section className="flex flex-col justify-between gap-5 rounded-panel border border-border bg-white p-5 shadow-card sm:flex-row sm:items-center sm:p-7">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-primary">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            Small acts, stronger communities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
            Welcome back, {firstName}!
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary-text">
            Your kindness makes a difference in someone&apos;s life. Here&apos;s
            your volunteer activity.
          </p>
          <p className="mt-3 text-xs text-secondary-text">
            This is a frontend demo. Updates stay in memory for this session
            only.
          </p>
        </div>
        <Button
          as={Link}
          className="w-full shrink-0 sm:w-auto"
          size="lg"
          to="/volunteer/requests"
        >
          <HandHeart aria-hidden="true" className="h-5 w-5" />
          Browse Requests
        </Button>
      </section>

      <section
        aria-label="Volunteer activity summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatsCard
          icon={HandHeart}
          title="Available Requests"
          value={stats.availableRequests}
        />
        <StatsCard
          icon={CalendarCheck}
          title="Active Tasks"
          tone="warning"
          value={stats.activeTasks}
        />
        <StatsCard
          icon={CheckCircle2}
          title="Completed Tasks"
          tone="success"
          value={stats.completedTasks}
        />
        <StatsCard
          icon={Clock3}
          title="Total Hours"
          value={stats.totalHours}
        />
      </section>

      <section className="space-y-4">
        <SectionHeading
          title="Recent Activity"
          description="A few highlights from your volunteer journey."
        />
        <Card as="ol" className="divide-y divide-border" padding="sm">
          {activity.slice(0, 5).map((item) => (
            <li
              className="flex gap-3 py-4 first:pt-0 last:pb-0"
              key={item.id}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary">
                {item.type === 'completed' ? (
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                ) : item.type === 'progress' ? (
                  <Clock3 aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <HandHeart aria-hidden="true" className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-main-text">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-secondary-text">
                  {item.description}
                </p>
              </div>
              <time
                className="shrink-0 text-xs text-secondary-text"
                dateTime={item.date}
              >
                {formatDate(item.date)}
              </time>
            </li>
          ))}
        </Card>
      </section>

      <section className="space-y-4">
        <SectionHeading
          action={
            <Button as={Link} to="/volunteer/requests" variant="outline">
              Browse All Requests
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          }
          title="Recommended Requests"
          description="A few pending requests you can review and consider."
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
          <Card className="flex items-center gap-3" padding="md">
            <MapPin aria-hidden="true" className="h-5 w-5 text-primary" />
            <p className="text-sm text-secondary-text">
              There are no available requests right now. Check back soon.
            </p>
          </Card>
        )}
      </section>
    </DashboardPageContent>
  )
}

export default VolunteerDashboardPage
