import {
  Bell,
  Check,
  CircleCheck,
  Trash2,
  HandHeart,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDateTime } from '../../utils/dateFormatting.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

const notificationIcons = {
  request: HandHeart,
  request_created: HandHeart,
  accepted: Bell,
  request_accepted: Bell,
  request_started: Bell,
  request_cancelled: Bell,
  request_rejected: Bell,
  request_released: Bell,
  completed: CircleCheck,
  request_completed: CircleCheck,
  volunteer_application_submitted: Bell,
  volunteer_approved: CircleCheck,
  volunteer_rejected: Bell,
  review_received: CircleCheck,
  welcome: Bell,
}

function NotificationCard({
  notification,
  onMarkRead,
  onDelete,
  requestPath,
}) {
  const Icon = notificationIcons[notification.type] ?? Bell
  const requestId =
    typeof notification.relatedRequest === 'string'
      ? notification.relatedRequest
      : notification.relatedRequest?.id

  return (
    <Card
      as="article"
      className={`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between ${
        notification.isRead ? '' : 'border-primary/30'
      }`}
      padding="md"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold text-main-text">
              {notification.title}
            </h2>
            <Badge variant={notification.isRead ? 'neutral' : 'primary'}>
              {notification.isRead ? 'Read' : 'Unread'}
            </Badge>
          </div>
          <p className="mt-1 text-sm leading-6 text-secondary-text">
            {notification.message}
          </p>
          <p className="mt-2 text-xs text-secondary-text">
            {formatDateTime(notification.createdAt)}
          </p>
          {requestId && requestPath && (
            <Link
              className="mt-2 inline-flex text-sm font-medium text-primary hover:text-primary-dark"
              to={requestPath(requestId)}
            >
              View related request
            </Link>
          )}
        </div>
      </div>
      <div className="flex shrink-0 gap-2 sm:flex-col">
        {!notification.isRead && (
          <Button
            className="w-full sm:w-auto"
            onClick={() => onMarkRead(notification.id)}
            variant="outline"
          >
            <Check aria-hidden="true" className="h-4 w-4" />
            Mark as Read
          </Button>
        )}
        <Button
          aria-label="Delete notification"
          className="w-full sm:w-auto"
          onClick={() => onDelete(notification.id)}
          variant="outline"
        >
          <Trash2 aria-hidden="true" className="h-4 w-4" />
          Delete
        </Button>
      </div>
    </Card>
  )
}

export default NotificationCard
