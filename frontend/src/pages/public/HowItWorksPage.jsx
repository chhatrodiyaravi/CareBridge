import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import {
  requestSteps,
  volunteerSteps,
} from '../../data/howItWorksPageData.js'
import { imageAssets } from '../../data/imageAssets.js'
import AssistanceExamplesSection from './components/how-it-works/AssistanceExamplesSection.jsx'
import FrequentlyAskedQuestionsSection from './components/how-it-works/FrequentlyAskedQuestionsSection.jsx'
import HowItWorksCtaSection from './components/how-it-works/HowItWorksCtaSection.jsx'
import HowItWorksHeroSection from './components/how-it-works/HowItWorksHeroSection.jsx'
import JourneyChoiceSection from './components/how-it-works/JourneyChoiceSection.jsx'
import OverviewStepsSection from './components/how-it-works/OverviewStepsSection.jsx'
import ProcessTimelineSection from './components/how-it-works/ProcessTimelineSection.jsx'
import RequestLifecycleSection from './components/how-it-works/RequestLifecycleSection.jsx'
import SafetyTrustSection from './components/how-it-works/SafetyTrustSection.jsx'

function HowItWorksPage() {
  return (
    <PublicSiteLayout>
      <HowItWorksHeroSection />
      <OverviewStepsSection />
      <JourneyChoiceSection />
      <ProcessTimelineSection
        description="Explore the user-side flow from choosing a request type to reviewing its demo status."
        id="requesting-help"
        image={imageAssets.about.hero}
        imageAlt="Community members spending time together outdoors"
        steps={requestSteps}
        title="Getting the Help You Need"
      />
      <ProcessTimelineSection
        description="Explore how volunteers can review and update demo requests; no real tasks are assigned."
        id="volunteering"
        image={imageAssets.about.story}
        imageAlt="Volunteers gathering together in a community activity"
        steps={volunteerSteps}
        title="Become Someone's Helping Hand"
        tone="volunteer"
      />
      <AssistanceExamplesSection />
      <RequestLifecycleSection />
      <SafetyTrustSection />
      <FrequentlyAskedQuestionsSection />
      <HowItWorksCtaSection />
    </PublicSiteLayout>
  )
}

export default HowItWorksPage
