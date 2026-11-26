import { AlertTriangle, Check } from 'lucide-react'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { serviceGuidelines } from '../../../../data/servicesPageData.js'

function ServiceGuidelinesSection() {
  return (
    <section
      aria-labelledby="guidelines-heading"
      className="bg-soft-green"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="guidelines-heading"
            title="A Few Guidelines for Helping Safely"
            description="Thoughtful requests and respectful communication help create a better experience for everyone."
          />
        </Reveal>
        <Reveal delay={0.06}>
          <Card className="mt-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {serviceGuidelines.map((guideline) => (
                <li key={guideline} className="flex items-start gap-3">
                  <Check
                    size={18}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <span className="text-sm leading-6 text-main-text">
                    {guideline}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-3 rounded-control border border-accent/50 bg-accent/10 p-4">
              <AlertTriangle
                size={19}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-main-text"
              />
              <p className="text-sm leading-6 text-main-text">
                CareBridge does not provide emergency services or medical
                treatment. Contact your local emergency services or a
                qualified medical professional when urgent care is needed.
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default ServiceGuidelinesSection
