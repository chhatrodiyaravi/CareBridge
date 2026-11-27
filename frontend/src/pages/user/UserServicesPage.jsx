import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { userServiceCategories } from '../../data/user/serviceCategories.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function UserServicesPage() {
  const [search, setSearch] = useState('')
  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) {
      return userServiceCategories
    }

    return userServiceCategories.filter((category) =>
      `${category.title} ${category.description}`.toLowerCase().includes(query),
    )
  }, [search])

  return (
    <DashboardPageContent>
      <section>
        <SectionHeading
          title="Find the Right Assistance"
          description="Browse available categories and choose the kind of everyday support you need."
        />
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
        {filteredCategories.map((category) => {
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
                {category.description}
              </p>
              <Button
                as={Link}
                className="mt-6 w-full"
                to={`/user/requests/new?category=${encodeURIComponent(category.requestCategory)}`}
                variant="outline"
              >
                Request this service
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Card>
          )
        })}
      </section>
      {filteredCategories.length === 0 && (
        <Card className="text-center" padding="lg">
          <h2 className="font-semibold text-main-text">No categories found</h2>
          <p className="mt-2 text-sm text-secondary-text">
            Try a different search term.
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
