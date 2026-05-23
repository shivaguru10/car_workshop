import type { Metadata } from "next";
import Image from "next/image";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PremiumCarsSection } from "@/components/sections/PremiumCarsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Premium Car Care",
  description:
    "Premium car care in Chennai for BMW, Audi, Mercedes-Benz, Volvo, Jaguar, Volkswagen, Skoda, Jeep and more with transparent approval-first service.",
  openGraph: {
    title: "Premium Car Care in Chennai",
    description: "Careful premium vehicle handling, detailing, repair planning, and customer-approved service at Prime Auto Works.",
    url: "/premium-car-care",
  },
};

export default function PremiumCarCarePage() {
  return (
    <>
      <section className="section-y border-b border-white/10 bg-radial-red">
        <Container className="grid gap-8 md:grid-cols-2 md:items-center">
          <SectionHeader
            eyebrow="Premium Car Care"
            title="Detail-focused handling for premium and enthusiast-owned cars"
            description="From inspections to paint-safe cleaning and detailed updates, every step is designed around clear approval and careful execution."
          />
          <Image alt="Premium car care workshop" className="aspect-[4/3] rounded-2xl border border-white/10 object-cover shadow-premium" height={620} src="/images/hero-car.png" width={780} />
        </Container>
      </section>
      <PremiumCarsSection />
      <PackagesSection />
      <WhyChooseUs />
      <BookingCTA />
    </>
  );
}
