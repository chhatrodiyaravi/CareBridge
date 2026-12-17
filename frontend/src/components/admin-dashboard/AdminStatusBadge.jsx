import Badge from '../ui/Badge.jsx'

const variants = {
  Active: 'success',
  Suspended: 'danger',
  Pending: 'warning',
  Approved: 'success',
  Rejected: 'danger',
  Accepted: 'primary',
  'In Progress': 'warning',
  Completed: 'success',
  Cancelled: 'danger',
  Open: 'warning',
  'Under Review': 'primary',
  Resolved: 'success',
}

function AdminStatusBadge({ status }) {
  return <Badge variant={variants[status] ?? 'neutral'}>{status}</Badge>
}

export default AdminStatusBadge
