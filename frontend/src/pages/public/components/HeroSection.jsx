import { Link } from 'react-router-dom'
import {
  ArrowRight,
  HeartHandshake,
  ShoppingBasket,
} from 'lucide-react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Badge, Button, Card } from '../../../components/ui/index.js'
import { imageAssets } from '../../../data/imageAssets.js'

function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const duration = shouldReduceMotion ? 0 : 0.5
  const copyVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: [0.22, 1, 0.36, 1] },
    },
  }
  const buttonGroupVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  }

  return (
    <section
      id="home"
      className="scroll-mt-24 overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <Motion.div
          initial="hidden"
          animate="visible"
          variants={copyVariants}
        >
          <div className="max-w-2xl">
            <Motion.div variants={itemVariants}>
              <Badge variant="primary">Neighbors helping neighbors</Badge>
            </Motion.div>
            <Motion.h1
              variants={itemVariants}
              className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-main-text sm:text-5xl lg:text-6xl"
            >
              Small Acts of Kindness. Big Changes in Lives.
            </Motion.h1>
            <Motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-7 text-secondary-text sm:text-lg sm:leading-8"
            >
              CareBridge connects people who need a helping hand with
              volunteers who care. Together, we make everyday life easier and
              communities stronger.
            </Motion.p>
            <Motion.div
              variants={buttonGroupVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Motion.div variants={itemVariants}>
                <Button
                  as={Link}
                  to="/auth/request-help"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Request Help
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </Motion.div>
              <Motion.div variants={itemVariants}>
                <Button
                  as={Link}
                  to="/auth/register?role=volunteer"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Become a Volunteer
                </Button>
              </Motion.div>
            </Motion.div>
            <Motion.p
              variants={itemVariants}
              className="mt-4 text-sm text-secondary-text"
            >
              Practical support, built around the people who live nearby.
            </Motion.p>
          </div>
        </Motion.div>

        <Motion.div
          initial={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 0.96,
          }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.75,
            delay: shouldReduceMotion ? 0 : 0.12,
          }}
          className="mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="relative px-2 pb-14 sm:px-8 sm:pb-12">
            <Motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -6, 0] }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 5,
                repeat: shouldReduceMotion ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-0 top-0 size-48 rounded-full bg-soft-green sm:size-64"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-panel shadow-card">
              <Motion.img
                src={imageAssets.home.hero}
                alt="A volunteer taking part in a community support event"
                width="1200"
                height="900"
                className="h-full w-full object-cover"
                fetchPriority="high"
                decoding="async"
                initial={{ scale: shouldReduceMotion ? 1 : 1.04 }}
                animate={{ scale: 1 }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
              />
            </div>
            <Motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration,
                delay: shouldReduceMotion ? 0 : 0.45,
              }}
              className="absolute bottom-1 left-0 right-0 max-w-sm sm:bottom-0 sm:left-0"
            >
              <Card>
                <div className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                    <ShoppingBasket size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <Badge variant="primary">Example request</Badge>
                    <p className="mt-2 font-semibold text-main-text">
                      Grocery pickup
                    </p>
                    <p className="mt-1 text-sm text-secondary-text">
                      A neighbor is ready to lend a hand.
                    </p>
                  </div>
                  <HeartHandshake
                    size={19}
                    aria-hidden="true"
                    className="ml-auto mt-1 shrink-0 text-primary"
                  />
                </div>
              </Card>
            </Motion.div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default HeroSection
