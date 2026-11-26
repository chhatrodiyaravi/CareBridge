import { Badge, Card } from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { impactStats } from '../../../data/homePageData.js'

function ImpactSection() {
  return (
    <section
      id="about"
      aria-labelledby="impact-heading"
      className="scroll-mt-24 border-y border-border bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="impact-heading"
                className="text-xl font-semibold text-main-text sm:text-2xl"
              >
                A little help goes a long way
              </h2>
              <p className="mt-1 text-sm text-secondary-text">
                Community support grows one thoughtful act at a time.
              </p>
            </div>
            <Badge variant="outline">Illustrative sample data</Badge>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {impactStats.map((stat) => (
              <Card
                key={stat.label}
                padding="sm"
                className="border-transparent bg-background shadow-none sm:p-5"
              >
                <p className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-secondary-text">{stat.label}</p>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-xs text-secondary-text">
            Sample figures for design purposes; replace with verified platform
            metrics.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default ImpactSection
