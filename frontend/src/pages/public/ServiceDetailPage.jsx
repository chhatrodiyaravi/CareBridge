import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getServiceBySlug } from '../../services/serviceService.js'
import { mapService } from '../../utils/apiMappers.js'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'

function ServiceDetailPage() {
  const { slug } = useParams()
  const { role } = useDemoSession()
  const navigate = useNavigate()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadService = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setService(mapService(await getServiceBySlug(slug)))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [slug])

  useEffect(() => {
    const timer = window.setTimeout(loadService, 0)
    return () => window.clearTimeout(timer)
  }, [loadService])

  const requestPath = service
    ? `/user/requests/new?service=${encodeURIComponent(service.id)}`
    : '/login?role=user'

  function requestService() {
    if (role === 'user') {
      navigate(requestPath)
      return
    }
    if (role === 'volunteer' || role === 'admin') {
      navigate(role === 'admin' ? '/admin/dashboard' : '/volunteer/dashboard')
      return
    }
    navigate(
      `/login?role=user&returnTo=${encodeURIComponent(requestPath)}`,
    )
  }

  return (
    <PublicSiteLayout>
      <main className="mx-auto min-h-[50vh] max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Button
          as={Link}
          className="mb-6"
          to="/services"
          variant="outline"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          All services
        </Button>
        <ApiState error={error} loading={loading} onRetry={loadService} />
        {!loading && !error && service && (
          <Card className="overflow-hidden p-0" padding="none">
            {service.imageUrl && (
              <img
                alt={service.title}
                className="max-h-[28rem] w-full object-cover"
                src={service.imageUrl}
              />
            )}
            <div className="p-6 sm:p-9">
              <p className="text-sm font-medium text-primary">
                {service.categoryLabel}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-main-text">
                {service.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-secondary-text">
                {service.description}
              </p>
              {service.requirements?.length > 0 && (
                <section className="mt-8">
                  <h2 className="font-semibold text-main-text">
                    Before requesting
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-secondary-text">
                    {service.requirements.map((requirement) => (
                      <li key={requirement}>{requirement}</li>
                    ))}
                  </ul>
                </section>
              )}
              <Button className="mt-8" onClick={requestService} size="lg">
                Request this service
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}
      </main>
    </PublicSiteLayout>
  )
}

export default ServiceDetailPage
