import Card from '../../../../components/ui/Card.jsx'
import Reveal from '../../../../components/common/Reveal.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'
import { assistanceExamples } from '../../../../data/howItWorksPageData.js'

function AssistanceExamplesSection() {
  return (
    <section
      aria-labelledby="assistance-examples-heading"
      className="bg-white px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            className="mb-9"
            description="These are illustrative examples, not testimonials or guarantees of volunteer availability."
            id="assistance-examples-heading"
            title="Small Acts of Kindness, Real-Life Impact"
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {assistanceExamples.map((example, index) => (
            <Reveal delay={index * 0.06} key={example.title}>
              <Card
                as="article"
                className="group h-full overflow-hidden"
                interactive
                padding="none"
              >
                <div className="overflow-hidden bg-soft-green">
                  <img
                    alt={example.imageAlt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    decoding="async"
                    height="675"
                    loading="lazy"
                    src={example.image}
                    width="900"
                    data-image-reveal
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-main-text">
                    {example.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-secondary-text">
                    {example.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AssistanceExamplesSection
