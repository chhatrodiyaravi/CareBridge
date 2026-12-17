import { Card, SectionHeading } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'

function ImpactSection() {
  return (
    <section
      id="about"
      aria-labelledby="impact-heading"
      className="scroll-mt-24 border-y border-border bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <Reveal>
          <SectionHeading
            id="impact-heading"
            title="A little help goes a long way"
            description="Community support grows one thoughtful act at a time."
          />
          <Card className="mt-7 bg-background text-center shadow-none" padding="lg">
            <p className="text-sm leading-6 text-secondary-text">
              Verified community impact metrics are not available yet. CareBridge
              connects people requesting practical help with volunteers in their
              community.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default ImpactSection
