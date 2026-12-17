import { createElement } from 'react'
import {
  ArrowRight,
  CircleCheck,
  ClipboardList,
  Clock3,
  HandHeart,
  HeartHandshake,
  Plus,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import { useServices } from '../../context/ServiceContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import RequestTable from '../../components/user-dashboard/RequestTable.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import Reveal from '../../components/common/Reveal.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'

function UserDashboardPage() {
  const { profile, requests, stats, loading, error, refresh } = useUserDemo()
  const { services } = useServices()
  const recentRequests = [...requests]
    .sort((first, second) =>
      second.submissionDate.localeCompare(first.submissionDate),
    )
    .slice(0, 4)
  const displayName = profile.fullName?.trim()
  const statisticCards = [
    {
      icon: ClipboardList,
      title: 'Total Requests',
      value: stats.totalRequests,
    },
    {
      icon: Clock3,
      title: 'Pending Requests',
      tone: 'warning',
      value: stats.pendingRequests,
    },
    {
      icon: HandHeart,
      title: 'Accepted Requests',
      value: stats.acceptedRequests,
    },
    {
      icon: CircleCheck,
      title: 'Completed Requests',
      tone: 'success',
      value: stats.completedRequests,
    },
  ]

  if (loading || error) {
    return (
      <DashboardPageContent>
        <ApiState error={error} loading={loading} onRetry={refresh} />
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
              Your community support, in one place
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
              Welcome back{displayName ? `, ${displayName}` : ''}!
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-secondary-text">
              Your community is here to support you. Manage your assistance
              requests and stay updated on their progress.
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
              to="/user/requests/new"
            >
              <Plus aria-hidden="true" className="h-5 w-5" />
              Request Help
            </Button>
          </div>
        </section>
      </Reveal>

      <section
        aria-label="Request summary"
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
          title="Quick Actions"
          description="Choose what you would like to do next."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Request Help',
              description: 'Tell us about a practical task where support would help.',
              icon: Plus,
              to: '/user/requests/new',
              label: 'Create a request',
            },
            {
              title: 'Browse Services',
              description: 'Explore grocery, transportation and everyday support.',
              icon: HandHeart,
              to: '/user/services',
              label: 'Explore services',
            },
            {
              title: 'View My Requests',
              description: 'Review request details and see current progress.',
              icon: ClipboardList,
              to: '/user/requests',
              label: 'Open requests',
            },
          ].map(({ title, description, icon, to, label }) => (
            <Card className="flex flex-col" key={title} padding="md">
              <span className="flex size-10 items-center justify-center rounded-control bg-soft-green text-primary">
                {createElement(icon, {
                  'aria-hidden': true,
                  className: 'h-5 w-5',
                })}
              </span>
              <h3 className="mt-4 font-semibold text-main-text">{title}</h3>
              <p className="mt-1 flex-1 text-sm leading-6 text-secondary-text">
                {description}
              </p>
              <Link
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
                to={to}
              >
                {label}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading
          action={
            <Button as={Link} to="/user/requests" variant="outline">
              View All Requests
            </Button>
          }
          title="Recent Requests"
          description="Your latest requests and their current status."
        />
        <RequestTable
          compact
          emptyAction={
            <Button as={Link} to="/user/requests/new">
              Request Help
            </Button>
          }
          emptyDescription="Your requests will appear here. Share what assistance would make everyday life easier."
          emptyTitle="No requests yet"
          requests={recentRequests}
        />
      </section>

      <section className="space-y-4">
        <SectionHeading
          title="Popular Assistance"
          description="Start a request with one of these common categories."
        />
        {services.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services.slice(0, 3).map((service) => {
            const Icon = service.icon
            return (
              <Card className="flex items-start gap-4" key={service.id} padding="md">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-main-text">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-secondary-text">
                    {service.shortDescription}
                  </p>
                  <Link
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark"
                    to={`/user/requests/new?service=${encodeURIComponent(service.id)}`}
                  >
                    Request this help
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>
        ) : (
          <EmptyState
            title="No services available"
            description="Services will appear here when the backend has active listings."
            action={<Button as={Link} to="/user/services" variant="outline">Browse Services</Button>}
          />
        )}
      </section>
    </DashboardPageContent>
  )
}

export default UserDashboardPage
