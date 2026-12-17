import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import AdminDataTable from '../../components/admin-dashboard/AdminDataTable.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import Select from '../../components/ui/Select.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'

const requestStatuses = [
  'Pending',
  'Accepted',
  'In Progress',
  'Completed',
  'Cancelled',
  'Rejected',
]
const pageSize = 5

function AdminRequestsPage() {
  const { requests, users, volunteers, loading, error, refresh } = useAdminDemo()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [city, setCity] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  const categories = useMemo(
    () => [...new Set(requests.map((request) => request.category))].sort(),
    [requests],
  )
  const cities = useMemo(
    () => [...new Set(requests.map((request) => request.city))].sort(),
    [requests],
  )

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...requests]
      .filter((request) => {
        const matchesSearch =
          !query ||
          request.id.toLowerCase().includes(query) ||
          request.title.toLowerCase().includes(query)
        return (
          matchesSearch &&
          (!category || request.category === category) &&
          (!status || request.status === status) &&
          (!city || request.city === city)
        )
      })
      .sort((first, second) =>
        sortOrder === 'newest'
          ? second.submissionDate.localeCompare(first.submissionDate)
          : first.submissionDate.localeCompare(second.submissionDate),
      )
  }, [category, city, requests, search, sortOrder, status])
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  const columns = [
    { key: 'id', label: 'Request ID' },
    {
      key: 'title',
      label: 'Request Title',
      render: (request) => (
        <span className="font-medium text-main-text">{request.title}</span>
      ),
    },
    {
      key: 'requester',
      label: 'Requester',
      render: (request) =>
        users.find((user) => user.id === request.requesterId)?.fullName ??
        request.requesterName ??
        'Requester information unavailable',
    },
    {
      key: 'volunteer',
      label: 'Assigned Volunteer',
      render: (request) =>
        volunteers.find((volunteer) => volunteer.userId === request.volunteerId)
          ?.fullName ??
        request.volunteer?.name ??
        'Unassigned',
    },
    { key: 'category', label: 'Category' },
    { key: 'city', label: 'City' },
    {
      key: 'created',
      label: 'Created',
      render: (request) => formatDate(request.submissionDate),
    },
    {
      key: 'preferred',
      label: 'Preferred Date',
      render: (request) => formatDate(request.preferredDate),
    },
    {
      key: 'status',
      label: 'Status',
      render: (request) => <AdminStatusBadge status={request.status} />,
    },
    {
      key: 'action',
      label: 'Action',
      render: (request) => (
        <Button
          as={Link}
          size="sm"
          to={`/admin/requests/${request.id}`}
          variant="outline"
        >
          View Details
        </Button>
      ),
    },
  ]

  function clearFilters() {
    setSearch('')
    setCategory('')
    setStatus('')
    setCity('')
    setSortOrder('newest')
    setCurrentPage(1)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Assistance Requests"
        description="Review requests, assignments, dates, and current status from CareBridge."
      />
      <ApiState error={error} loading={loading} onRetry={refresh} />
      {!loading && !error && (
      <>
      <Card as="section" aria-label="Request search and filters" padding="md">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <label className="relative sm:col-span-2 xl:col-span-2">
            <span className="sr-only">Search by request ID or title</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
            />
            <input
              aria-label="Search by request ID or title"
              className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Request ID or title"
              type="search"
              value={search}
            />
          </label>
          <Select
            aria-label="Filter requests by category"
            label="Category"
            onChange={(event) => {
              setCategory(event.target.value)
              setCurrentPage(1)
            }}
            value={category}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Filter requests by status"
            label="Status"
            onChange={(event) => {
              setStatus(event.target.value)
              setCurrentPage(1)
            }}
            value={status}
          >
            <option value="">All statuses</option>
            {requestStatuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Filter requests by city"
            label="City"
            onChange={(event) => {
              setCity(event.target.value)
              setCurrentPage(1)
            }}
            value={city}
          >
            <option value="">All cities</option>
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p aria-live="polite" className="text-sm text-secondary-text">
              {filteredRequests.length} request
              {filteredRequests.length === 1 ? '' : 's'} found
            </p>
            <Select
              aria-label="Sort requests by created date"
              className="min-h-9 w-auto"
              label=""
              onChange={(event) => {
                setSortOrder(event.target.value)
                setCurrentPage(1)
              }}
              value={sortOrder}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </Select>
          </div>
          <Button onClick={clearFilters} variant="outline">
            Clear Filters
          </Button>
        </div>
      </Card>
      {filteredRequests.length ? (
        <>
          <AdminDataTable
            columns={columns}
            label="Assistance requests"
            rows={paginatedRequests}
          />
          <Pagination
            currentPage={currentPage}
            itemLabel="requests"
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={filteredRequests.length}
          />
        </>
      ) : (
        <EmptyState
          action={
            <Button onClick={clearFilters} variant="outline">
              Clear Filters
            </Button>
          }
          description="Try a different search term or filter combination."
          title="No requests found"
        />
      )}
      </>
      )}
    </DashboardPageContent>
  )
}

export default AdminRequestsPage
