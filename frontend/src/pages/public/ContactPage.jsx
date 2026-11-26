import PublicSiteLayout from '../../layouts/PublicSiteLayout.jsx'
import ContactCtaSection from './components/contact/ContactCtaSection.jsx'
import ContactFaqSection from './components/contact/ContactFaqSection.jsx'
import ContactFormSection from './components/contact/ContactFormSection.jsx'
import ContactHeroSection from './components/contact/ContactHeroSection.jsx'
import ContactInformationSection from './components/contact/ContactInformationSection.jsx'
import WhyContactCareBridgeSection from './components/contact/WhyContactCareBridgeSection.jsx'

function ContactPage() {
  return (
    <PublicSiteLayout>
      <ContactHeroSection />
      <ContactInformationSection />
      <ContactFormSection />
      <WhyContactCareBridgeSection />
      <ContactFaqSection />
      <ContactCtaSection />
    </PublicSiteLayout>
  )
}

export default ContactPage
