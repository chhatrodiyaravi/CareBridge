import { createElement } from 'react'
import { CalendarDays, Clock3, HandHeart, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../../data/servicesPageData.js'
import { formatDate } from '../../utils/dateFormatting.js'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import VolunteerStatusBadge from './VolunteerStatusBadge.jsx'

function VolunteerRequestCard({ request, compact = false }) {
  const requesterFirstName = request.requesterName.split(/\s+/)[0]
  const categoryIcon =
    services.find((category) => category.title === request.category)?.icon ??
    HandHeart

  return (
    <Card
      as="article"
      className="flex flex-col"
      interactive
      padding="md"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-secondary-text">{request.id}</p>
          <h3 className="mt-1 text-lg font-semibold text-main-text">
            {request.title}
          </h3>
        </div>
        <VolunteerStatusBadge status={request.status} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-green px-2.5 py-1 text-xs font-medium text-primary-dark">
          {createElement(categoryIcon, {
            'aria-hidden': true,
            className: 'size-3.5',
          })}
          {request.category}
        </span>
        <span className="text-xs text-secondary-text">
          Requested by {requesterFirstName}
        </span>
      </div>
      <p className="mt-3 flex-1 text-sm leading-6 text-secondary-text">
        {request.description}
      </p>
      <div className="mt-4 grid gap-2 text-sm text-secondary-text sm:grid-cols-2">
        <p className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
          {request.city}, {request.area}
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-primary"
          />
          {formatDate(request.preferredDate)}
        </p>
        <p className="flex items-center gap-2">
          <Clock3 aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
          {request.preferredTime}
        </p>
        {!compact && (
          <p className="text-xs">
            Posted {formatDate(request.postedDate)}
          </p>
        )}
      </div>
      <Button
        as={Link}
        className="mt-5 w-full sm:w-auto sm:self-start"
        to={`/volunteer/requests/${request.id}`}
        variant="outline"
      >
        View Details
      </Button>
    </Card>
  )
}

export default VolunteerRequestCard
