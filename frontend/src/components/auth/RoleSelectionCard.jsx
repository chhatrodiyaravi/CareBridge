import { createElement } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

function RoleSelectionCard({ icon: Icon, title, description, to, action }) {
  return (
    <Card
      as="article"
      className="flex h-full flex-col transition-transform duration-200 hover:-translate-y-1"
      interactive
      padding="lg"
    >
      <span className="flex size-12 items-center justify-center rounded-control bg-soft-green text-primary">
        {createElement(Icon, { 'aria-hidden': true, className: 'h-6 w-6' })}
      </span>
      <h2 className="mt-5 text-xl font-semibold text-main-text">{title}</h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-secondary-text">
        {description}
      </p>
      <Button as={Link} className="mt-6 w-full" to={to}>
        {action}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Button>
    </Card>
  )
}

export default RoleSelectionCard
