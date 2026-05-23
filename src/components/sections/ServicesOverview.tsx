import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export function ServicesOverview() {
  return (
    <section className="section-y" id="services">
      <Container>
        <SectionHeader
          eyebrow="Workshop Services"
          title="Multi-brand service care, from quick wash to detailed repair"
          description="Choose exactly what your vehicle needs today. Every service is inspection-led and easy to revise later from the central data files."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
