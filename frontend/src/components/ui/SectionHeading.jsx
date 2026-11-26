import { createElement } from 'react'

function SectionHeading({
  title,
  description,
  eyebrow,
  action,
  id,
  as = 'h2',
  className = '',
}) {
  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`.trim()}
    >
      <div>
        {eyebrow && (
          <p className="mb-1 text-sm font-medium text-primary">{eyebrow}</p>
        )}
        {createElement(
          as,
          {
            id,
            className:
              'text-xl font-semibold tracking-tight text-main-text sm:text-2xl',
          },
          title,
        )}
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-secondary-text sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export default SectionHeading
