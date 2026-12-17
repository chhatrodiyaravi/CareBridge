import { Bell, CheckCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { useState } from 'react'
import ApiState from './ApiState.jsx'
import NotificationCard from '../user-dashboard/NotificationCard.jsx'
import EmptyState from '../ui/EmptyState.jsx'
import Button from '../ui/Button.jsx'
import Pagination from '../ui/Pagination.jsx'

function NotificationCenter({
  notifications,
  notificationPagination,
  unreadNotificationCount,
  notificationsLoading,
  notificationsError,
  refreshNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  requestPath,
}) {
  const [unreadOnly, setUnreadOnly] = useState(false)

  async function handleMarkRead(id) {
    try {
      await markNotificationRead(id)
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function handleMarkAllRead() {
    try {
      await markAllNotificationsRead()
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNotification(id)
    } catch (error) {
      toast.error(error.message)
    }
  }

  function changeFilter(nextUnreadOnly) {
    setUnreadOnly(nextUnreadOnly)
    refreshNotifications(1, nextUnreadOnly)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button
            onClick={() => changeFilter(false)}
            variant={unreadOnly ? 'outline' : 'primary'}
          >
            All
          </Button>
          <Button
            onClick={() => changeFilter(true)}
            variant={unreadOnly ? 'primary' : 'outline'}
          >
            Unread ({unreadNotificationCount})
          </Button>
        </div>
        {unreadNotificationCount > 0 && (
          <Button onClick={handleMarkAllRead} variant="outline">
            <CheckCheck aria-hidden="true" className="h-4 w-4" />
            Mark all as read
          </Button>
        )}
      </div>

      <ApiState
        error={notificationsError}
        loading={notificationsLoading}
        onRetry={() =>
          refreshNotifications(
            notificationPagination.page,
            unreadOnly,
          )
        }
      />
      {!notificationsLoading && !notificationsError && (
        <>
          {notifications.length > 0 ? (
            <div className="space-y-3">
              {notifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  onDelete={handleDelete}
                  onMarkRead={handleMarkRead}
                  requestPath={requestPath}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              description={
                unreadOnly
                  ? 'You are all caught up. There are no unread notifications.'
                  : 'Updates about your CareBridge activity will appear here.'
              }
              icon={Bell}
              title="No notifications"
            />
          )}
          <Pagination
            currentPage={notificationPagination.page}
            itemLabel="notifications"
            onPageChange={(page) =>
              refreshNotifications(page, unreadOnly)
            }
            pageSize={notificationPagination.limit}
            totalItems={notificationPagination.total}
          />
        </>
      )}
    </div>
  )
}

export default NotificationCenter
