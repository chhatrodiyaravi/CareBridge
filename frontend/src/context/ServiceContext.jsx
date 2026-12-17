import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { listAllPages } from '../services/paginatedService.js'
import { listServices } from '../services/serviceService.js'
import { mapService } from '../utils/apiMappers.js'

const ServiceContext = createContext(null)

export function ServiceProvider({ children }) {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const results = await listAllPages(listServices, 'services')
      setServices(results.items.map(mapService))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(refresh, 0)
    return () => window.clearTimeout(timer)
  }, [refresh])

  const value = useMemo(
    () => ({ services, loading, error, refresh }),
    [services, loading, error, refresh],
  )

  return (
    <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useServices() {
  const context = useContext(ServiceContext)
  if (!context) {
    throw new Error('useServices must be used within a ServiceProvider.')
  }
  return context
}
