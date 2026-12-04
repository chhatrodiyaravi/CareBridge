import { useState } from 'react'
import { CheckCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import VolunteerNotificationCard from '../../components/volunteer-dashboard/VolunteerNotificationCard.jsx'
import Button from '../../components/ui/Button.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'

const pageSize = 5

function VolunteerNotificationsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const {
    notifications,
    unreadNotificationCount,
    markAllNotificationsRead,
    markNotificationRead,
  } = useVolunteerDemo()
  const orderedNotifications = [...notifications].sort((first, second) =>
    second.createdAt.localeCompare(first.createdAt),
  )
  const paginatedNotifications = orderedNotifications.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  function handleMarkRead(id) {
    markNotificationRead(id)
    toast.success('Notification marked as read.')
  }

  function handleMarkAllRead() {
    markAllNotificationsRead()
    toast.success('All notifications marked as read.')
  }

  return (
    <DashboardPageContent>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-sm text-secondary-text">
          {unreadNotificationCount
            ? `${unreadNotificationCount} unread notification${unreadNotificationCount === 1 ? '' : 's'}`
            : 'You are all caught up.'}
        </p>
        {unreadNotificationCount > 0 && (
          <Button onClick={handleMarkAllRead} variant="outline">
            <CheckCheck aria-hidden="true" className="h-4 w-4" />
            Mark All as Read
          </Button>
        )}
      </div>
      {orderedNotifications.length > 0 ? (
        <>
          <div className="space-y-3">
            {paginatedNotifications.map((notification) => (
              <VolunteerNotificationCard
                key={notification.id}
                notification={notification}
                onMarkRead={handleMarkRead}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            itemLabel="notifications"
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={orderedNotifications.length}
          />
        </>
      ) : (
        <EmptyState
          description="Updates about your volunteer activity will appear here."
          title="No notifications yet"
        />
      )}
      <p className="text-xs leading-5 text-secondary-text">
        These are sample notifications for this frontend demo. They are not sent
        to or received from a service.
      </p>
    </DashboardPageContent>
  )
}

export default VolunteerNotificationsPage
