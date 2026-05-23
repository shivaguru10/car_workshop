import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const trustBadges = ["Premium Car Experience", "Transparent Estimate", "Pickup & Drop Available"];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <Image
        alt="Premium black car inside a luxury workshop"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fill
        priority
        sizes="100vw"
        src="/images/hero-car.png"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.82)_33%,rgba(0,0,0,0.35)_68%,rgba(0,0,0,0.42)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_24%_30%,rgba(220,38,38,0.22),transparent_22rem)]" />
      <Container className="flex min-h-[500px] items-center py-9 sm:min-h-[560px] md:min-h-[640px] md:py-14">
        <div className="max-w-[45rem]">
          <p className="eyebrow-line">Prime Auto Works - Chennai</p>
          <h1 className="display-title mt-4">
            Premium Car Service & Repairs in Chennai
          </h1>
          <p className="body-copy mt-4 max-w-xl">
            From water wash and general service to diagnostics, detailing, and complex repairs - we deliver clean,
            transparent, premium car care for every drive.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={buildWhatsAppUrl()} rel="noopener noreferrer" target="_blank">
              Book on WhatsApp
            </Button>
            <Button href="/services" variant="secondary">
              View Services
            </Button>
          </div>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {trustBadges.map((badge) => (
              <div className="rounded-xl border border-white/10 bg-white/[0.065] px-3 py-2.5 text-[0.78rem] font-bold text-zinc-100 backdrop-blur" key={badge}>
                {badge}
              </div>
            ))}
          </div>
          <div className="mt-5 grid max-w-xl gap-2 rounded-2xl border border-white/10 bg-black/40 p-2.5 backdrop-blur sm:grid-cols-3">
            {[
              ["8+", "service categories"],
              ["12", "brands handled"],
              ["0", "work without approval"],
            ].map(([value, label]) => (
              <div className="rounded-xl bg-white/[0.045] px-3 py-2.5" key={label}>
                <div className="text-xl font-black text-white md:text-2xl">{value}</div>
                <div className="text-[0.72rem] font-medium text-zinc-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
