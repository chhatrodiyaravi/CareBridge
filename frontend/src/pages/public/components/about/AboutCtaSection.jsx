import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'

function AboutCtaSection() {
  return (
    <section className="bg-soft-green px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-primary-dark sm:text-3xl lg:text-4xl">
          Be Part of Something Meaningful.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-main-text/80">
          Whether you need assistance or want to help someone, CareBridge
          gives you a way to connect with your community.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            as={Link}
            to="/auth/request-help"
            size="lg"
            className="w-full sm:w-auto"
          >
            Request Help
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

export default AboutCtaSection
