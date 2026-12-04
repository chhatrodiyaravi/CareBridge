import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import ServiceAudienceSection from './components/services/ServiceAudienceSection.jsx'
import ServiceCategoriesSection from './components/services/ServiceCategoriesSection.jsx'
import ServiceGuidelinesSection from './components/services/ServiceGuidelinesSection.jsx'
import WhyCareBridgeSection from './components/services/WhyCareBridgeSection.jsx'
import ServicesCtaSection from './components/services/ServicesCtaSection.jsx'
import ServicesHeroSection from './components/services/ServicesHeroSection.jsx'
import ServiceStepsSection from './components/services/ServiceStepsSection.jsx'

function ServicesPage() {
  return (
    <PublicSiteLayout>
      <ServicesHeroSection />
      <ServiceCategoriesSection />
      <ServiceStepsSection />
      <WhyCareBridgeSection />
      <ServiceAudienceSection />
      <ServiceGuidelinesSection />
      <ServicesCtaSection />
    </PublicSiteLayout>
  )
}

export default ServicesPage
