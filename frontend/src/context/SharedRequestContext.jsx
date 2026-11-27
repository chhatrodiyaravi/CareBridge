import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'

const SharedRequestContext = createContext(null)

export function SharedRequestProvider({ children }) {
  const [requests, setRequests] = useState([])
  const requestsRef = useRef([])

  const addRequest = useCallback((request) => {
    if (requestsRef.current.some((item) => item.id === request.id)) {
      return false
    }
    const nextRequests = [request, ...requestsRef.current]
    requestsRef.current = nextRequests
    setRequests(nextRequests)
    return true
  }, [])

  const updateRequest = useCallback((requestId, update) => {
    const request = requestsRef.current.find((item) => item.id === requestId)
    if (!request) {
      return false
    }
    const updatedRequest = update(request)
    if (!updatedRequest) {
      return false
    }
    const nextRequests = requestsRef.current.map((item) =>
      item.id === requestId ? updatedRequest : item,
    )
    requestsRef.current = nextRequests
    setRequests(nextRequests)
    return true
  }, [])

  const value = useMemo(
    () => ({ requests, addRequest, updateRequest }),
    [requests, addRequest, updateRequest],
  )

  return (
    <SharedRequestContext.Provider value={value}>
      {children}
    </SharedRequestContext.Provider>
  )
}

// Keep the hook separate from the provider for React Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
export function useSharedRequests() {
  const context = useContext(SharedRequestContext)
  if (!context) {
    throw new Error(
      'useSharedRequests must be used within a SharedRequestProvider.',
    )
  }
  return context
}
