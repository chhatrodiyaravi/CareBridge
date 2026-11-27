import { createElement } from 'react'
import Card from '../ui/Card.jsx'

function StatsCard({ title, value, icon, tone = 'primary' }) {
  const toneClass =
    tone === 'warning'
      ? 'bg-accent/20 text-main-text'
      : tone === 'success'
        ? 'bg-soft-green text-primary-dark'
        : 'bg-soft-green text-primary'

  return (
    <Card className="flex items-center justify-between gap-4" padding="md">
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
