import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Flag,
  UserRoundCog,
  Users,
} from 'lucide-react'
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
import { formatDateTime } from '../../utils/dateFormatting.js'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { monthlyRequestData, monthlyUserGrowthData } from '../../data/admin/adminDashboardData.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import StatsCard from '../../components/user-dashboard/StatsCard.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

const activityIcons = {
  'user-registered': Users,
  'volunteer-registered': UserRoundCog,
  'request-created': ClipboardList,
  'request-accepted': Clock3,
  'request-completed': CheckCircle2,
  'report-resolved': Flag,
}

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
  const { stats, activities, requestStatusDistribution } = useAdminDemo()
  const recentActivities = [...activities]
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
    .slice(0, 5)

  return (
    <DashboardPageContent>
      <section className="rounded-panel border border-border bg-white p-5 shadow-card sm:p-7">
        <p className="flex items-center gap-2 text-sm font-medium text-primary">
          <Activity aria-hidden="true" className="h-4 w-4" />
          CareBridge administration
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Welcome back, Admin!
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary-text">
          Monitor CareBridge activity and help keep our community connected.
        </p>
        <p className="mt-3 text-xs text-secondary-text">
          All figures and activity shown here are sample demo data.
        </p>
      </section>

      <section
        aria-label="Platform statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatsCard icon={Users} title="Total Users" value={stats.totalUsers} />
        <StatsCard
          icon={UserRoundCog}
          title="Total Volunteers"
          value={stats.totalVolunteers}
        />
        <StatsCard
          icon={ClipboardList}
          title="Total Requests"
          value={stats.totalRequests}
        />
        <StatsCard
          icon={CheckCircle2}
          title="Completed Requests"
          tone="success"
          value={stats.completedRequests}
        />
        <StatsCard
          icon={Clock3}
          title="Pending Requests"
          tone="warning"
          value={stats.pendingRequests}
        />
        <StatsCard
          icon={Activity}
          title="Active Tasks"
          value={stats.activeTasks}
        />
        <StatsCard
          icon={Flag}
          title="Open Reports"
          tone="warning"
          value={stats.openReports}
        />
      </section>

      <section className="space-y-4">
        <SectionHeading
          title="Platform Insights"
          description="Illustrative trends from the CareBridge demo dataset."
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
                <CartesianGrid stroke="#e5ebe7" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: '#718078', fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: '#718078', fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="requests"
                  fill="#176b50"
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
                <Tooltip />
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
                <CartesianGrid stroke="#e5ebe7" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: '#718078', fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: '#718078', fontSize: 12 }} />
                <Tooltip />
                <Line
                  activeDot={{ r: 6 }}
                  dataKey="users"
                  name="New users"
                  stroke="#176b50"
                  strokeWidth={3}
                  type="monotone"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading
          action={
            <Button as={Link} to="/admin/activity" variant="outline">
              View Activity Logs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          }
          title="Recent Activity"
          description="The latest sample activity across CareBridge."
        />
        <Card as="ol" className="divide-y divide-border" padding="sm">
          {recentActivities.map((item) => {
            const Icon = activityIcons[item.type] ?? Activity
            return (
              <li
                className="flex gap-3 py-4 first:pt-0 last:pb-0"
                key={item.id}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary">
                  <Icon aria-hidden="true" className="h-4 w-4" />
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
                  dateTime={item.createdAt}
                >
                  {formatDateTime(item.createdAt)}
                </time>
              </li>
            )
          })}
        </Card>
      </section>
    </DashboardPageContent>
  )
}

export default AdminDashboardPage
