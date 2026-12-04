import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

function ServicesCtaSection() {
  return (
    <section className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal className="mx-auto max-w-5xl rounded-panel bg-primary px-6 py-12 text-center text-white shadow-card sm:px-10 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
          A Little Help Can Make a Big Difference
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90">
          Whether you need support or want to help someone, become part of the
          CareBridge community.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            as={Link}
            to="/auth/request-help"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            Request Help
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button
            as={Link}
            to="/auth/register?role=volunteer"
            variant="secondary"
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
