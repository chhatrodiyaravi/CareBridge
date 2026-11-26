import { useId } from 'react'

function EmptyState({ title, description, action, className = '' }) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex min-h-40 flex-col items-center justify-center rounded-card border border-dashed border-border bg-white px-6 py-10 text-center ${className}`.trim()}
    >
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
