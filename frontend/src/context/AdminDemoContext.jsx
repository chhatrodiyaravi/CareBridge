import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useDemoSession } from './DemoSessionContext.jsx'
import {
  approveVolunteer as approveVolunteerApi,
  getAdminDashboard,
  getAdminProfile,
  listAdminUsers,
  listAdminVolunteers,
  rejectVolunteer as rejectVolunteerApi,
  setAdminUserStatus,
} from '../services/adminService.js'
import {
  cancelAdminRequest,
  listAdminRequests,
  rejectAdminRequest,
} from '../services/requestService.js'
import { listAllPages } from '../services/paginatedService.js'
import { mapRequest, mapUser, mapVolunteer } from '../utils/apiMappers.js'
import useNotificationData from '../hooks/useNotificationData.js'

const AdminDemoContext = createContext(null)
const statusColors = {
  Pending: 'var(--cb-accent)',
  Accepted: 'var(--cb-secondary)',
  'In Progress': 'var(--cb-primary)',
  Completed: 'var(--cb-positive)',
  Cancelled: 'var(--cb-border)',
  Rejected: 'var(--cb-border)',
}

export function AdminDemoProvider({ children }) {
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
  } = useNotificationData(role === 'admin' ? role : null)
  const [profile, setProfile] = useState(null)
  const [users, setUsers] = useState([])
  const [volunteers, setVolunteers] = useState([])
  const [requests, setRequests] = useState([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVolunteers: 0,
    totalRequests: 0,
    completedRequests: 0,
    pendingRequests: 0,
    activeTasks: 0,
  })
  const [requestStatusDistribution, setRequestStatusDistribution] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    if (role !== 'admin') return
    setLoading(true)
    setError('')
    try {
      const [adminProfile, dashboard, userResults, volunteerResults, requestResults] =
        await Promise.all([
          getAdminProfile(),
          getAdminDashboard(),
          listAllPages(listAdminUsers, 'users'),
          listAllPages(listAdminVolunteers, 'volunteers'),
          listAllPages(listAdminRequests, 'requests'),
        ])
      const mappedUsers = userResults.items.map(mapUser)
      const mappedVolunteers = volunteerResults.items.map(mapVolunteer)
      const mappedRequests = requestResults.items.map(mapRequest)
      const requestCounts = dashboard.requests
      const distribution = [
        ['Pending', requestCounts.pending],
        ['Accepted', requestCounts.accepted],
        ['In Progress', requestCounts.inProgress],
        ['Completed', requestCounts.completed],
        ['Cancelled', requestCounts.cancelled],
        ['Rejected', requestCounts.rejected],
      ]
        .filter(([, value]) => value > 0)
        .map(([name, value]) => ({
          name,
          value,
          color: statusColors[name],
        }))

      setProfile(mapUser(adminProfile))
      setUsers(mappedUsers)
      setVolunteers(mappedVolunteers)
      setRequests(mappedRequests)
      setRequestStatusDistribution(distribution)
      setStats({
        totalUsers: userResults.pagination.total,
        totalVolunteers: volunteerResults.pagination.total,
        totalRequests: requestCounts.total,
        completedRequests: requestCounts.completed,
        pendingRequests: requestCounts.pending,
        activeTasks: requestCounts.accepted + requestCounts.inProgress,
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
      if (role === 'admin') {
        refresh()
      } else {
        setProfile(null)
        setUsers([])
        setVolunteers([])
        setRequests([])
        setError('')
        setLoading(false)
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [role, refresh])

  const setUserStatus = useCallback(
    async (userId, status) => {
      const accountStatus = status === 'Suspended' ? 'suspended' : 'active'
      const updated = await setAdminUserStatus(userId, accountStatus)
      const mappedUser = mapUser(updated)
      setUsers((current) =>
        current.map((user) =>
          user.id === userId ? mappedUser : user,
        ),
      )
      setVolunteers((current) =>
        current.map((volunteer) =>
          volunteer.userId === userId
            ? {
                ...volunteer,
                accountStatus: mappedUser.status,
                user: mappedUser,
              }
            : volunteer,
        ),
      )
      return mappedUser
    },
    [],
  )

  const setVolunteerStatus = useCallback(
    (volunteerId, status) => {
      const volunteer = volunteers.find((item) => item.id === volunteerId)
      if (!volunteer?.userId) {
        throw new Error('Volunteer account is not available.')
      }
      return setUserStatus(volunteer.userId, status)
    },
    [volunteers, setUserStatus],
  )

  const approveVolunteer = useCallback(async (volunteerId) => {
    const updated = mapVolunteer(await approveVolunteerApi(volunteerId))
    setVolunteers((current) =>
      current.map((item) => (item.id === volunteerId ? updated : item)),
    )
    return updated
  }, [])

  const rejectVolunteer = useCallback(async (volunteerId, reason) => {
    const updated = mapVolunteer(
      await rejectVolunteerApi(volunteerId, reason),
    )
    setVolunteers((current) =>
      current.map((item) => (item.id === volunteerId ? updated : item)),
    )
    return updated
  }, [])

  const updateRequest = useCallback(async (action, requestId, reason = '') => {
    const updated = mapRequest(await action(requestId, reason))
    setRequests((current) =>
      current.map((request) =>
        request.id === requestId ? updated : request,
      ),
    )
    return updated
  }, [])

  const cancelRequest = useCallback(
    (requestId, reason) =>
      updateRequest(cancelAdminRequest, requestId, reason),
    [updateRequest],
  )
  const rejectRequest = useCallback(
    (requestId, reason) =>
      updateRequest(rejectAdminRequest, requestId, reason),
    [updateRequest],
  )

  const volunteerTaskStats = useMemo(
    () =>
      Object.fromEntries(
        volunteers.map((volunteer) => {
          const tasks = requests.filter(
            (request) => request.volunteerId === volunteer.userId,
          )
          return [
            volunteer.id,
            {
              completedTasks: tasks.filter(
                (task) => task.status === 'Completed',
              ).length,
              activeTasks: tasks.filter((task) =>
                ['Accepted', 'In Progress'].includes(task.status),
              ).length,
            },
          ]
        }),
      ),
    [volunteers, requests],
  )

  const value = useMemo(
    () => ({
      profile,
      users,
      volunteers,
      requests,
      reports: [],
      activities: [],
      notifications,
      notificationPagination,
      unreadNotificationCount,
      notificationsLoading,
      notificationsError,
      refreshNotifications,
      markNotificationRead,
      markAllNotificationsRead,
      deleteNotification,
      stats,
      requestStatusDistribution,
      volunteerTaskStats,
      loading,
      error,
      refresh,
      setUserStatus,
      setVolunteerStatus,
      approveVolunteer,
      rejectVolunteer,
      cancelRequest,
      rejectRequest,
    }),
    [
      profile,
      users,
      volunteers,
      requests,
      stats,
      requestStatusDistribution,
      volunteerTaskStats,
      loading,
      error,
      refresh,
      setUserStatus,
      setVolunteerStatus,
      approveVolunteer,
      rejectVolunteer,
      cancelRequest,
      rejectRequest,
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
    <AdminDemoContext.Provider value={value}>
      {children}
    </AdminDemoContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdminDemo() {
  const context = useContext(AdminDemoContext)
  if (!context) {
    throw new Error('useAdminDemo must be used within an AdminDemoProvider.')
  }
  return context
}
