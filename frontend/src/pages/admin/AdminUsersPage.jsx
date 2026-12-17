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

function AdminUsersPage() {
  const { users, loading, error, refresh } = useAdminDemo()
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('')
  const [status, setStatus] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  const cities = useMemo(
    () => [...new Set(users.map((user) => user.city))].sort(),
    [users],
  )

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...users]
      .filter((user) => {
        const matchesSearch =
          !query ||
          user.fullName.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.id.toLowerCase().includes(query)
        return (
          matchesSearch &&
          (!city || user.city === city) &&
          (!status || user.status === status)
        )
      })
      .sort((first, second) =>
        sortOrder === 'newest'
          ? second.registrationDate.localeCompare(first.registrationDate)
          : first.registrationDate.localeCompare(second.registrationDate),
      )
  }, [city, search, sortOrder, status, users])
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  const columns = [
    { key: 'id', label: 'User ID' },
    {
      key: 'name',
      label: 'Full Name',
      render: (user) => (
        <span className="font-medium text-main-text">{user.fullName}</span>
      ),
    },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'city', label: 'City' },
    {
      key: 'registrationDate',
      label: 'Registered',
      render: (user) => formatDate(user.registrationDate),
    },
    {
      key: 'status',
      label: 'Status',
      render: (user) => <AdminStatusBadge status={user.status} />,
    },
    {
      key: 'actions',
      label: 'Action',
      render: (user) => (
        <Button
          as={Link}
          size="sm"
          to={`/admin/users/${user.id}`}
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
    setSortOrder('newest')
    setCurrentPage(1)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Manage Users"
        description="Search and review CareBridge user accounts."
      />
      <ApiState error={error} loading={loading} onRetry={refresh} />
      {!loading && !error && (
      <>
      <Card as="section" aria-label="User search and filters" padding="md">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <label className="relative sm:col-span-2 xl:col-span-2">
            <span className="sr-only">Search users by name, email or ID</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
            />
            <input
              aria-label="Search users by name, email or ID"
              className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Name, email or user ID"
              type="search"
              value={search}
            />
          </label>
          <Select
            aria-label="Filter users by city"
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
            aria-label="Filter users by account status"
            label="Account Status"
            onChange={(event) => {
              setStatus(event.target.value)
              setCurrentPage(1)
            }}
            value={status}
          >
            <option value="">All statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </Select>
          <Select
            aria-label="Sort users by registration date"
            label="Sort by"
            onChange={(event) => {
              setSortOrder(event.target.value)
              setCurrentPage(1)
            }}
            value={sortOrder}
          >
            <option value="newest">Newest registration</option>
            <option value="oldest">Oldest registration</option>
          </Select>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-secondary-text">
            {filteredUsers.length} user{filteredUsers.length === 1 ? '' : 's'} found
          </p>
          <Button onClick={clearFilters} variant="outline">
            Clear Filters
          </Button>
        </div>
      </Card>
      {filteredUsers.length > 0 ? (
        <>
          <AdminDataTable
            columns={columns}
            label="Registered users"
            rows={paginatedUsers}
          />
          <Pagination
            currentPage={currentPage}
            itemLabel="users"
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={filteredUsers.length}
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
          title="No users found"
        />
      )}
      </>
      )}
    </DashboardPageContent>
  )
}

export default AdminUsersPage
