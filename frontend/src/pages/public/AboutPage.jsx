import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import AboutCtaSection from './components/about/AboutCtaSection.jsx'
import AboutHeroSection from './components/about/AboutHeroSection.jsx'
import CommunityGallerySection from './components/about/CommunityGallerySection.jsx'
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
      <CommunityGallerySection />
      <AboutCtaSection />
    </PublicSiteLayout>
  )
}

export default AboutPage
