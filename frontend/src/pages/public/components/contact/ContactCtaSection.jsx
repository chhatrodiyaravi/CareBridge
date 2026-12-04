import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../../../components/ui/Button.jsx'
import Reveal from '../../../../components/common/Reveal.jsx'

function ContactCtaSection() {
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
      <Reveal className="mx-auto max-w-5xl rounded-card bg-soft-green px-6 py-10 text-center sm:px-10 sm:py-12">
        <p className="text-sm font-semibold tracking-wide text-primary">
          CAREBRIDGE COMMUNITY
        </p>
        <h2 className="mx-auto mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Together, We Can Make a Difference
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-secondary-text sm:text-base">
          Whether you need a helping hand or want to offer one, CareBridge
          welcomes you.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/auth/request-help" size="lg">
            Request Help
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
          <Button
            as={Link}
            to="/auth/register?role=volunteer"
            size="lg"
            variant="outline"
          >
            Become a Volunteer
          </Button>
        </div>
      </Reveal>
    </section>
  )
}

export default ContactCtaSection
