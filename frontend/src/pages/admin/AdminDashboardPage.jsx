import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  HandHeart,
  UserRoundCog,
  Users,
} from 'lucide-react'
import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router-dom'
import {
  formatDate,
  getTodayDateInputValue,
} from '../../utils/dateFormatting.js'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import Reveal from '../../components/common/Reveal.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'

function groupByMonth(records, dateKey, valueKey) {
  const countsByMonth = new Map()

  records.forEach((record) => {
    const dateValue = record[dateKey]
    if (typeof dateValue !== 'string' || !dateValue) {
      return
    }

    const date = new Date(`${dateValue.slice(0, 10)}T00:00:00`)
    if (Number.isNaN(date.getTime())) {
      return
    }

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1,
    ).padStart(2, '0')}`
    const current = countsByMonth.get(monthKey) ?? {
      month: new Intl.DateTimeFormat('en-IN', {
        month: 'short',
        year: '2-digit',
      }).format(date),
      [valueKey]: 0,
    }

    current[valueKey] += 1
    countsByMonth.set(monthKey, current)
  })

  return [...countsByMonth.entries()]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([, values]) => values)
}

const chartTooltipProps = {
  contentStyle: {
    backgroundColor: 'var(--cb-surface)',
    borderColor: 'var(--cb-border)',
    borderRadius: 12,
    color: 'var(--cb-main-text)',
  },
  labelStyle: { color: 'var(--cb-main-text)' },
}
const chartTick = { fill: 'var(--cb-secondary-text)', fontSize: 12 }

function ChartPanel({ title, children, hasData, emptyDescription }) {
  return (
    <Card as="section" className="min-w-0" padding="md">
      <h2 className="mb-4 text-base font-semibold text-main-text">{title}</h2>
      {hasData ? (
        <div className="h-64 w-full">{children}</div>
      ) : (
        <EmptyState
          className="min-h-64"
          description={emptyDescription}
          title="No chart data"
        />
      )}
    </Card>
  )
}

function AdminDashboardPage() {
  const {
    profile,
    stats,
    requests,
    users,
    requestStatusDistribution,
    loading,
    error,
    refresh,
  } = useAdminDemo()
  const monthlyRequestData = useMemo(
    () => groupByMonth(requests, 'submissionDate', 'requests'),
    [requests],
  )
  const monthlyUserGrowthData = useMemo(
    () => groupByMonth(users, 'registrationDate', 'users'),
    [users],
  )
  const statisticCards = [
    { icon: Users, title: 'Total Users', value: stats.totalUsers },
    {
      icon: UserRoundCog,
      title: 'Total Volunteers',
      value: stats.totalVolunteers,
    },
    {
      icon: ClipboardList,
      title: 'Total Assistance Requests',
      value: stats.totalRequests,
    },
    {
      icon: Clock3,
      title: 'Pending Requests',
      tone: 'warning',
      value: stats.pendingRequests,
    },
    {
      icon: Activity,
      title: 'Accepted / In Progress',
      value: stats.activeTasks,
    },
    {
      icon: CheckCircle2,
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
        <section className="flex flex-col justify-between gap-6 rounded-panel border border-border bg-white p-5 shadow-card sm:p-7 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-medium text-primary">
              <Activity aria-hidden="true" className="h-4 w-4" />
              CareBridge administration
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
              Welcome to the CareBridge Admin Panel
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary-text">
              Manage community assistance requests, users, and volunteers from
              one central dashboard.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-card bg-background px-4 py-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <HandHeart aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs text-secondary-text">Signed in as</p>
                <p className="max-w-48 truncate text-sm font-semibold text-main-text">
                  {profile.fullName}
                </p>
              </div>
            </div>
            <div className="w-full text-xs text-secondary-text sm:w-auto sm:text-right">
              Today · {formatDate(getTodayDateInputValue())}
            </div>
            <Button as={Link} to="/admin/requests">
              Review Requests
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </Reveal>

      <section
        aria-label="Platform statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3"
      >
        {statisticCards.map((card, index) => (
          <Reveal delay={index * 0.05} key={card.title}>
            <StatsCard {...card} interactive />
          </Reveal>
        ))}
      </section>

      <section className="space-y-4">
        <SectionHeading
          title="Platform Insights"
          description="Charts are derived from current backend request and account records."
        />
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartPanel
            emptyDescription="Monthly assistance request data is not available."
            hasData={monthlyRequestData.length > 0}
            title="Assistance Requests Overview"
          >
            <ResponsiveContainer height="100%" width="100%">
              <BarChart
                accessibilityLayer
                data={monthlyRequestData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--cb-border)"
                  strokeDasharray="3 3"
                />
                <XAxis dataKey="month" tick={chartTick} />
                <YAxis allowDecimals={false} tick={chartTick} />
                <Tooltip {...chartTooltipProps} />
                <Bar
                  dataKey="requests"
                  fill="var(--cb-primary)"
                  name="Requests"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartPanel>
          <ChartPanel
            emptyDescription="Request status data is not available."
            hasData={requestStatusDistribution.length > 0}
            title="Request Status Distribution"
          >
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie
                  cx="50%"
                  cy="46%"
                  data={requestStatusDistribution}
                  dataKey="value"
                  innerRadius={45}
                  nameKey="name"
                  outerRadius={78}
                  paddingAngle={2}
                >
                  {requestStatusDistribution.map((entry) => (
                    <Cell fill={entry.color} key={entry.name} />
                  ))}
                </Pie>
                <Tooltip {...chartTooltipProps} />
                <Legend
                  formatter={(value) => (
                    <span className="text-xs text-secondary-text">{value}</span>
                  )}
                  iconType="circle"
                  layout="horizontal"
                  verticalAlign="bottom"
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartPanel>
          <ChartPanel
            emptyDescription="Monthly user registration data is not available."
            hasData={monthlyUserGrowthData.length > 0}
            title="User Growth"
          >
            <ResponsiveContainer height="100%" width="100%">
              <LineChart
                accessibilityLayer
                data={monthlyUserGrowthData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--cb-border)"
                  strokeDasharray="3 3"
                />
                <XAxis dataKey="month" tick={chartTick} />
                <YAxis allowDecimals={false} tick={chartTick} />
                <Tooltip {...chartTooltipProps} />
                <Line
                  activeDot={{ r: 6 }}
                  dataKey="users"
                  name="New users"
                  stroke="var(--cb-primary)"
                  strokeWidth={3}
                  type="monotone"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </section>

      <Card className="text-sm leading-6 text-secondary-text" padding="md">
        Activity history is not available because the backend does not provide
        an activity-log API.
      </Card>
    </DashboardPageContent>
  )
}

export default AdminDashboardPage
