import { createElement } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { services } from '../../../../data/servicesPageData.js'

function ServiceCategoriesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="services-heading"
            title="How Can We Support You?"
            description="Choose a service to find out how a nearby volunteer may be able to help."
          />
        </Reveal>
        <div className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.04}>
              <Card
                as="article"
                id={service.id}
                interactive
                padding="none"
                className="group flex h-full flex-col overflow-hidden"
              >
                <div className="overflow-hidden bg-soft-green">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width="900"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <span className="inline-flex size-12 items-center justify-center rounded-control bg-soft-green text-primary">
                    {createElement(service.icon, {
                      size: 22,
                      'aria-hidden': true,
                    })}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-main-text">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-secondary-text">
                    {service.description}
                  </p>
                  <Link
                    to={`/auth/request-help?category=${service.requestCategory}`}
                    aria-label={`Request help with ${service.title}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Request Help
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCategoriesSection
