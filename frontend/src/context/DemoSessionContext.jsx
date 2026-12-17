import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { getCurrentUser, login, logout, registerAccount } from '../services/authService.js'
import { ApiError } from '../services/api.js'

const DemoSessionContext = createContext(null)

export function DemoSessionProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const role = user?.role || null

  const refreshSession = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setUser(await getCurrentUser())
    } catch (requestError) {
      if (requestError.status === 401) {
        setUser(null)
      } else {
        setError(requestError.message)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(refreshSession, 0)
    return () => window.clearTimeout(timer)
  }, [refreshSession])

  useEffect(() => {
    function handleSessionExpired() {
      setUser(null)
    }

    window.addEventListener('carebridge:session-expired', handleSessionExpired)
    return () =>
      window.removeEventListener(
        'carebridge:session-expired',
        handleSessionExpired,
      )
  }, [])

  const signIn = useCallback(async (credentials) => {
    const authenticatedUser = await login(credentials)
    setError('')
    setUser(authenticatedUser)
    return authenticatedUser
  }, [])

  const register = useCallback(async (account) => {
    await registerAccount(account)
    const authenticatedUser = await login({
      email: account.email,
      password: account.password,
    })
    setError('')
    setUser(authenticatedUser)
    return authenticatedUser
  }, [])

  const signOut = useCallback(async () => {
    try {
      await logout()
      setUser(null)
      setError('')
    } catch (requestError) {
      if (requestError instanceof ApiError && requestError.status === 401) {
        setUser(null)
        return
      }
      throw requestError
    }
  }, [])
  const value = useMemo(
    () => ({
      user,
      role,
      loading,
      error,
      refreshSession,
      signIn,
      register,
      signOut,
    }),
    [user, role, loading, error, refreshSession, signIn, register, signOut],
  )

  return (
    <DemoSessionContext.Provider value={value}>
      {children}
    </DemoSessionContext.Provider>
  )
}

// Keep the hook separate from the provider for React Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
export function useDemoSession() {
  const context = useContext(DemoSessionContext)
  if (!context) {
    throw new Error('useDemoSession must be used within a DemoSessionProvider.')
  }
  return context
}
