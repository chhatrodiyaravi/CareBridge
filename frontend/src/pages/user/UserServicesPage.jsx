import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import { useServices } from '../../context/ServiceContext.jsx'

function UserServicesPage() {
  const [search, setSearch] = useState('')
  const { services, loading, error, refresh } = useServices()
  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) {
      return services
    }

    return services.filter((service) =>
      `${service.title} ${service.shortDescription} ${service.categoryLabel}`
        .toLowerCase()
        .includes(query),
    )
  }, [services, search])

  return (
    <DashboardPageContent>
      <section>
        <SectionHeading
          title="Find the Right Assistance"
          description="Browse available categories and choose the kind of everyday support you need."
        />
        <ApiState className="mt-5" error={error} loading={loading} onRetry={refresh} />
        <div className="relative mt-5 max-w-lg">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-secondary-text"
          />
          <Input
            aria-label="Search assistance categories"
            className="pl-10"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search assistance categories"
            type="search"
            value={search}
          />
        </div>
      </section>

      <section
        aria-label="Assistance categories"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {!loading && !error && filteredCategories.map((category) => {
          const Icon = category.icon
          return (
            <Card className="flex flex-col" key={category.id} padding="lg">
              <span className="flex size-12 items-center justify-center rounded-control bg-soft-green text-primary">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-main-text">
                {category.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-secondary-text">
                {category.shortDescription}
              </p>
              <Button
                as={Link}
                className="mt-6 w-full"
                to={`/user/requests/new?service=${encodeURIComponent(category.id)}`}
                variant="outline"
              >
                Request this service
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Card>
          )
        })}
      </section>
      {!loading && !error && filteredCategories.length === 0 && (
        <Card className="text-center" padding="lg">
          <h2 className="font-semibold text-main-text">
            {services.length === 0
              ? 'No services available'
              : 'No services found'}
          </h2>
          <p className="mt-2 text-sm text-secondary-text">
            {services.length === 0
              ? 'There are no services available at the moment.'
              : 'Try a different search term.'}
          </p>
        </Card>
      )}
      <p className="text-xs leading-5 text-secondary-text">
        Service availability depends on volunteers in your area. CareBridge is
        not an emergency-response or medical-treatment service.
      </p>
    </DashboardPageContent>
  )
}

export default UserServicesPage
