import { useCallback, useEffect, useRef, useState } from 'react'
import {
  deleteNotification as deleteNotificationApi,
  getUnreadNotificationCount,
  listNotifications,
  markAllNotificationsRead as markAllNotificationsReadApi,
  markNotificationRead as markNotificationReadApi,
} from '../services/notificationService.js'

const pageSize = 10
const refreshIntervalMs = 60_000

export default function useNotificationData(role) {
  const [notifications, setNotifications] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    limit: pageSize,
    total: 0,
    totalPages: 0,
  })
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0)
  const [notificationsLoading, setNotificationsLoading] = useState(false)
  const [notificationsError, setNotificationsError] = useState('')
  const currentQuery = useRef({ page: 1, unreadOnly: false })
  const requestVersion = useRef(0)

  const refreshNotifications = useCallback(
    async (page, unreadOnly) => {
      const version = ++requestVersion.current
      const nextQuery = {
        page: page ?? currentQuery.current.page,
        unreadOnly: unreadOnly ?? currentQuery.current.unreadOnly,
      }
      currentQuery.current = nextQuery

      if (!role) {
        setNotifications([])
        setUnreadNotificationCount(0)
        setPagination({
          page: nextQuery.page,
          limit: pageSize,
          total: 0,
          totalPages: 0,
        })
        return
      }

      setNotificationsLoading(true)
      setNotificationsError('')
      try {
        const [result, unreadCount] = await Promise.all([
          listNotifications({
            page: nextQuery.page,
            limit: pageSize,
            ...(nextQuery.unreadOnly ? { unread: true } : {}),
          }),
          getUnreadNotificationCount(),
        ])
        if (version !== requestVersion.current) return
        setNotifications(result.notifications)
        setPagination(result.pagination)
        setUnreadNotificationCount(unreadCount)
      } catch (error) {
        if (version !== requestVersion.current) return
        setNotificationsError(error.message)
      } finally {
        if (version === requestVersion.current) {
          setNotificationsLoading(false)
        }
      }
    },
    [role],
  )

  useEffect(() => {
    const initialLoad = window.setTimeout(() => {
      if (!role) {
        currentQuery.current = { page: 1, unreadOnly: false }
        setNotifications([])
        setUnreadNotificationCount(0)
        setNotificationsError('')
        setNotificationsLoading(false)
        return
      }

      refreshNotifications(1, false)
    }, 0)
    const interval = role
      ? window.setInterval(
          () => refreshNotifications(),
          refreshIntervalMs,
        )
      : null
    return () => {
      requestVersion.current += 1
      window.clearTimeout(initialLoad)
      if (interval) window.clearInterval(interval)
    }
  }, [role, refreshNotifications])

  const markNotificationRead = useCallback(
    async (id) => {
      await markNotificationReadApi(id)
      await refreshNotifications()
    },
    [refreshNotifications],
  )

  const markAllNotificationsRead = useCallback(async () => {
    await markAllNotificationsReadApi()
    await refreshNotifications()
  }, [refreshNotifications])

  const removeNotification = useCallback(
    async (id) => {
      await deleteNotificationApi(id)
      await refreshNotifications()
    },
    [refreshNotifications],
  )

  return {
    notifications,
    notificationPagination: pagination,
    unreadNotificationCount,
    notificationsLoading,
    notificationsError,
    refreshNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification: removeNotification,
  }
}
