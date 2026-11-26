import { Quote } from 'lucide-react'
import {
  Avatar,
  Badge,
  Card,
  SectionHeading,
} from '../../../components/ui/index.js'
import Reveal from '../../../components/common/Reveal.jsx'
import { sampleTestimonials } from '../../../data/homePageData.js'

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
            description="A few fictional examples of the everyday support CareBridge is designed to make possible."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {sampleTestimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <Card as="article" className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="outline">Fictional example</Badge>
                  <Quote
                    size={21}
                    aria-hidden="true"
                    className="text-primary"
                  />
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-6 text-main-text">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <Avatar name={testimonial.name} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-main-text">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-secondary-text">
                      Sample testimonial
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-xs text-secondary-text">
          These are fictional sample testimonials, not genuine user reviews.
        </p>
      </div>
    </section>
  )
}

export default TestimonialsSection
