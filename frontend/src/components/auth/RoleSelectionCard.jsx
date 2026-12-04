import { createElement } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Card from '../ui/Card.jsx'

function RoleSelectionCard({
  name = 'role',
  value,
  icon: Icon,
  title,
  description,
  selected,
  disabled = false,
  required = false,
  onChange,
}) {
  return (
    <Card
      as="label"
      className={`flex h-full cursor-pointer items-start gap-3 ${
        selected
          ? 'border-primary bg-soft-green/40 ring-1 ring-primary/20'
          : 'hover:border-primary/30 hover:bg-background/70'
      } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
      interactive={!disabled}
      padding="md"
    >
      <input
        checked={selected}
        className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        disabled={disabled}
        name={name}
        onChange={onChange}
        required={required}
        type="radio"
        value={value}
      />
      <span className="flex min-w-0 flex-1 items-start gap-3">
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-control ${
            selected ? 'bg-white text-primary' : 'bg-background text-secondary'
          }`}
        >
          {createElement(Icon, { 'aria-hidden': true, className: 'size-5' })}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="font-semibold text-main-text">{title}</span>
            {selected && (
              <CheckCircle2
                aria-hidden="true"
                className="size-5 shrink-0 text-primary"
              />
            )}
          </span>
          <span className="mt-1 block text-sm leading-5 text-secondary-text">
            {description}
          </span>
        </span>
      </span>
    </Card>
  )
}

export default RoleSelectionCard
