import {
  Bell,
  Check,
  CircleCheck,
  Clock3,
  HandHeart,
} from 'lucide-react'
import { formatDateTime } from '../../utils/dateFormatting.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

const icons = {
  request: HandHeart,
  accepted: HandHeart,
  schedule: Clock3,
  progress: Bell,
  completed: CircleCheck,
}

function VolunteerNotificationCard({ notification, onMarkRead }) {
  const Icon = icons[notification.type] ?? Bell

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
        </div>
      </div>
      {!notification.isRead && (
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

export default VolunteerNotificationCard
