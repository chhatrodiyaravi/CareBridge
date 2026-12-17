import { createElement } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import ApiState from '../../../../components/common/ApiState.jsx'
import { useServices } from '../../../../context/ServiceContext.jsx'

function ServiceCategoriesSection() {
  const { services, loading, error, refresh } = useServices()

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <SectionHeading
            id="services-heading"
            title="How Can We Support You?"
            description="Choose a service to find out how a nearby volunteer may be able to help."
          />
        </Reveal>
        <ApiState className="mt-8" error={error} loading={loading} onRetry={refresh} />
        {!loading && !error && services.length === 0 && (
          <Card className="mt-8 text-center" padding="lg">
            <h3 className="font-semibold text-main-text">No services available</h3>
            <p className="mt-2 text-sm text-secondary-text">
              Please check back later for community assistance services.
            </p>
          </Card>
        )}
        {!loading && !error && services.length > 0 && (
        <div className="mt-8 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:mt-9 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal className="h-full" key={service.id} delay={index * 0.04}>
              <Card
                as="article"
                id={service.id}
                interactive
                padding="none"
                className="group flex h-full items-center gap-4 p-3 sm:p-4"
              >
                <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-control bg-soft-green">
                  {service.imageUrl ? (
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      data-image-reveal
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <span className="flex h-full items-center justify-center text-primary">
                      {createElement(service.icon, {
                        size: 28,
                        'aria-hidden': true,
                      })}
                    </span>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                      {createElement(service.icon, {
                        size: 18,
                        'aria-hidden': true,
                      })}
                    </span>
                    <h3 className="text-base font-semibold leading-snug text-main-text">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-5 text-secondary-text">
                    {service.shortDescription}
                  </p>
                  <Link
                    to={`/services/${encodeURIComponent(service.slug)}`}
                    aria-label={`Request help with ${service.title}`}
                    className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Request Help
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        )}
      </div>
    </section>
  )
}

export default ServiceCategoriesSection
