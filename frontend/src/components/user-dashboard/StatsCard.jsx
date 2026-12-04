import { createElement } from 'react'
import Card from '../ui/Card.jsx'

function StatsCard({
  title,
  value,
  icon,
  tone = 'primary',
  interactive = false,
}) {
  const toneClass =
    tone === 'warning'
      ? 'bg-accent/15 text-main-text'
      : tone === 'success'
        ? 'bg-positive/10 text-positive'
        : 'bg-primary/10 text-primary'

  return (
    <Card
      className="flex items-center justify-between gap-4"
      interactive={interactive}
      padding="md"
    >
      <div>
        <p className="text-sm text-secondary-text">{title}</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-main-text">
          {value}
        </p>
      </div>
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-control ${toneClass}`}
      >
        {createElement(icon, {
          'aria-hidden': true,
          className: 'h-5 w-5',
        })}
      </span>
    </Card>
  )
}

export default StatsCard
