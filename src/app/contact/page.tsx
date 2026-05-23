import type { Metadata } from "next";
import { BookingForm } from "@/components/forms/BookingForm";
import { ContactPreview } from "@/components/sections/ContactPreview";
import { FAQSection } from "@/components/sections/FAQSection";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Book a car service appointment with Prime Auto Works in Chennai. Contact by phone, WhatsApp, email, or booking form.",
  openGraph: {
    title: "Contact Prime Auto Works",
    description: "Book car service, detailing, AC, electrical, denting, painting, tyre, and battery work in Chennai.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="section-y border-b border-white/10 bg-radial-red">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeader
            eyebrow="Contact / Booking"
            title="Tell us what your car needs"
            description="The form is frontend-only for now and structured for backend or API integration later. The WhatsApp button can send your entered details immediately."
          />
          <BookingForm />
        </Container>
      </section>
      <ContactPreview />
      <FAQSection />
    </>
  );
}
