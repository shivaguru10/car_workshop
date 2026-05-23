import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/process";

export function WorkProcess() {
  return (
    <section className="section-y">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Work Process"
          title="Clear steps from booking to delivery"
          description="The process is compact on mobile and expands into a scan-friendly timeline on larger screens."
        />
        <div className="mt-7 grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {processSteps.map((item) => (
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-3.5" key={item.step}>
              <div className="text-[0.78rem] font-black text-red-200">{item.step}</div>
              <h3 className="mt-2.5 text-[0.94rem] font-bold leading-tight text-white">{item.title}</h3>
              <p className="mt-2 text-[0.84rem] leading-6 text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
