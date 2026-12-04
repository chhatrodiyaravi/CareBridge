import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { formatDate } from '../../utils/dateFormatting.js'
import EmptyState from '../ui/EmptyState.jsx'
import RequestCard from './RequestCard.jsx'
import RequestStatusBadge from './RequestStatusBadge.jsx'

function RequestTable({
  requests,
  compact = false,
  emptyTitle = 'No requests to show',
  emptyDescription = 'Try changing your search or filters to find a request.',
  emptyAction,
}) {
  if (requests.length === 0) {
    return (
      <EmptyState
        action={emptyAction}
        description={emptyDescription}
        icon={ClipboardList}
        title={emptyTitle}
      />
    )
  }

  return (
    <>
      <div className="space-y-3 lg:hidden">
        {requests.map((request) => (
          <RequestCard key={request.id} request={request} />
        ))}
      </div>
      <div className="hidden overflow-x-auto rounded-card border border-border bg-white shadow-card lg:block">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="border-b border-border bg-background text-xs uppercase tracking-wide text-secondary-text">
            <tr>
              <th className="px-4 py-3 font-medium">Request ID</th>
              {!compact && (
                <th className="px-4 py-3 font-medium">Title</th>
              )}
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Request Date</th>
              {!compact && (
                <th className="px-4 py-3 font-medium">Preferred Date</th>
              )}
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {requests.map((request) => (
              <tr className="text-main-text" key={request.id}>
                <td className="whitespace-nowrap px-4 py-3 font-medium">
                  {request.id}
                </td>
                {!compact && (
                  <td className="max-w-64 px-4 py-3">{request.title}</td>
                )}
                <td className="whitespace-nowrap px-4 py-3">
                  {request.category}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {formatDate(request.submissionDate)}
                </td>
                {!compact && (
                  <td className="whitespace-nowrap px-4 py-3">
                    {formatDate(request.preferredDate)}
                  </td>
                )}
                <td className="whitespace-nowrap px-4 py-3">
                  <RequestStatusBadge status={request.status} />
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <Link
                    className="font-medium text-primary hover:text-primary-dark"
                    to={`/user/requests/${request.id}`}
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default RequestTable
