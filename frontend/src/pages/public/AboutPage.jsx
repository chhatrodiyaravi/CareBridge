import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import AboutCtaSection from './components/about/AboutCtaSection.jsx'
import AboutHeroSection from './components/about/AboutHeroSection.jsx'
import CoreValuesSection from './components/about/CoreValuesSection.jsx'
import DifferenceSection from './components/about/DifferenceSection.jsx'
import MissionVisionSection from './components/about/MissionVisionSection.jsx'
import OurStorySection from './components/about/OurStorySection.jsx'

function AboutPage() {
  return (
    <PublicSiteLayout>
      <AboutHeroSection />
      <OurStorySection />
      <MissionVisionSection />
      <CoreValuesSection />
      <DifferenceSection />
      <AboutCtaSection />
    </PublicSiteLayout>
  )
}

export default AboutPage
