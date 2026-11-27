import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/dateFormatting.js'
import Card from '../ui/Card.jsx'
import RequestStatusBadge from './RequestStatusBadge.jsx'

function RequestCard({ request }) {
  return (
    <Card as="article" className="space-y-4" padding="md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-secondary-text">{request.id}</p>
          <h3 className="mt-1 font-semibold text-main-text">{request.title}</h3>
        </div>
        <RequestStatusBadge status={request.status} />
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-secondary-text">Category</dt>
          <dd className="mt-0.5 font-medium text-main-text">
            {request.category}
          </dd>
        </div>
        <div>
          <dt className="text-secondary-text">Submitted</dt>
          <dd className="mt-0.5 font-medium text-main-text">
            {formatDate(request.submissionDate)}
          </dd>
        </div>
        <div>
          <dt className="text-secondary-text">Preferred date</dt>
          <dd className="mt-0.5 font-medium text-main-text">
            {formatDate(request.preferredDate)}
          </dd>
        </div>
      </dl>
      <Link
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
        to={`/user/requests/${request.id}`}
      >
        View Details
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </Card>
  )
}

export default RequestCard
