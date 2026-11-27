import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import { adminActivity as initialActivity } from '../data/admin/adminActivity.js'
import {
  adminPlatformTotals,
  requestStatusTotals,
} from '../data/admin/adminDashboardData.js'
import { adminNotifications as initialNotifications } from '../data/admin/adminNotifications.js'
import { adminProfile as initialProfile } from '../data/admin/adminProfile.js'
import { adminReports as initialReports } from '../data/admin/adminReports.js'
import { adminRequests as initialRequests } from '../data/admin/adminRequests.js'
import { adminUsers as initialUsers } from '../data/admin/adminUsers.js'
import { adminVolunteers as initialVolunteers } from '../data/admin/adminVolunteers.js'
import {
  canTransitionReport,
  canTransitionRequest,
} from '../utils/adminWorkflow.js'
import { getTodayDateInputValue } from '../utils/dateFormatting.js'
import { useSharedRequests } from './SharedRequestContext.jsx'

const AdminDemoContext = createContext(null)
const activeRequestStatuses = ['Accepted', 'In Progress']
const initialActiveTasks = initialRequests.filter((request) =>
  activeRequestStatuses.includes(request.status),
).length
const initialCompletedRequests = initialRequests.filter(
  (request) => request.status === 'Completed',
).length
const initialPendingRequests = initialRequests.filter(
  (request) => request.status === 'Pending',
).length
const initialUnresolvedReports = initialReports.filter(
  (report) => report.status !== 'Resolved',
).length

function countActiveTasks(requests) {
  return requests.filter((request) =>
    activeRequestStatuses.includes(request.status),
  ).length
}

function countByStatus(records, status) {
  return records.filter((record) => record.status === status).length
}

