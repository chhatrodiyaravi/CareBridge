import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useDemoSession } from './DemoSessionContext.jsx'
import { listAllPages } from '../services/paginatedService.js'
import {
  cancelRequest as cancelRequestApi,
  createRequest as createRequestApi,
  listMyRequests,
} from '../services/requestService.js'
import { getUserDashboard, updateUserProfile } from '../services/userService.js'
import { mapRequest, mapUser } from '../utils/apiMappers.js'
import useNotificationData from '../hooks/useNotificationData.js'

const UserDemoContext = createContext(null)

export function UserDemoProvider({ children }) {
  const { role } = useDemoSession()
  const {
    notifications,
    notificationPagination,
    unreadNotificationCount,
    notificationsLoading,
    notificationsError,
    refreshNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
  } = useNotificationData(role === 'user' ? role : null)
  const [profile, setProfile] = useState(null)
  const [requests, setRequests] = useState([])
  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    acceptedRequests: 0,
    inProgressRequests: 0,
    completedRequests: 0,
    cancelledRequests: 0,
    rejectedRequests: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    if (role !== 'user') return
    setLoading(true)
    setError('')
    try {
      const [dashboard, requestResults] = await Promise.all([
        getUserDashboard(),
        listAllPages(listMyRequests, 'requests'),
      ])
      setProfile(mapUser(dashboard.profile))
      setRequests(requestResults.items.map(mapRequest))
      const counts = dashboard.assistanceRequests
      setStats({
        totalRequests: counts.total,
        pendingRequests: counts.pending,
        acceptedRequests: counts.accepted,
        inProgressRequests: counts.inProgress,
        completedRequests: counts.completed,
        cancelledRequests: counts.cancelled,
        rejectedRequests: counts.rejected,
      })
      await refreshNotifications()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [role, refreshNotifications])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (role === 'user') {
        refresh()
      } else {
        setProfile(null)
        setRequests([])
        setError('')
        setLoading(false)
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [role, refresh])

  const addRequest = useCallback(
    async (values) => {
      const request = await createRequestApi({
        service: values.serviceId,
        requestedDate: values.preferredDate,
        timeSlot: values.preferredTime,
        description: values.description.trim(),
        location: {
          address: values.address.trim(),
          city: values.city.trim(),
          state: values.state.trim(),
          pincode: values.pinCode.trim(),
        },
      })
      await refresh()
      return mapRequest(request)
    },
    [refresh],
  )

  const cancelRequest = useCallback(
    async (requestId, reason = '') => {
      const request = await cancelRequestApi(requestId, reason)
      await refresh()
      return mapRequest(request)
    },
    [refresh],
  )

  const updateProfile = useCallback(
    async (nextProfile) => {
      const updatedProfile = await updateUserProfile({
        name: nextProfile.fullName,
        phone: nextProfile.phone,
        address: nextProfile.address,
        city: nextProfile.city,
        state: nextProfile.state,
        pincode: nextProfile.pinCode,
      })
      const mappedProfile = mapUser(updatedProfile)
      setProfile(mappedProfile)
      return mappedProfile
    },
    [],
  )

  const value = useMemo(
    () => ({
      profile,
      requests,
      stats,
      notifications,
      notificationPagination,
      unreadNotificationCount,
      notificationsLoading,
      notificationsError,
      refreshNotifications,
      markNotificationRead,
      markAllNotificationsRead,
      deleteNotification,
      loading,
      error,
      refresh,
      addRequest,
      cancelRequest,
      updateProfile,
    }),
    [
      profile,
      requests,
      stats,
      loading,
      error,
      refresh,
      addRequest,
      cancelRequest,
      updateProfile,
      notifications,
      notificationPagination,
      unreadNotificationCount,
      notificationsLoading,
      notificationsError,
      refreshNotifications,
      markNotificationRead,
      markAllNotificationsRead,
      deleteNotification,
    ],
  )

  return (
    <UserDemoContext.Provider value={value}>
      {children}
    </UserDemoContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUserDemo() {
  const context = useContext(UserDemoContext)
  if (!context) {
    throw new Error('useUserDemo must be used within a UserDemoProvider.')
  }
  return context
}
