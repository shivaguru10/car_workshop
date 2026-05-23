import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { premiumBrands } from "@/data/brands";

export function PremiumCarsSection() {
  return (
    <section className="section-y relative overflow-hidden bg-surface-gradient">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.16),transparent_24rem)] lg:block" />
      <Container className="relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <SectionHeader
          eyebrow="Premium Car Experience"
          title="Experienced with luxury and popular multi-brand vehicles"
          description="We use text-based brand references only. No official brand logos are used. Inspection notes and customer approval come before repair work begins."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {premiumBrands.map((brand) => (
            <Badge className="justify-center rounded-2xl bg-black/35 py-3 text-center text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" key={brand}>
              {brand}
            </Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}
