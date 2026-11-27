import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

const DemoSessionContext = createContext(null)

export function DemoSessionProvider({ children }) {
  const [role, setRole] = useState(null)

  const signIn = useCallback((nextRole) => {
    if (!['user', 'volunteer', 'admin'].includes(nextRole)) {
      return false
    }
    setRole(nextRole)
    return true
  }, [])

  const signOut = useCallback(() => setRole(null), [])
  const value = useMemo(() => ({ role, signIn, signOut }), [role, signIn, signOut])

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
