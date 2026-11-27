import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  availableRequests as initialRequests,
  initialVolunteerTasks,
} from '../data/volunteer/availableRequests.js'
import { volunteerProfile as initialProfile } from '../data/volunteer/volunteerProfile.js'
import { volunteerNotifications as initialNotifications } from '../data/volunteer/volunteerNotifications.js'
import { volunteerActivity as initialActivity } from '../data/volunteer/volunteerActivity.js'
import { getTodayDateInputValue } from '../utils/dateFormatting.js'
import { useSharedRequests } from './SharedRequestContext.jsx'

const VolunteerDemoContext = createContext(null)
const initialVolunteerRequests = [...initialRequests, ...initialVolunteerTasks]

export function VolunteerDemoProvider({ children }) {
  const [profile, setProfile] = useState(initialProfile)
  const [localRequests, setLocalRequests] = useState(initialVolunteerRequests)
  const requestsRef = useRef(initialVolunteerRequests)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [activity, setActivity] = useState(initialActivity)
  const {
    requests: sharedRequests,
    updateRequest: updateSharedRequest,
  } = useSharedRequests()
  const requests = useMemo(
    () => [...sharedRequests, ...localRequests],
    [sharedRequests, localRequests],
  )

  const availableRequests = useMemo(
    () =>
      requests.filter(
        (request) => request.status === 'Pending' && !request.volunteerId,
      ),
    [requests],
  )

  const myTasks = useMemo(
    () =>
      requests.filter(
        (request) =>
          request.volunteerId === profile.id &&
          ['Accepted', 'In Progress', 'Completed'].includes(request.status),
      ),
    [requests, profile.id],
  )

  const stats = useMemo(
    () => ({
      availableRequests: availableRequests.length,
      activeTasks: myTasks.filter(
        (task) => task.status === 'Accepted' || task.status === 'In Progress',
      ).length,
      completedTasks: myTasks.filter((task) => task.status === 'Completed')
        .length,
      totalHours: myTasks
        .filter((task) => task.status === 'Completed')
        .reduce((hours, task) => hours + (task.hours || 0), 0),
    }),
    [availableRequests, myTasks],
  )

  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.read,
  ).length

  const acceptRequest = useCallback(
    (requestId) => {
      const request =
        requestsRef.current.find((item) => item.id === requestId) ??
        sharedRequests.find((item) => item.id === requestId)
      if (!request || request.status !== 'Pending' || request.volunteerId) {
        return false
      }

      const acceptedDate = getTodayDateInputValue()
      const localRequest = requestsRef.current.some(
        (item) => item.id === requestId,
      )
      const acceptedRequest = (item) =>
        item.status === 'Pending' && !item.volunteerId
          ? {
              ...item,
              status: 'Accepted',
              volunteerId: profile.id,
              acceptedDate,
              volunteer: {
                name: profile.fullName,
                contact: 'Contact details are not available in this demo.',
                assignedDate: acceptedDate,
              },
            }
          : null
      if (localRequest) {
        const nextRequests = requestsRef.current.map((item) =>
          item.id === requestId ? acceptedRequest(item) ?? item : item,
        )
        requestsRef.current = nextRequests
        setLocalRequests(nextRequests)
      } else if (!updateSharedRequest(requestId, acceptedRequest)) {
        return false
      }
      setNotifications((current) => [
        {
          id: `accepted-${requestId}`,
          title: 'Request added to My Tasks',
          message: `You accepted ${request.title}. This is a demo update; no requester has been notified.`,
          createdAt: new Date().toISOString(),
          read: false,
          type: 'accepted',
          requestId,
        },
        ...current,
      ])
      setActivity((current) => [
        {
          id: `accepted-${requestId}`,
          title: `${request.category} request accepted`,
          description: `You accepted a request in ${request.area}, ${request.city}.`,
          date: acceptedDate,
          type: 'accepted',
        },
        ...current,
      ])
      return true
    },
    [profile.id, profile.fullName, sharedRequests, updateSharedRequest],
  )

  const startTask = useCallback(
    (requestId) => {
      const task =
        requestsRef.current.find((item) => item.id === requestId) ??
        sharedRequests.find((item) => item.id === requestId)
      if (
        !task ||
        task.volunteerId !== profile.id ||
        task.status !== 'Accepted'
      ) {
        return false
      }

      const date = getTodayDateInputValue()
      const start = (item) =>
        item.status === 'Accepted'
          ? { ...item, status: 'In Progress', inProgressDate: date }
          : null
      if (requestsRef.current.some((item) => item.id === requestId)) {
        const nextRequests = requestsRef.current.map((item) =>
          item.id === requestId ? start(item) ?? item : item,
        )
        requestsRef.current = nextRequests
        setLocalRequests(nextRequests)
      } else if (!updateSharedRequest(requestId, start)) {
        return false
      }
      setActivity((current) => [
        {
          id: `started-${requestId}`,
          title: `${task.category} task started`,
          description: `You started helping ${task.requesterName.split(' ')[0]}.`,
          date,
          type: 'progress',
        },
        ...current,
      ])
      return true
    },
    [profile.id, sharedRequests, updateSharedRequest],
  )

  const completeTask = useCallback(
    (requestId) => {
      const task =
        requestsRef.current.find((item) => item.id === requestId) ??
        sharedRequests.find((item) => item.id === requestId)
      if (
        !task ||
        task.volunteerId !== profile.id ||
        task.status !== 'In Progress'
      ) {
        return false
      }

      const date = getTodayDateInputValue()
      const complete = (item) =>
        item.status === 'In Progress'
          ? {
              ...item,
              status: 'Completed',
              completedDate: date,
              hours: item.hours || 3,
            }
          : null
      if (requestsRef.current.some((item) => item.id === requestId)) {
        const nextRequests = requestsRef.current.map((item) =>
          item.id === requestId ? complete(item) ?? item : item,
        )
        requestsRef.current = nextRequests
        setLocalRequests(nextRequests)
      } else if (!updateSharedRequest(requestId, complete)) {
        return false
      }
      setActivity((current) => [
        {
          id: `completed-${requestId}`,
          title: `${task.category} task completed`,
          description: `You completed a task for ${task.requesterName.split(' ')[0]}.`,
          date,
          type: 'completed',
        },
        ...current,
      ])
      setNotifications((current) => [
        {
          id: `completed-${requestId}`,
          title: 'Task marked as completed',
          message: `${task.title} is now marked complete in this demo.`,
          createdAt: new Date().toISOString(),
          read: false,
          type: 'completed',
          requestId,
        },
        ...current,
      ])
      return true
    },
    [profile.id, sharedRequests, updateSharedRequest],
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

  const updateProfile = useCallback((nextProfile) => {
    setProfile((current) => ({ ...current, ...nextProfile }))
  }, [])

  const value = useMemo(
    () => ({
      profile,
      requests,
      availableRequests,
      myTasks,
      notifications,
      activity,
      stats,
      unreadNotificationCount,
      acceptRequest,
      startTask,
      completeTask,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
    }),
    [
      profile,
      requests,
      availableRequests,
      myTasks,
      notifications,
      activity,
      stats,
      unreadNotificationCount,
      acceptRequest,
      startTask,
      completeTask,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
    ],
  )

  return (
    <VolunteerDemoContext.Provider value={value}>
      {children}
    </VolunteerDemoContext.Provider>
  )
}

// Keep the hook separate from the provider for React Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
export function useVolunteerDemo() {
  const context = useContext(VolunteerDemoContext)
  if (!context) {
    throw new Error(
      'useVolunteerDemo must be used within a VolunteerDemoProvider.',
    )
  }
  return context
}
