import { useMemo, useState } from 'react'
import { Search, SearchX, SlidersHorizontal } from 'lucide-react'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import VolunteerRequestCard from '../../components/volunteer-dashboard/VolunteerRequestCard.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import Select from '../../components/ui/Select.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'

const pageSize = 5

function VolunteerRequestsPage() {
  const { availableRequests, loading, error, refresh } = useVolunteerDemo()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  const cities = useMemo(
    () => [...new Set(availableRequests.map((request) => request.city))].sort(),
    [availableRequests],
  )
  const categories = useMemo(
    () => [...new Set(availableRequests.map((request) => request.category))].sort(),
    [availableRequests],
  )

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...availableRequests]
      .filter((request) => {
        const matchesSearch =
          !query ||
          request.title.toLowerCase().includes(query) ||
          request.id.toLowerCase().includes(query)
        const matchesCategory = !category || request.category === category
        const matchesCity = !city || request.city === city
        const matchesDate =
          !preferredDate || request.preferredDate === preferredDate
        return (
          matchesSearch && matchesCategory && matchesCity && matchesDate
        )
      })
      .sort((first, second) =>
        sortOrder === 'newest'
          ? second.postedDate.localeCompare(first.postedDate)
          : first.postedDate.localeCompare(second.postedDate),
      )
  }, [availableRequests, category, city, preferredDate, search, sortOrder])
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  function clearFilters() {
    setSearch('')
    setCategory('')
    setCity('')
    setPreferredDate('')
    setSortOrder('newest')
    setCurrentPage(1)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Browse Assistance Requests"
        description="Explore pending requests from community members. Accept only the tasks you can comfortably support."
      />
      <ApiState error={error} loading={loading} onRetry={refresh} />
      {!loading && !error && (
      <>
      <Card as="section" aria-label="Search and filter requests" padding="md">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-main-text">
          <SlidersHorizontal
            aria-hidden="true"
            className="h-4 w-4 text-primary"
          />
          Search and filters
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <label className="relative sm:col-span-2 xl:col-span-1">
            <span className="sr-only">Search title or request ID</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
            />
            <input
              aria-label="Search title or request ID"
              className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search title or ID"
              type="search"
              value={search}
            />
          </label>
          <Select
            aria-label="Filter by category"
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
            aria-label="Filter by city"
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
          <label className="block space-y-1.5">
            <span className="block text-sm font-medium text-main-text">
              Preferred date
            </span>
            <input
              aria-label="Filter by preferred date"
              className="min-h-11 w-full rounded-control border border-border bg-white px-3 text-sm text-main-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setPreferredDate(event.target.value)
                setCurrentPage(1)
              }}
              type="date"
              value={preferredDate}
            />
          </label>
          <Select
            aria-label="Sort requests"
            label="Sort by"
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
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-secondary-text">
            {filteredRequests.length} request
            {filteredRequests.length === 1 ? '' : 's'} found
          </p>
          <Button onClick={clearFilters} variant="outline">
            Clear Filters
          </Button>
        </div>
      </Card>
      {filteredRequests.length > 0 ? (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            {paginatedRequests.map((request) => (
              <VolunteerRequestCard key={request.id} request={request} />
            ))}
          </div>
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
          icon={SearchX}
          action={
            <Button onClick={clearFilters} variant="outline">
              Clear Filters
            </Button>
          }
          description="Try changing your search terms or filters to see more requests."
          title="No matching requests"
        />
      )}
      </>
      )}
    </DashboardPageContent>
  )
}

export default VolunteerRequestsPage
