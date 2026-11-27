import { Check } from 'lucide-react'
import { formatDate } from '../../utils/dateFormatting.js'

const steps = [
  { label: 'Accepted', key: 'acceptedDate' },
  { label: 'In Progress', key: 'inProgressDate' },
  { label: 'Completed', key: 'completedDate' },
]

function VolunteerTaskTimeline({ task }) {
  const progress = {
    Accepted: 0,
    'In Progress': 1,
    Completed: 2,
  }[task.status]

  return (
    <ol className="space-y-5">
      {steps.map((step, index) => {
        const complete = index < progress
        const current = index === progress
        return (
          <li className="relative flex gap-3" key={step.key}>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute left-4 top-9 h-8 w-px ${
                  complete ? 'bg-primary' : 'bg-border'
                }`}
              />
            )}
            <span
              className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border ${
                complete
                  ? 'border-primary bg-primary text-white'
                  : current
                    ? 'border-primary bg-soft-green text-primary-dark'
                    : 'border-border bg-white text-secondary-text'
              }`}
            >
              {complete ? (
                <Check aria-hidden="true" className="h-4 w-4" />
              ) : (
                <span className="text-xs font-semibold">{index + 1}</span>
              )}
            </span>
            <div className="pt-1">
              <p className="text-sm font-medium text-main-text">
                {step.label}
                {current && (
                  <span className="ml-2 text-xs font-normal text-primary">
                    Current
                  </span>
                )}
              </p>
              {task[step.key] && (
                <p className="mt-1 text-xs text-secondary-text">
                  {formatDate(task[step.key])}
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default VolunteerTaskTimeline
