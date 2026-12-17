import { useMemo, useState } from 'react'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import RequestTable from '../../components/user-dashboard/RequestTable.jsx'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import Button from '../../components/ui/Button.jsx'
import Input from '../../components/ui/Input.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import Select from '../../components/ui/Select.jsx'
import ApiState from '../../components/common/ApiState.jsx'

const pageSize = 5

const statusOptions = [
  'All Statuses',
  'Pending',
  'Accepted',
  'In Progress',
  'Completed',
  'Cancelled',
  'Rejected',
]

function UserRequestsPage() {
  const { requests, loading, error, refresh } = useUserDemo()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All Statuses')
  const [sortBy, setSortBy] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase()
    return requests
      .filter((request) => {
        const matchesSearch =
          !query ||
          `${request.id} ${request.title} ${request.category}`
            .toLowerCase()
            .includes(query)
        const matchesStatus =
          status === 'All Statuses' || request.status === status
        return matchesSearch && matchesStatus
      })
      .sort((first, second) =>
        sortBy === 'oldest'
          ? first.submissionDate.localeCompare(second.submissionDate)
          : sortBy === 'preferred'
            ? first.preferredDate.localeCompare(second.preferredDate)
            : second.submissionDate.localeCompare(first.submissionDate),
      )
  }, [requests, search, sortBy, status])
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  return (
    <DashboardPageContent>
      <ApiState error={error} loading={loading} onRetry={refresh} />
      {!loading && !error && (
      <>
      <section className="grid gap-3 rounded-card border border-border bg-white p-4 shadow-card sm:grid-cols-[minmax(0,1fr)_12rem_12rem_auto] sm:items-end">
        <Input
          aria-label="Search requests"
          label="Search"
          onChange={(event) => {
            setSearch(event.target.value)
            setCurrentPage(1)
          }}
          placeholder="ID, title or category"
          type="search"
          value={search}
        />
        <Select
          label="Status"
          onChange={(event) => {
            setStatus(event.target.value)
            setCurrentPage(1)
          }}
          value={status}
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
        <Select
          label="Sort By"
          onChange={(event) => {
            setSortBy(event.target.value)
            setCurrentPage(1)
          }}
          value={sortBy}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="preferred">Preferred date</option>
        </Select>
        <Button
          className="w-full sm:w-auto"
          onClick={() => {
            setSearch('')
            setStatus('All Statuses')
            setSortBy('newest')
            setCurrentPage(1)
          }}
          variant="outline"
        >
          Reset
        </Button>
      </section>
      <div aria-live="polite" className="text-sm text-secondary-text">
        {filteredRequests.length} request
        {filteredRequests.length === 1 ? '' : 's'} match your filters
      </div>
      <RequestTable requests={paginatedRequests} />
      <Pagination
        currentPage={currentPage}
        itemLabel="requests"
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        totalItems={filteredRequests.length}
      />
      </>
      )}
    </DashboardPageContent>
  )
}

export default UserRequestsPage
