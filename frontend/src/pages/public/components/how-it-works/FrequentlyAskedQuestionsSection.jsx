import { useState, createElement } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { frequentlyAskedQuestions } from '../../../../data/howItWorksPageData.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import Card from '../../../../components/ui/Card.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'

function FrequentlyAskedQuestionsSection() {
  const [openQuestion, setOpenQuestion] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-white px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20"
      id="frequently-asked-questions"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            className="mb-8"
            description="A few helpful details about requesting support and volunteering."
            id="faq-heading"
            title="Frequently Asked Questions"
          />
        </Reveal>
        <div className="space-y-3">
          {frequentlyAskedQuestions.map((faq, index) => {
            const isOpen = openQuestion === index
            const questionId = `faq-question-${index + 1}`
            const answerId = `faq-answer-${index + 1}`
            const Chevron = isOpen ? ChevronUp : ChevronDown

            return (
              <Reveal delay={index * 0.025} key={faq.question}>
                <Card as="article" className="overflow-hidden" padding="none">
                  <h3>
                    <button
                      aria-controls={answerId}
                      aria-expanded={isOpen}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-4 text-left font-medium text-main-text transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-5"
                      id={questionId}
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : index)
                      }
                      type="button"
                    >
                      <span>{faq.question}</span>
                      <Chevron
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-primary"
                      />
                    </button>
                  </h3>
                  {createElement(
                    AnimatePresence,
                    { initial: false },
                    isOpen
                      ? createElement(motion.div, {
                          key: answerId,
                          id: answerId,
                          role: 'region',
                          'aria-labelledby': questionId,
                          className: 'overflow-hidden',
                          initial: { height: 0, opacity: 0 },
                          animate: { height: 'auto', opacity: 1 },
                          exit: { height: 0, opacity: 0 },
                          transition: {
                            duration: shouldReduceMotion ? 0 : 0.22,
                            ease: 'easeInOut',
                          },
                          children: (
                            <p className="border-t border-border px-4 py-4 text-sm leading-6 text-secondary-text sm:px-5">
                              {faq.answer}
                            </p>
                          ),
                        })
                      : null,
                  )}
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FrequentlyAskedQuestionsSection
