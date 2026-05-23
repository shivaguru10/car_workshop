import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

const reasons = [
  "Experienced Mechanics",
  "Transparent Diagnosis",
  "Photo & Video Updates",
  "Quality Spare Parts",
  "Clean Workshop Process",
  "Pickup & Drop Support",
];

export function WhyChooseUs() {
  return (
    <section className="section-y">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Why Choose Us"
          title="A premium process without confusing workshop jargon"
          description="We keep the experience direct: inspect, explain, approve, execute, check, and deliver."
        />
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card key={reason}>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-red/30 bg-brand-red/10 text-[0.72rem] font-black text-red-100">
                0{index + 1}
              </div>
              <h3 className="mt-3 text-[1rem] font-bold text-white">{reason}</h3>
              <p className="mt-2 text-[0.88rem] leading-6 text-zinc-400">
                Practical service support designed to keep your car, time, and budget clearly understood.
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
