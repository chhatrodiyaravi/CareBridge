import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../../../../components/ui/Badge.jsx'
import Reveal from '../../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../../data/imageAssets.js'

function ContactHeroSection() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
        <Reveal className="max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-secondary-text">
              <li>
                <Link className="transition-colors hover:text-primary" to="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-medium text-main-text">
                Contact
              </li>
            </ol>
          </nav>
          <Badge variant="primary">GET IN TOUCH</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-main-text sm:text-5xl">
            Let&apos;s Connect and Make a Difference
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg">
            Have a question, need assistance, or want to learn more about
            CareBridge? We&apos;re here to help.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-xl">
          <img
            alt="Community volunteers joining hands before a group activity"
            className="community-photo aspect-[4/3] w-full rounded-card object-cover shadow-card"
            decoding="async"
            fetchPriority="high"
            height="900"
            src={imageAssets.contact}
            width="1200"
          />
        </Reveal>
      </div>
    </section>
  )
}

export default ContactHeroSection
