import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { packages } from "@/data/packages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function PackagesSection() {
  return (
    <section className="section-y">
      <Container>
        <SectionHeader
          eyebrow="Service Packages"
          title="Simple packages that are easy to update as the workshop grows"
          description="Prices can be added later. For now, each package is scoped around the expected service depth."
        />
        <div className="mt-7 grid gap-4 lg:grid-cols-4">
          {packages.map((item) => (
            <Card className={cn("relative overflow-hidden", item.highlight && "border-brand-red/50 bg-brand-red/10")} key={item.name}>
              {item.highlight ? <div className="absolute right-3 top-3 rounded-full bg-brand-red px-3 py-1 text-[0.65rem] font-black uppercase text-white">Popular</div> : null}
              <h3 className="pr-16 text-[1.05rem] font-bold leading-tight text-white">{item.name}</h3>
              <p className="mt-2 text-[0.88rem] leading-6 text-zinc-300">{item.summary}</p>
              <p className="mt-4 text-[0.72rem] font-bold uppercase text-red-200">{item.idealFor}</p>
              <ul className="mt-4 grid gap-2 text-[0.88rem] leading-6 text-zinc-400">
                {item.features.map((feature) => (
                  <li className="flex gap-2" key={feature}>
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-red" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-6 w-full"
                href={buildWhatsAppUrl(`Hi Prime Auto Works, I want to know more about the ${item.name}.`)}
                rel="noopener noreferrer"
                target="_blank"
                variant={item.highlight ? "primary" : "secondary"}
              >
                Enquire Package
              </Button>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
