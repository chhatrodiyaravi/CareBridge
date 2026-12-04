import { ShieldCheck } from 'lucide-react'
import { safetyGuidelines } from '../../../../data/howItWorksPageData.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function SafetyTrustSection() {
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-8"
            description="Small acts of support work best when everyone looks out for one another."
            title="Helping Each Other, Responsibly"
          />
        </Reveal>
        <Card className="overflow-hidden" padding="none">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-primary p-6 text-white sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-control bg-white/15">
                <ShieldCheck aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">
                A few helpful reminders
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-white/85">
                CareBridge is intended for practical, everyday community
                assistance. It is not an emergency-response or medical-treatment
                service.
              </p>
            </div>
            <ul className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
              {safetyGuidelines.map((guideline) => {
                const Icon = guideline.icon

                return (
                  <li className="flex items-start gap-3" key={guideline.title}>
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-green text-primary">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="font-medium text-main-text">
                        {guideline.title}
                      </h4>
                      <p className="mt-1 text-sm leading-5 text-secondary-text">
                        {guideline.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </Card>
        <p className="mt-5 text-sm leading-6 text-secondary-text">
          The Contact form is demo-only and does not send messages; there is no
          dedicated in-app concern-reporting channel in this demo. For urgent
          safety concerns, contact appropriate local services.
        </p>
      </div>
    </section>
  )
}

export default SafetyTrustSection
