import { useId } from 'react'

function EmptyState({
  title,
  description,
  action,
  icon: Icon,
  className = '',
}) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex min-h-48 flex-col items-center justify-center rounded-panel border border-dashed border-border bg-white px-6 py-10 text-center shadow-card ${className}`.trim()}
    >
      {Icon && (
        <span
          aria-hidden="true"
          className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-soft-green text-primary"
        >
          <Icon size={22} strokeWidth={1.8} />
        </span>
      )}
      <h2 id={titleId} className="text-lg font-semibold text-main-text">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-md text-sm text-secondary-text">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </section>
  )
}

export default EmptyState
