import { useMemo, useState } from 'react'
import {
  Activity,
  CheckCircle2,
  ClipboardList,
  FileWarning,
  Search,
  Clock3,
  UserRoundCog,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { formatDateTime } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import Select from '../../components/ui/Select.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

const pageSize = 5

const icons = {
  'user-registered': Users,
  'volunteer-registered': UserRoundCog,
  'request-created': ClipboardList,
  'request-accepted': ClipboardList,
  'request-completed': CheckCircle2,
  'task-started': Clock3,
  'report-resolved': FileWarning,
  'user-suspended': Users,
  'user-activated': Users,
  'volunteer-suspended': UserRoundCog,
  'volunteer-activated': UserRoundCog,
  'request-note-added': ClipboardList,
  'report-note-added': FileWarning,
  'admin-profile-updated': Activity,
}

function getRelatedHref(id = '') {
  if (id.startsWith('USR-')) return `/admin/users/${id}`
  if (id.startsWith('VOL-')) return `/admin/volunteers/${id}`
  if (id.startsWith('CB-')) return `/admin/requests/${id}`
  if (id.startsWith('RPT-')) return '/admin/reports'
  return null
}

function AdminActivityPage() {
  const { activities } = useAdminDemo()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const types = useMemo(
    () => [...new Set(activities.map((item) => item.type))].sort(),
    [activities],
  )

  const filteredActivities = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...activities]
      .filter((item) => {
        const searchable =
          `${item.title} ${item.description} ${item.relatedId ?? ''}`.toLowerCase()
        return (!query || searchable.includes(query)) && (!type || item.type === type)
      })
      .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
  }, [activities, search, type])
  const paginatedActivities = filteredActivities.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  function clearFilters() {
    setSearch('')
    setType('')
    setCurrentPage(1)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Activity Logs"
        description="A chronological timeline of sample CareBridge activity and admin demo actions."
      />
      <Card as="section" aria-label="Activity search and filters" padding="md">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <label className="relative">
            <span className="sr-only">Search activity</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
            />
            <input
              aria-label="Search activity"
              className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search title, details or related ID"
              type="search"
              value={search}
            />
          </label>
          <Select
            aria-label="Filter activity by type"
            label="Activity Type"
            onChange={(event) => {
              setType(event.target.value)
              setCurrentPage(1)
            }}
            value={type}
          >
            <option value="">All activity types</option>
            {types.map((item) => (
              <option key={item} value={item}>
                {item.replaceAll('-', ' ')}
              </option>
            ))}
          </Select>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-secondary-text">
            {filteredActivities.length} activity item
            {filteredActivities.length === 1 ? '' : 's'}
          </p>
          <Button onClick={clearFilters} variant="outline">
            Clear Filters
          </Button>
        </div>
      </Card>
      {filteredActivities.length ? (
        <>
          <Card as="ol" className="divide-y divide-border" padding="sm">
            {paginatedActivities.map((item) => {
              const Icon = icons[item.type] ?? Activity
              const href = getRelatedHref(item.relatedId)
              return (
                <li
                  className="flex gap-3 py-4 first:pt-0 last:pb-0"
                  key={item.id}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-main-text">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-secondary-text">
                      {item.description}
                    </p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary-text">
                      <time dateTime={item.createdAt}>
                        {formatDateTime(item.createdAt)}
                      </time>
                      {item.relatedId &&
                        (href ? (
                          <Link
                            className="font-medium text-primary hover:text-primary-dark"
                            to={href}
                          >
                            Related: {item.relatedId}
                          </Link>
                        ) : (
                          <span>Related: {item.relatedId}</span>
                        ))}
                    </p>
                  </div>
                </li>
              )
            })}
          </Card>
          <Pagination
            currentPage={currentPage}
            itemLabel="activity items"
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={filteredActivities.length}
          />
        </>
      ) : (
        <EmptyState
          action={
            <Button onClick={clearFilters} variant="outline">
              Clear Filters
            </Button>
          }
          description="Try a different search term or activity type."
          title="No activity found"
        />
      )}
    </DashboardPageContent>
  )
}

export default AdminActivityPage
