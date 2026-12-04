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
import { formatDate } from '../../utils/dateFormatting.js'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import VolunteerRequestCard from '../../components/volunteer-dashboard/VolunteerRequestCard.jsx'
import Reveal from '../../components/common/Reveal.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function VolunteerDashboardPage() {
  const { profile, availableRequests, myTasks, activity } = useVolunteerDemo()
  const displayName = profile.fullName?.trim()
  const recommendedRequests = [...availableRequests]
    .sort((first, second) => second.postedDate.localeCompare(first.postedDate))
    .slice(0, 4)
  const statisticCards = [
    {
      icon: Compass,
      title: 'Available Requests',
      value: availableRequests.length,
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
            <p className="mt-3 text-xs leading-5 text-secondary-text">
              Demo data: this dashboard uses sample volunteer, request,
              activity and notification records. Changes stay in memory and
              are not sent to a service.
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

      <section className="space-y-4">
        <SectionHeading
          title="Recent Activity"
          description="Recent updates recorded in this demo session."
        />
        {activity.length > 0 ? (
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
        ) : (
          <EmptyState
            icon={CalendarCheck}
            title="No recent activity"
            description="Updates from accepted and completed tasks will appear here."
          />
        )}
      </section>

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
            description="There are no open requests in this demo session right now."
            icon={MapPin}
            title="No available requests"
          />
        )}
      </section>
    </DashboardPageContent>
  )
}

export default VolunteerDashboardPage
