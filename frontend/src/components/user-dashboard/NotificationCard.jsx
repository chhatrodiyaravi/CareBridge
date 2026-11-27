import {
  Bell,
  Check,
  CircleCheck,
  HandHeart,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDateTime } from '../../utils/dateFormatting.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

const notificationIcons = {
  request: HandHeart,
  accepted: Bell,
  completed: CircleCheck,
  welcome: Bell,
}

function NotificationCard({ notification, onMarkRead }) {
  const Icon = notificationIcons[notification.type] ?? Bell

  return (
    <Card
      as="article"
      className={`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between ${
        notification.read ? '' : 'border-primary/30'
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
            <Badge variant={notification.read ? 'neutral' : 'primary'}>
              {notification.read ? 'Read' : 'Unread'}
            </Badge>
          </div>
          <p className="mt-1 text-sm leading-6 text-secondary-text">
            {notification.message}
          </p>
          <p className="mt-2 text-xs text-secondary-text">
            {formatDateTime(notification.createdAt)}
          </p>
          {notification.requestId && (
            <Link
              className="mt-2 inline-flex text-sm font-medium text-primary hover:text-primary-dark"
              to={`/user/requests/${notification.requestId}`}
            >
              View related request
            </Link>
          )}
        </div>
      </div>
      {!notification.read && (
        <Button
          className="w-full shrink-0 sm:w-auto"
          onClick={() => onMarkRead(notification.id)}
          variant="outline"
        >
          <Check aria-hidden="true" className="h-4 w-4" />
          Mark as Read
        </Button>
      )}
    </Card>
  )
}

export default NotificationCard
