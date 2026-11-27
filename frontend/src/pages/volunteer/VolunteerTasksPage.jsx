import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import VolunteerTaskCard from '../../components/volunteer-dashboard/VolunteerTaskCard.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

const filters = ['All Tasks', 'Accepted', 'In Progress', 'Completed']

const emptyMessages = {
  'All Tasks': 'Tasks you accept will be listed here.',
  Accepted: 'You do not have any tasks waiting to be started.',
  'In Progress': 'You do not have any tasks currently in progress.',
  Completed: 'Completed tasks will appear here.',
}

const emptyTitles = {
  'All Tasks': 'No tasks yet',
  Accepted: 'No accepted tasks',
  'In Progress': 'No tasks in progress',
  Completed: 'No completed tasks',
}

function VolunteerTasksPage() {
  const { myTasks } = useVolunteerDemo()
  const [activeFilter, setActiveFilter] = useState('All Tasks')
  const [search, setSearch] = useState('')

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...myTasks]
      .filter(
        (task) =>
          activeFilter === 'All Tasks' || task.status === activeFilter,
      )
      .filter(
        (task) =>
          !query ||
          task.title.toLowerCase().includes(query) ||
          task.id.toLowerCase().includes(query),
      )
      .sort((first, second) =>
        (second.acceptedDate || '').localeCompare(first.acceptedDate || ''),
      )
  }, [activeFilter, myTasks, search])

  return (
    <DashboardPageContent>
      <SectionHeading
        title="My Tasks"
        description="Track the assistance requests you have accepted and update their progress."
      />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          aria-label="Filter tasks by status"
          className="flex gap-2 overflow-x-auto pb-1"
          role="group"
        >
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={`min-h-10 shrink-0 rounded-control px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                activeFilter === filter
                  ? 'bg-primary text-white'
                  : 'border border-border bg-white text-secondary-text hover:bg-background'
              }`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search task title or request ID</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
          />
          <input
            aria-label="Search task title or request ID"
            className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title or ID"
            type="search"
            value={search}
          />
        </label>
      </div>
      <p aria-live="polite" className="text-sm text-secondary-text">
        {filteredTasks.length} {activeFilter.toLowerCase()}
        {filteredTasks.length === 1 ? ' task' : ' tasks'}
      </p>
      {filteredTasks.length > 0 ? (
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <VolunteerTaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <EmptyState
          description={
            search.trim()
              ? 'Try another request title or ID.'
              : emptyMessages[activeFilter]
          }
          title={emptyTitles[activeFilter]}
        />
      )}
      <p className="text-xs leading-5 text-secondary-text">
        Task changes are kept in memory for this demo session and are not
        permanently saved.
      </p>
    </DashboardPageContent>
  )
}

export default VolunteerTasksPage
