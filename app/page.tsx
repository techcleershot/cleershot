import Navigation from "@/components/ui/navigation";
import Hero from "@/components/sections/hero";
import BrandTicker from "@/components/sections/brand-ticker";
import Testimonials from "@/components/sections/testimonials";
import WaysOfEngaging from "@/components/sections/ways-of-engaging";
import EnhancedAcademy from "@/components/sections/enhanced-academy";
import ThingsWeLove from "@/components/sections/things-we-love";
import OurPartners from "@/components/sections/our-partners";
import OurPartnersNew from "@/components/sections/our-partners-new";
import Resources from "@/components/sections/resources";
import AboutUs from "@/components/sections/about-us";
import SimpleContactForm from "@/components/sections/simple-contact-form";
import EnhancedCareers from "@/components/sections/enhanced-careers";
import Footer from "@/components/sections/footer";
import SimpleCaseStudies from "@/components/sections/simple-case-studies";
import { FeatureWrapper } from "@/components/feature-wrapper";

export default function Page() {
  return (
    <div className="min-h-screen text-foreground" style={{ background: 'var(--background-solid)' }}>
      <Navigation />
      <main>
        <FeatureWrapper feature="HERO_SECTION">
          <Hero />
        </FeatureWrapper>

        <FeatureWrapper feature="STATS">
          <BrandTicker />
        </FeatureWrapper>

        <FeatureWrapper feature="ENHANCED_ACADEMY">
          <EnhancedAcademy />
        </FeatureWrapper>

        {/* <FeatureWrapper feature="CASE_STUDIES">
          <SimpleCaseStudies />
          </FeatureWrapper> */}

        <FeatureWrapper feature="SERVICES">
          <WaysOfEngaging />
        </FeatureWrapper>

          <FeatureWrapper feature="TESTIMONIALS">
            <Testimonials />
          </FeatureWrapper>

        {/* <ROICalculator /> */}
        {/* <ThingsWeLove /> */}
        {/* <OurPartners /> */}
        {/* <OurPartnersNew /> */}
        <Resources />
        <AboutUs />

        <FeatureWrapper feature="CONTACT_FORM">
          <SimpleContactForm />
        </FeatureWrapper>

        <FeatureWrapper feature="CAREER_FORM">
          <EnhancedCareers />
        </FeatureWrapper>
      </main>
      <Footer />
    </div>

  )
}
