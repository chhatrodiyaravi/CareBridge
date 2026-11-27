import { useMemo, useState } from 'react'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import RequestTable from '../../components/user-dashboard/RequestTable.jsx'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import Button from '../../components/ui/Button.jsx'
import Input from '../../components/ui/Input.jsx'
import Select from '../../components/ui/Select.jsx'

const statusOptions = [
  'All Statuses',
  'Pending',
  'Accepted',
  'In Progress',
  'Completed',
  'Cancelled',
]

function UserRequestsPage() {
  const { requests } = useUserDemo()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All Statuses')
  const [sortBy, setSortBy] = useState('newest')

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

  return (
    <DashboardPageContent>
      <section className="grid gap-3 rounded-card border border-border bg-white p-4 shadow-card sm:grid-cols-[minmax(0,1fr)_12rem_12rem_auto] sm:items-end">
        <Input
          aria-label="Search requests"
          label="Search"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="ID, title or category"
          type="search"
          value={search}
        />
        <Select
          label="Status"
          onChange={(event) => setStatus(event.target.value)}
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
          onChange={(event) => setSortBy(event.target.value)}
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
          }}
          variant="outline"
        >
          Reset
        </Button>
      </section>
      <div aria-live="polite" className="text-sm text-secondary-text">
        Showing {filteredRequests.length} of {requests.length} requests
      </div>
      <RequestTable requests={filteredRequests} />
    </DashboardPageContent>
  )
}

export default UserRequestsPage
