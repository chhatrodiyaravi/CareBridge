import Badge from '../ui/Badge.jsx'

const statusVariants = {
  Pending: 'warning',
  Accepted: 'primary',
  'In Progress': 'warning',
  Completed: 'success',
}

function VolunteerStatusBadge({ status }) {
  return (
    <Badge variant={statusVariants[status] ?? 'neutral'}>
      {status}
    </Badge>
  )
}

export default VolunteerStatusBadge
