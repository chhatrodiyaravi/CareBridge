import { Check } from 'lucide-react'
import { formatDate } from '../../utils/dateFormatting.js'

const timelineSteps = [
  { key: 'submitted', label: 'Request Submitted', dateKey: 'submissionDate' },
  { key: 'accepted', label: 'Request Accepted', dateKey: 'acceptedDate' },
  {
    key: 'inProgress',
    label: 'Assistance In Progress',
    dateKey: 'inProgressDate',
  },
  { key: 'completed', label: 'Request Completed', dateKey: 'completedDate' },
]

const statusProgress = {
  Pending: 0,
  Accepted: 1,
  'In Progress': 2,
  Completed: 4,
  Cancelled: 0,
}

function RequestTimeline({ request }) {
  const activeStep = statusProgress[request.status] ?? 0
  const isCancelled = request.status === 'Cancelled'

  return (
    <div>
      <ol className="space-y-5">
        {timelineSteps.map((step, index) => {
          const isComplete = isCancelled ? index === 0 : index < activeStep
          const isCurrent = !isCancelled && index === activeStep

          return (
            <li className="relative flex gap-3" key={step.key}>
              {index < timelineSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-4 top-9 h-8 w-px ${
                    isComplete ? 'bg-primary' : 'bg-border'
                  }`}
                />
              )}
              <span
                className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border ${
                  isComplete
                    ? 'border-primary bg-primary text-white'
                    : isCurrent
                      ? 'border-primary bg-soft-green text-primary-dark'
                      : 'border-border bg-white text-secondary-text'
                }`}
              >
                {isComplete ? (
                  <Check aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <span className="text-xs font-semibold">{index + 1}</span>
                )}
              </span>
              <div className="pt-1">
                <p
                  className={`text-sm font-medium ${
                    isComplete || isCurrent
                      ? 'text-main-text'
                      : 'text-secondary-text'
                  }`}
                >
                  {step.label}
                  {isCurrent && (
                    <span className="ml-2 text-xs font-normal text-primary">
                      Current
                    </span>
                  )}
                </p>
                {request[step.dateKey] && (
                  <p className="mt-1 text-xs text-secondary-text">
                    {formatDate(request[step.dateKey])}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {isCancelled && (
        <p className="mt-4 rounded-control bg-red-50 px-3 py-2 text-sm text-red-800">
          This request was cancelled. No further assistance steps are expected.
        </p>
      )}
    </div>
  )
}

export default RequestTimeline
