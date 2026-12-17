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

const pageSize = 5

function AdminVolunteersPage() {
  const { volunteers, loading, error, refresh } = useAdminDemo()
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  const cities = useMemo(
    () => [...new Set(volunteers.map((volunteer) => volunteer.city))].sort(),
    [volunteers],
  )
  const categories = useMemo(
    () =>
      [...new Set(volunteers.flatMap((volunteer) => volunteer.categories))].sort(),
    [volunteers],
  )

  const filteredVolunteers = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...volunteers]
      .filter((volunteer) => {
        const matchesSearch =
          !query ||
          volunteer.fullName.toLowerCase().includes(query) ||
          volunteer.email.toLowerCase().includes(query) ||
          volunteer.id.toLowerCase().includes(query)
        return (
          matchesSearch &&
          (!city || volunteer.city === city) &&
          (!status || volunteer.status === status) &&
          (!category || volunteer.categories.includes(category))
        )
      })
      .sort((first, second) =>
        sortOrder === 'newest'
          ? second.registrationDate.localeCompare(first.registrationDate)
          : first.registrationDate.localeCompare(second.registrationDate),
      )
  }, [category, city, search, sortOrder, status, volunteers])
  const paginatedVolunteers = filteredVolunteers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  const columns = [
    { key: 'id', label: 'Volunteer ID' },
    {
      key: 'name',
      label: 'Full Name',
      render: (volunteer) => (
        <span className="font-medium text-main-text">{volunteer.fullName}</span>
      ),
    },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'city', label: 'City' },
    {
      key: 'categories',
      label: 'Assistance Categories',
      render: (volunteer) => (
        <span className="line-clamp-2 max-w-64 text-xs text-secondary-text">
          {volunteer.categories.join(', ')}
        </span>
      ),
    },
    { key: 'availability', label: 'Availability' },
    {
      key: 'registrationDate',
      label: 'Registered',
      render: (volunteer) => formatDate(volunteer.registrationDate),
    },
    {
      key: 'status',
      label: 'Status',
      render: (volunteer) => <AdminStatusBadge status={volunteer.status} />,
    },
    {
      key: 'actions',
      label: 'Action',
      render: (volunteer) => (
        <Button
          as={Link}
          size="sm"
          to={`/admin/volunteers/${volunteer.id}`}
          variant="outline"
        >
          View Details
        </Button>
      ),
    },
  ]

  function clearFilters() {
    setSearch('')
    setCity('')
    setStatus('')
    setCategory('')
    setSortOrder('newest')
    setCurrentPage(1)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Manage Volunteers"
        description="Review volunteer applications, coverage, and account status."
      />
      <ApiState error={error} loading={loading} onRetry={refresh} />
      {!loading && !error && (
      <>
      <Card as="section" aria-label="Volunteer search and filters" padding="md">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <label className="relative sm:col-span-2 xl:col-span-2">
            <span className="sr-only">
              Search volunteers by name, email or ID
            </span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
            />
            <input
              aria-label="Search volunteers by name, email or ID"
              className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Name, email or volunteer ID"
              type="search"
              value={search}
            />
          </label>
          <Select
            aria-label="Filter volunteers by city"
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
          <Select
            aria-label="Filter volunteers by status"
            label="Volunteer Status"
            onChange={(event) => {
              setStatus(event.target.value)
              setCurrentPage(1)
            }}
            value={status}
          >
            <option value="">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </Select>
          <Select
            aria-label="Filter volunteers by assistance category"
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
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p aria-live="polite" className="text-sm text-secondary-text">
              {filteredVolunteers.length} volunteer
              {filteredVolunteers.length === 1 ? '' : 's'} found
            </p>
            <Select
              aria-label="Sort volunteers by registration date"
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
      {filteredVolunteers.length > 0 ? (
        <>
          <AdminDataTable
            columns={columns}
            label="Registered volunteers"
            rows={paginatedVolunteers}
          />
          <Pagination
            currentPage={currentPage}
            itemLabel="volunteers"
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={filteredVolunteers.length}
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
          title="No volunteers found"
        />
      )}
      <p className="text-xs leading-5 text-secondary-text">
        Application approval and account access are separate statuses.
      </p>
      </>
      )}
    </DashboardPageContent>
  )
}

export default AdminVolunteersPage
