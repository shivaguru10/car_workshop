import type { Metadata } from "next";
import Image from "next/image";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore water wash, general service, mechanical repairs, AC service, electrical work, denting, painting, detailing, battery and tyre services in Chennai.",
  openGraph: {
    title: "Prime Auto Works Services",
    description:
      "Multi-brand car workshop services in Chennai, including repairs, detailing, wash, AC, electrical, tyres and battery.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-y border-b border-white/10 bg-radial-red">
        <Container>
          <SectionHeader
            eyebrow="Services"
            title="Everything your car needs, handled through one clean workshop flow"
            description="Service descriptions are data-driven and ready for real pricing, timelines, and image updates later."
          />
        </Container>
      </section>
      <section className="section-y">
        <Container className="grid gap-5">
          {services.map((service) => (
            <article
              className="grid gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-premium md:grid-cols-[280px_1fr] md:items-center md:p-4"
              id={service.href.split("#")[1]}
              key={service.title}
            >
              <Image alt={service.title} className="aspect-[16/10] w-full rounded-2xl object-cover" height={360} src={service.image} width={520} />
              <div>
                <p className="text-xs font-bold text-red-200">{service.icon}</p>
                <h2 className="mt-2 text-xl font-bold text-white">{service.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-300 md:text-base md:leading-7">{service.description}</p>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <WorkProcess />
      <BookingCTA />
    </>
  );
}