export function AdminDemoProvider({ children }) {
  const [profile, setProfile] = useState(initialProfile)
  const [users, setUsers] = useState(initialUsers)
  const usersRef = useRef(initialUsers)
  const [volunteers, setVolunteers] = useState(initialVolunteers)
  const volunteersRef = useRef(initialVolunteers)
  const [localRequests, setLocalRequests] = useState(initialRequests)
  const requestsRef = useRef(initialRequests)
  const {
    requests: sharedRequests,
    updateRequest: updateSharedRequest,
  } = useSharedRequests()
  const requests = useMemo(
    () => [...sharedRequests, ...localRequests],
    [sharedRequests, localRequests],
  )
  const [reports, setReports] = useState(initialReports)
  const reportsRef = useRef(initialReports)
  const [activities, setActivities] = useState(initialActivity)
  const [notifications, setNotifications] = useState(initialNotifications)
  const recordCounter = useRef(6000)

  const addActivity = useCallback((type, title, description, relatedId = '') => {
    recordCounter.current += 1
    const activity = {
      id: `ACT-${recordCounter.current}`,
      type,
      title,
      description,
      relatedId,
      createdAt: new Date().toISOString(),
    }
    setActivities((current) => [activity, ...current])
  }, [])

  const setUserStatus = useCallback(
    (userId, status) => {
      const user = usersRef.current.find((item) => item.id === userId)
      if (!user || user.status === status || !['Active', 'Suspended'].includes(status)) {
        return false
      }

      const nextUsers = usersRef.current.map((item) =>
        item.id === userId ? { ...item, status } : item,
      )
      usersRef.current = nextUsers
      setUsers(nextUsers)
      const verb = status === 'Suspended' ? 'suspended' : 'activated'
      addActivity(
        `user-${verb}`,
        `User account ${verb}`,
        `${user.fullName}'s demo account was ${verb}.`,
        userId,
      )
      return true
    },
    [addActivity],
  )

  const setVolunteerStatus = useCallback(
    (volunteerId, status) => {
      const volunteer = volunteersRef.current.find(
        (item) => item.id === volunteerId,
      )
      if (
        !volunteer ||
        volunteer.status === status ||
        !['Active', 'Suspended'].includes(status)
      ) {
        return false
      }

      const nextVolunteers = volunteersRef.current.map((item) =>
        item.id === volunteerId ? { ...item, status } : item,
      )
      volunteersRef.current = nextVolunteers
      setVolunteers(nextVolunteers)
      const verb = status === 'Suspended' ? 'suspended' : 'activated'
      addActivity(
        `volunteer-${verb}`,
        `Volunteer account ${verb}`,
        `${volunteer.fullName}'s demo account was ${verb}.`,
        volunteerId,
      )
      return true
    },
    [addActivity],
  )

  const updateRequestStatus = useCallback(
    (requestId, nextStatus, volunteerId = null) => {
      const request =
        requestsRef.current.find((item) => item.id === requestId) ??
        sharedRequests.find((item) => item.id === requestId)
      if (!request || !canTransitionRequest(request.status, nextStatus)) {
        return false
      }

      let nextVolunteerId = request.volunteerId
      if (nextStatus === 'Accepted') {
        const volunteer = volunteersRef.current.find(
          (item) => item.id === volunteerId && item.status === 'Active',
        )
        if (!volunteer) {
          return false
        }
        nextVolunteerId = volunteer.id
      }

      const today = getTodayDateInputValue()
      const update = (item) =>
        canTransitionRequest(item.status, nextStatus)
          ? {
              ...item,
              status: nextStatus,
              volunteerId: nextVolunteerId,
              volunteer:
                nextStatus === 'Accepted'
                  ? {
                      name:
                        volunteersRef.current.find(
                          (item) => item.id === nextVolunteerId,
                        )?.fullName ?? 'Assigned volunteer',
                      contact: 'Contact details are not available in this demo.',
                      assignedDate: item.acceptedDate || today,
                    }
                  : item.volunteer,
              acceptedDate:
                nextStatus === 'Accepted'
                  ? item.acceptedDate || today
                  : item.acceptedDate,
              inProgressDate:
                nextStatus === 'In Progress'
                  ? item.inProgressDate || today
                  : item.inProgressDate,
              completedDate:
                nextStatus === 'Completed' ? today : item.completedDate,
            }
          : null
      if (requestsRef.current.some((item) => item.id === requestId)) {
        const nextRequests = requestsRef.current.map((item) =>
          item.id === requestId ? update(item) ?? item : item,
        )
        requestsRef.current = nextRequests
        setLocalRequests(nextRequests)
      } else if (!updateSharedRequest(requestId, update)) {
        return false
      }
      addActivity(
        `request-${nextStatus.toLowerCase().replaceAll(' ', '-')}`,
        `Request status changed to ${nextStatus}`,
        `${request.id} was updated from ${request.status} to ${nextStatus}.`,
        requestId,
      )
      return true
    },
    [addActivity, sharedRequests, updateSharedRequest, volunteersRef],
  )

  const cancelRequest = useCallback(
    (requestId) => updateRequestStatus(requestId, 'Cancelled'),
    [updateRequestStatus],
  )

  const addRequestNote = useCallback(
    (requestId, text) => {
      const request =
        requestsRef.current.find((item) => item.id === requestId) ??
        sharedRequests.find((item) => item.id === requestId)
      const note = text.trim()
      if (!request || !note) {
        return false
      }

      const addNote = (item) => ({
        ...item,
        internalNotes: [...(item.internalNotes ?? []), note],
      })
      if (requestsRef.current.some((item) => item.id === requestId)) {
        const nextRequests = requestsRef.current.map((item) =>
          item.id === requestId ? addNote(item) : item,
        )
        requestsRef.current = nextRequests
        setLocalRequests(nextRequests)
      } else if (!updateSharedRequest(requestId, addNote)) {
        return false
      }
      addActivity(
        'request-note-added',
        'Internal request note added',
        `An internal demo note was added to ${requestId}.`,
        requestId,
      )
      return true
    },
    [addActivity, sharedRequests, updateSharedRequest],
  )

  const updateReportStatus = useCallback(
    (reportId, nextStatus) => {
      const report = reportsRef.current.find((item) => item.id === reportId)
      if (!report || !canTransitionReport(report.status, nextStatus)) {
        return false
      }

      const nextReports = reportsRef.current.map((item) =>
        item.id === reportId ? { ...item, status: nextStatus } : item,
      )
      reportsRef.current = nextReports
      setReports(nextReports)
      const action = nextStatus === 'Resolved' ? 'resolved' : 'updated'
      addActivity(
        `report-${action}`,
        `Report ${action}`,
        `${reportId} was moved from ${report.status} to ${nextStatus}.`,
        reportId,
      )
      return true
    },
    [addActivity],
  )

  const addReportNote = useCallback(
    (reportId, text) => {
      const report = reportsRef.current.find((item) => item.id === reportId)
      const note = text.trim()
      if (!report || !note) {
        return false
      }

      const nextReports = reportsRef.current.map((item) =>
        item.id === reportId
          ? { ...item, internalNotes: [...item.internalNotes, note] }
          : item,
      )
      reportsRef.current = nextReports
      setReports(nextReports)
      addActivity(
        'report-note-added',
        'Internal report note added',
        `An internal demo note was added to ${reportId}.`,
        reportId,
      )
      return true
    },
    [addActivity],
  )

  const updateProfile = useCallback(
    (nextProfile) => {
      setProfile((current) => ({ ...current, ...nextProfile }))
      addActivity(
        'admin-profile-updated',
        'Admin profile updated',
        'The demo admin profile was updated.',
        profile.id,
      )
    },
    [addActivity, profile.id],
  )

  const markNotificationRead = useCallback((notificationId) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification,
      ),
    )
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.read ? notification : { ...notification, read: true },
      ),
    )
  }, [])

  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.read,
  ).length

  const stats = useMemo(
    () => ({
      totalUsers:
        adminPlatformTotals.totalUsers + users.length - initialUsers.length,
      totalVolunteers:
        adminPlatformTotals.totalVolunteers +
        volunteers.length -
        initialVolunteers.length,
      totalRequests:
        adminPlatformTotals.totalRequests +
        requests.length -
        initialRequests.length,
      completedRequests:
        adminPlatformTotals.completedRequests +
        countByStatus(requests, 'Completed') -
        initialCompletedRequests,
      pendingRequests:
        adminPlatformTotals.pendingRequests +
        countByStatus(requests, 'Pending') -
        initialPendingRequests,
      activeTasks:
        adminPlatformTotals.activeTasks +
        countActiveTasks(requests) -
        initialActiveTasks,
      openReports:
        adminPlatformTotals.openReports +
        reports.filter((report) => report.status !== 'Resolved').length -
        initialUnresolvedReports,
    }),
    [users, volunteers, requests, reports],
  )

  const requestStatusDistribution = useMemo(
    () =>
      requestStatusTotals.map((statusTotal) => ({
        ...statusTotal,
        value:
          statusTotal.value +
          countByStatus(requests, statusTotal.name) -
          countByStatus(initialRequests, statusTotal.name),
      })),
    [requests],
  )

  const volunteerTaskStats = useMemo(
    () =>
      Object.fromEntries(
        volunteers.map((volunteer) => {
          const initialVolunteerRequests = initialRequests.filter(
            (request) => request.volunteerId === volunteer.id,
          )
          const currentVolunteerRequests = requests.filter(
            (request) => request.volunteerId === volunteer.id,
          )
          const initialCompleted = countByStatus(
            initialVolunteerRequests,
            'Completed',
          )
          const currentCompleted = countByStatus(
            currentVolunteerRequests,
            'Completed',
          )
          return [
            volunteer.id,
            {
              completedTasks:
                volunteer.completedTasks + currentCompleted - initialCompleted,
              activeTasks:
                volunteer.activeTasks +
                countActiveTasks(currentVolunteerRequests) -
                countActiveTasks(initialVolunteerRequests),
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
      reports,
      activities,
      notifications,
      unreadNotificationCount,
      stats,
      requestStatusDistribution,
      volunteerTaskStats,
      setUserStatus,
      setVolunteerStatus,
      updateRequestStatus,
      cancelRequest,
      addRequestNote,
      updateReportStatus,
      addReportNote,
      updateProfile,
      markNotificationRead,
      markAllNotificationsRead,
    }),
    [
      profile,
      users,
      volunteers,
      requests,
      reports,
      activities,
      notifications,
      unreadNotificationCount,
      stats,
      requestStatusDistribution,
      volunteerTaskStats,
      setUserStatus,
      setVolunteerStatus,
      updateRequestStatus,
      cancelRequest,
      addRequestNote,
      updateReportStatus,
      addReportNote,
      updateProfile,
      markNotificationRead,
      markAllNotificationsRead,
    ],
  )

  return (
    <AdminDemoContext.Provider value={value}>
      {children}
    </AdminDemoContext.Provider>
  )
}

// Keep the hook separate from the provider for React Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
export function useAdminDemo() {
  const context = useContext(AdminDemoContext)
  if (!context) {
    throw new Error('useAdminDemo must be used within an AdminDemoProvider.')
  }
  return context
}
