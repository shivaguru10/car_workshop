import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="section-y bg-black/25">
      <Container>
        <SectionHeader
          eyebrow="Customer Notes"
          title="Realistic feedback tone for a service-focused workshop"
          description="Placeholder testimonials are written to sound useful and believable until real customer reviews are added."
        />
        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((item) => (
            <Card key={`${item.name}-${item.vehicle}`}>
              <p className="text-[0.9rem] leading-6 text-zinc-300">"{item.quote}"</p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[0.92rem] font-bold text-white">{item.name}</p>
                <p className="text-xs text-zinc-500">{item.vehicle}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
