import { CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/dateFormatting.js'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import VolunteerStatusBadge from './VolunteerStatusBadge.jsx'

function VolunteerTaskCard({ task }) {
  return (
    <Card as="article" padding="md">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-xs font-medium text-secondary-text">{task.id}</p>
          <h2 className="mt-1 text-lg font-semibold text-main-text">
            {task.title}
          </h2>
        </div>
        <VolunteerStatusBadge status={task.status} />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-secondary-text">
        <span>{task.category}</span>
        <span>For {task.requesterName.split(/\s+/)[0]}</span>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-secondary-text sm:grid-cols-2 lg:grid-cols-3">
        <p className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
          {task.city}, {task.area}
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-primary"
          />
          {formatDate(task.preferredDate)} at {task.preferredTime}
        </p>
        <p>Accepted {formatDate(task.acceptedDate)}</p>
      </div>
      <Button
        as={Link}
        className="mt-5 w-full sm:w-auto"
        to={`/volunteer/my-tasks/${task.id}`}
        variant="outline"
      >
        View Details
      </Button>
    </Card>
  )
}

export default VolunteerTaskCard
