import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import AssistanceSection from './components/AssistanceSection.jsx'
import FinalCtaSection from './components/FinalCtaSection.jsx'
import HeroSection from './components/HeroSection.jsx'
import HowItWorksSection from './components/HowItWorksSection.jsx'
import ImpactSection from './components/ImpactSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import VolunteerCtaSection from './components/VolunteerCtaSection.jsx'

function HomePage() {
  return (
    <PublicSiteLayout>
      <HeroSection />
      <ImpactSection />
      <AssistanceSection />
      <HowItWorksSection />
      <VolunteerCtaSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </PublicSiteLayout>
  )
}

export default HomePage
