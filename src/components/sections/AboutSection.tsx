import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const features = [
  "Clear diagnosis before repair decisions",
  "Workshop process built for daily-use and premium cars",
  "Service updates through call or WhatsApp",
  "Careful handling for interiors, paint, trims, and electronics",
];

export function AboutSection() {
  return (
    <section className="section-y bg-black/25">
      <Container className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-premium">
          <Image
            alt="Prime Auto Works service bay placeholder"
            className="aspect-[4/3] w-full object-cover"
            height={720}
            src="/images/workshop.png"
            width={900}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-black/65 p-3 backdrop-blur">
            <p className="text-[0.72rem] font-black uppercase text-red-200">Clean bay standard</p>
            <p className="mt-1.5 text-[0.86rem] leading-5 text-zinc-200">Inspection-led service with customer approval before repair work.</p>
          </div>
        </div>
        <div>
          <SectionHeader
            eyebrow="About Prime Auto Works"
            title="A Chennai workshop built around clean communication and careful service"
            description="Prime Auto Works is a Tamil Nadu-based multi-brand car service center focused on practical diagnosis, transparent estimates, and a polished delivery experience."
          />
          <div className="mt-6 grid gap-3">
            {features.map((feature) => (
            <div className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3 text-[0.9rem] leading-6 text-zinc-300" key={feature}>
                <span className="mt-1 h-2 w-2 flex-none rounded-full bg-brand-red" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
