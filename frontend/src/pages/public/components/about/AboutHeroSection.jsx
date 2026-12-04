import { ChevronRight } from 'lucide-react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Badge } from '../../../../components/ui/index.js'
import { imageAssets } from '../../../../data/imageAssets.js'

function AboutHeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const duration = shouldReduceMotion ? 0 : 0.5
  const textVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delayChildren: shouldReduceMotion ? 0 : 0.03,
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      aria-labelledby="about-heading"
      className="overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <Motion.div
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <div className="max-w-2xl">
            <Motion.nav
              aria-label="Breadcrumb"
              className="mb-7"
              variants={itemVariants}
            >
              <ol className="flex items-center gap-2 text-sm text-secondary-text">
                <li>
                  <Link
                    to="/"
                    className="rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={15} />
                </li>
                <li aria-current="page" className="font-medium text-main-text">
                  About Us
                </li>
              </ol>
            </Motion.nav>
            <Motion.div variants={itemVariants}>
              <Badge variant="primary">ABOUT CAREBRIDGE</Badge>
            </Motion.div>
            <Motion.h1
              id="about-heading"
              variants={itemVariants}
              className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-main-text sm:text-5xl"
            >
              Connecting People Through the Power of Helping.
            </Motion.h1>
            <Motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg sm:leading-8"
            >
              CareBridge brings people together by connecting individuals who
              need everyday assistance with volunteers who are willing to make
              a difference.
            </Motion.p>
          </div>
        </Motion.div>

        <Motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            scale: shouldReduceMotion ? 1 : 0.96,
          }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            delay: shouldReduceMotion ? 0 : 0.12,
          }}
          className="mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="relative px-2 py-2 sm:px-8">
            <Motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 0.22,
              }}
              className="absolute -right-2 -top-2 size-36 rounded-full bg-soft-green sm:size-48"
            />
            <Motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 0.34,
              }}
              className="absolute -bottom-2 left-0 size-16 rounded-full bg-primary/10"
            />
            <Motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
              className="relative overflow-hidden rounded-panel shadow-card"
            >
              <img
                src={imageAssets.about.hero}
                alt="A group of people walking together outdoors, representing community connection"
                width="640"
                height="480"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </Motion.div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default AboutHeroSection
