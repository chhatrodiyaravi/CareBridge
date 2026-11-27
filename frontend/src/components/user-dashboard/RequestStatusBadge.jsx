import Badge from '../ui/Badge.jsx'

const statusVariants = {
  Pending: 'warning',
  Accepted: 'primary',
  'In Progress': 'outline',
  Completed: 'success',
  Cancelled: 'danger',
}

function RequestStatusBadge({ status }) {
  return (
    <Badge variant={statusVariants[status] ?? 'neutral'}>
      {status}
    </Badge>
  )
}

export default RequestStatusBadge
