import { Card, SectionHeading } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'

function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="testimonials-heading"
            title="Kindness Makes a Difference"
            description="Feedback from the CareBridge community will be shared here when review services are available."
          />
        </Reveal>
        <Reveal delay={0.06}>
          <Card className="mt-8 text-center" padding="lg">
            <p className="text-sm leading-6 text-secondary-text">
              Reviews and ratings are not yet supported by the backend. No
              testimonials are displayed until verified community feedback can
              be retrieved.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default TestimonialsSection
