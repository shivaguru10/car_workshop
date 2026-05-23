import { AboutSection } from "@/components/sections/AboutSection";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { ContactPreview } from "@/components/sections/ContactPreview";
import { FAQSection } from "@/components/sections/FAQSection";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { HeroSection } from "@/components/sections/HeroSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PremiumCarsSection } from "@/components/sections/PremiumCarsSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { WorkProcess } from "@/components/sections/WorkProcess";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ServicesOverview />
      <AboutSection />
      <WhyChooseUs />
      <PremiumCarsSection />
      <PackagesSection />
      <GalleryPreview />
      <WorkProcess />
      <Testimonials />
      <BookingCTA />
      <ContactPreview />
      <FAQSection />
    </>
  );
}
