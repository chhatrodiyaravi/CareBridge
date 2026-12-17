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
  acceptRequest as acceptRequestApi,
  completeRequest as completeRequestApi,
  listAssignedRequests,
  listAvailableRequests,
  releaseRequest as releaseRequestApi,
  startRequest as startRequestApi,
} from '../services/requestService.js'
import {
  getVolunteerDashboard,
  getVolunteerProfile,
  getVolunteerStatus,
  updateVolunteerProfile,
} from '../services/volunteerService.js'
import { mapRequest, mapVolunteer } from '../utils/apiMappers.js'

const VolunteerDemoContext = createContext(null)

export function VolunteerDemoProvider({ children }) {
  const { role } = useDemoSession()
  const [profile, setProfile] = useState(null)
  const [applicationStatus, setApplicationStatus] = useState('not_submitted')
  const [applicationDetails, setApplicationDetails] = useState(null)
  const [availableRequests, setAvailableRequests] = useState([])
  const [myTasks, setMyTasks] = useState([])
  const [stats, setStats] = useState({
    availableRequests: 0,
    activeTasks: 0,
    completedTasks: 0,
    totalHours: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    if (role !== 'volunteer') return
    setLoading(true)
    setError('')
    try {
      const status = await getVolunteerStatus()
      setApplicationStatus(status.applicationStatus)
      setApplicationDetails(status)

      if (status.applicationStatus !== 'approved') {
        setProfile(null)
        setAvailableRequests([])
        setMyTasks([])
        setStats({
          availableRequests: 0,
          activeTasks: 0,
          completedTasks: 0,
          totalHours: 0,
        })
        if (status.applicationStatus === 'not_submitted') {
          setError('')
        }
        return
      }

      const [profileResult, dashboard, available, assigned] = await Promise.all([
        getVolunteerProfile(),
        getVolunteerDashboard(),
        listAllPages(listAvailableRequests, 'requests'),
        listAllPages(listAssignedRequests, 'requests'),
      ])
      setProfile(mapVolunteer(profileResult))
      setAvailableRequests(available.items.map(mapRequest))
      setMyTasks(assigned.items.map(mapRequest))
      setStats({
        availableRequests: dashboard.availableRequests,
        activeTasks: dashboard.acceptedRequests + dashboard.inProgressRequests,
        completedTasks: dashboard.completedRequests,
        totalHours: null,
      })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [role])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (role === 'volunteer') {
        refresh()
      } else {
        setProfile(null)
        setAvailableRequests([])
        setMyTasks([])
        setApplicationStatus('not_submitted')
        setError('')
        setLoading(false)
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [role, refresh])

  const runTaskAction = useCallback(
    async (action, requestId, reason) => {
      const updatedRequest = await action(requestId, reason)
      await refresh()
      return mapRequest(updatedRequest)
    },
    [refresh],
  )

  const acceptRequest = useCallback(
    (requestId) => runTaskAction(acceptRequestApi, requestId),
    [runTaskAction],
  )
  const startTask = useCallback(
    (requestId) => runTaskAction(startRequestApi, requestId),
    [runTaskAction],
  )
  const completeTask = useCallback(
    (requestId) => runTaskAction(completeRequestApi, requestId),
    [runTaskAction],
  )
  const releaseTask = useCallback(
    (requestId, reason = '') =>
      runTaskAction(releaseRequestApi, requestId, reason),
    [runTaskAction],
  )

  const updateProfile = useCallback(
    async (nextProfile) => {
      const updated = await updateVolunteerProfile({
        bio: nextProfile.introduction,
        skills: nextProfile.categories,
        availability: nextProfile.availabilityData,
        serviceLocation: {
          city: nextProfile.city,
          state: nextProfile.state,
          pincode: nextProfile.pinCode,
        },
      })
      const mapped = mapVolunteer(updated)
      setProfile(mapped)
      return mapped
    },
    [],
  )

  const requests = useMemo(
    () => [...availableRequests, ...myTasks],
    [availableRequests, myTasks],
  )
  const value = useMemo(
    () => ({
      profile,
      applicationStatus,
      applicationDetails,
      requests,
      availableRequests,
      myTasks,
      notifications: [],
      activity: [],
      stats,
      unreadNotificationCount: 0,
      loading,
      error,
      refresh,
      acceptRequest,
      startTask,
      completeTask,
      releaseTask,
      updateProfile,
    }),
    [
      profile,
      applicationStatus,
      applicationDetails,
      requests,
      availableRequests,
      myTasks,
      stats,
      loading,
      error,
      refresh,
      acceptRequest,
      startTask,
      completeTask,
      releaseTask,
      updateProfile,
    ],
  )

  return (
    <VolunteerDemoContext.Provider value={value}>
      {children}
    </VolunteerDemoContext.Provider>
  )
}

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
