import { Container } from "@/components/layout/Container";

const metrics = [
  { value: "8+", label: "Workshop service categories" },
  { value: "12", label: "Premium and popular brands handled" },
  { value: "100%", label: "Work starts after approval" },
];

export function TrustBadges() {
  return (
    <section className="relative -mt-7 z-10 pb-6 md:-mt-10 md:pb-8">
      <Container>
        <div className="grid gap-2 rounded-2xl border border-white/10 bg-zinc-950/80 p-2.5 shadow-premium backdrop-blur-xl sm:grid-cols-3 md:p-3">
          {metrics.map((metric) => (
            <div className="rounded-xl bg-black/25 px-4 py-3" key={metric.label}>
              <div className="text-xl font-black text-white md:text-2xl">{metric.value}</div>
              <div className="mt-1 text-[0.76rem] font-medium text-zinc-400 md:text-[0.86rem]">{metric.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
