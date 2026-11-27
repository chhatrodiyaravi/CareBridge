import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { userNotifications as initialNotifications } from '../data/user/userNotifications.js'
import { userProfile as initialProfile } from '../data/user/userProfile.js'
import { userRequests as initialRequests } from '../data/user/userRequests.js'
import { userServiceCategories } from '../data/user/serviceCategories.js'
import { useSharedRequests } from './SharedRequestContext.jsx'

const UserDemoContext = createContext(null)

function getLocalDate() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function createRequestId(requests) {
  const latestNumber = requests.reduce((latest, request) => {
    const requestNumber = Number(request.id.replace('CB-', ''))
    return Number.isNaN(requestNumber) ? latest : Math.max(latest, requestNumber)
  }, 1000)

  return `CB-${String(latestNumber + 1).padStart(4, '0')}`
}

export function UserDemoProvider({ children }) {
  const [profile, setProfile] = useState(initialProfile)
  const [localRequests, setLocalRequests] = useState(initialRequests)
  const [notifications, setNotifications] = useState(initialNotifications)
  const {
    requests: sharedRequests,
    addRequest: addSharedRequest,
    updateRequest: updateSharedRequest,
  } = useSharedRequests()
  const requests = useMemo(
    () => [...sharedRequests, ...localRequests],
    [sharedRequests, localRequests],
  )

  const stats = useMemo(
    () => ({
      totalRequests: requests.length,
      pendingRequests: requests.filter(
        (request) => request.status === 'Pending',
      ).length,
      acceptedRequests: requests.filter(
        (request) =>
          request.status === 'Accepted' || request.status === 'In Progress',
      ).length,
      completedRequests: requests.filter(
        (request) => request.status === 'Completed',
      ).length,
    }),
    [requests],
  )

  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.read,
  ).length

  const addRequest = useCallback(
    (formValues) => {
      const selectedCategory = userServiceCategories.find(
        (category) => category.requestCategory === formValues.categoryId,
      )
      const requestId = createRequestId(requests)
      const requestDate = getLocalDate()
      const newRequest = {
        id: requestId,
        title: formValues.title.trim(),
        categoryId: formValues.categoryId,
        category: selectedCategory?.title ?? formValues.categoryId,
        submissionDate: requestDate,
        preferredDate: formValues.preferredDate,
        preferredTime: formValues.preferredTime,
        status: 'Pending',
        description: formValues.description.trim(),
        address: formValues.address.trim(),
        city: formValues.city.trim(),
        state: formValues.state.trim(),
        pinCode: formValues.pinCode.trim(),
        additionalNotes: formValues.additionalNotes.trim(),
        volunteer: null,
        acceptedDate: null,
        inProgressDate: null,
        completedDate: null,
        requesterId: 'demo-user-ravi',
        requesterName: profile.fullName,
        area: formValues.city.trim(),
        postedDate: requestDate,
        hours: 0,
        internalNotes: [],
      }

      addSharedRequest(newRequest)
      setNotifications((currentNotifications) => [
        {
          id: `notice-${requestId}`,
          title: 'Request submitted',
          message: `Your ${newRequest.category.toLowerCase()} request has been submitted.`,
          createdAt: new Date().toISOString(),
          read: false,
          requestId,
          type: 'request',
        },
        ...currentNotifications,
      ])

      return newRequest
    },
    [addSharedRequest, profile.fullName, requests],
  )

  const cancelRequest = useCallback(
    (requestId) => {
      const localRequest = localRequests.find(
        (request) => request.id === requestId,
      )
      if (localRequest) {
        if (localRequest.status !== 'Pending') {
          return false
        }
        setLocalRequests((currentRequests) =>
          currentRequests.map((request) =>
            request.id === requestId
              ? { ...request, status: 'Cancelled' }
              : request,
          ),
        )
        return true
      }
      return updateSharedRequest(requestId, (request) =>
        request.status === 'Pending'
          ? { ...request, status: 'Cancelled' }
          : null,
      )
    },
    [localRequests, updateSharedRequest],
  )

  const markNotificationRead = useCallback((notificationId) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification,
      ),
    )
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.read ? notification : { ...notification, read: true },
      ),
    )
  }, [])

  const updateProfile = useCallback((nextProfile) => {
    setProfile({ ...nextProfile })
  }, [])

  const value = useMemo(
    () => ({
      profile,
      requests,
      notifications,
      stats,
      unreadNotificationCount,
      addRequest,
      cancelRequest,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
    }),
    [
      profile,
      requests,
      notifications,
      stats,
      unreadNotificationCount,
      addRequest,
      cancelRequest,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
    ],
  )

  return (
    <UserDemoContext.Provider value={value}>
      {children}
    </UserDemoContext.Provider>
  )
}

// Context hooks are exported separately from the provider to support Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
export function useUserDemo() {
  const context = useContext(UserDemoContext)

  if (!context) {
    throw new Error('useUserDemo must be used within a UserDemoProvider.')
  }

  return context
}
