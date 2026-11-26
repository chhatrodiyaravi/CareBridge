import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

function ServicesCtaSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-primary-dark sm:text-3xl lg:text-4xl">
          Ready to Make a Difference?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-secondary-text">
          Ask for the support you need or become someone else&apos;s helping
          hand.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            as={Link}
            to="/auth/request-help"
            size="lg"
            className="w-full sm:w-auto"
          >
            Request Assistance
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button
            as={Link}
            to="/auth/register?role=volunteer"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            Become a Volunteer
          </Button>
        </div>
      </Reveal>
    </section>
  )
}

export default ServicesCtaSection
