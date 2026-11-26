import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import {
  requestSteps,
  volunteerSteps,
} from '../../data/howItWorksPageData.js'
import FrequentlyAskedQuestionsSection from './components/how-it-works/FrequentlyAskedQuestionsSection.jsx'
import HowItWorksCtaSection from './components/how-it-works/HowItWorksCtaSection.jsx'
import HowItWorksHeroSection from './components/how-it-works/HowItWorksHeroSection.jsx'
import JourneyChoiceSection from './components/how-it-works/JourneyChoiceSection.jsx'
import ProcessTimelineSection from './components/how-it-works/ProcessTimelineSection.jsx'
import RequestLifecycleSection from './components/how-it-works/RequestLifecycleSection.jsx'
import SafetyTrustSection from './components/how-it-works/SafetyTrustSection.jsx'

function HowItWorksPage() {
  return (
    <PublicSiteLayout>
      <HowItWorksHeroSection />
      <JourneyChoiceSection />
      <ProcessTimelineSection
        description="A clear path from choosing the support you need to receiving help."
        id="requesting-help"
        steps={requestSteps}
        title="Getting the Help You Need"
      />
      <ProcessTimelineSection
        description="Choose suitable requests and offer practical support at a pace that works for you."
        id="volunteering"
        steps={volunteerSteps}
        title="Become Someone's Helping Hand"
        tone="volunteer"
      />
      <RequestLifecycleSection />
      <SafetyTrustSection />
      <FrequentlyAskedQuestionsSection />
      <HowItWorksCtaSection />
    </PublicSiteLayout>
  )
}

export default HowItWorksPage
