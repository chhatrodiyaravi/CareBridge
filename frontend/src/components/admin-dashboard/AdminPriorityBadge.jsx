import Badge from '../ui/Badge.jsx'

const variants = {
  Low: 'neutral',
  Medium: 'warning',
  High: 'danger',
}

function AdminPriorityBadge({ priority }) {
  return (
    <Badge variant={variants[priority] ?? 'neutral'}>
      {priority} priority
    </Badge>
  )
}

export default AdminPriorityBadge
