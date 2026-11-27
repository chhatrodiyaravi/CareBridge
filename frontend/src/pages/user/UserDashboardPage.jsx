import { createElement } from 'react'
import {
  ArrowRight,
  ClipboardList,
  Clock3,
  HandHeart,
  Plus,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { userServiceCategories } from '../../data/user/serviceCategories.js'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import RequestTable from '../../components/user-dashboard/RequestTable.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function UserDashboardPage() {
  const { profile, requests, stats } = useUserDemo()
  const recentRequests = [...requests]
    .sort((first, second) =>
      second.submissionDate.localeCompare(first.submissionDate),
    )
    .slice(0, 4)
  const firstName = profile.fullName.split(/\s+/)[0] || 'there'

  return (
    <DashboardPageContent>
      <section className="flex flex-col justify-between gap-5 rounded-panel border border-border bg-white p-5 shadow-card sm:flex-row sm:items-center sm:p-7">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-primary">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            Your community support, in one place
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
            Welcome back, {firstName}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-secondary-text">
            Keep track of your assistance requests and find the support that
            makes everyday life a little easier.
          </p>
          <p className="mt-3 text-xs text-secondary-text">
            Demo dashboard: information and actions remain in memory and are
            not sent to a service.
          </p>
        </div>
        <Button
          as={Link}
          className="w-full shrink-0 sm:w-auto"
          size="lg"
          to="/user/requests/new"
        >
          <Plus aria-hidden="true" className="h-5 w-5" />
          Create a Request
        </Button>
      </section>

      <section aria-label="Request summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          icon={ClipboardList}
          title="Total Requests"
          value={stats.totalRequests}
        />
        <StatsCard
          icon={Clock3}
          title="Pending Requests"
          tone="warning"
          value={stats.pendingRequests}
        />
        <StatsCard
          icon={HandHeart}
          title="Accepted Requests"
          value={stats.acceptedRequests}
        />
        <StatsCard
          icon={HandHeart}
          title="Completed Requests"
          tone="success"
          value={stats.completedRequests}
        />
      </section>

      <section className="space-y-4">
        <SectionHeading
          title="Quick Actions"
          description="Choose what you would like to do next."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Request Assistance',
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
        <RequestTable compact requests={recentRequests} />
      </section>

      <section className="space-y-4">
        <SectionHeading
          title="Popular Assistance"
          description="Start a request with one of these common categories."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {userServiceCategories.slice(0, 3).map((category) => {
            const Icon = category.icon
            return (
              <Card className="flex items-start gap-4" key={category.id} padding="md">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-main-text">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-secondary-text">
                    {category.description}
                  </p>
                  <Link
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark"
                    to={`/user/requests/new?category=${encodeURIComponent(category.requestCategory)}`}
                  >
                    Request this help
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>
      </section>
    </DashboardPageContent>
  )
}

export default UserDashboardPage
