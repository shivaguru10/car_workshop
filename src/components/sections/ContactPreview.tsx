import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactPreview() {
  return (
    <section className="section-y bg-black/25">
      <Container className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Contact & Location"
            title="Visit or book your Chennai car service slot"
            description="This location area is a polished placeholder for a future Google Maps embed and direction link."
          />
          <div className="mt-5 grid gap-2.5 text-[0.92rem] text-zinc-300">
            <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phoneDisplay}</a>
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
            <span>{siteConfig.contact.address}</span>
            <span>{siteConfig.contact.hours}</span>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={buildWhatsAppUrl()} rel="noopener noreferrer" target="_blank">
              WhatsApp Us
            </Button>
            <Button href="https://maps.google.com/?q=Chennai%20Tamil%20Nadu" rel="noopener noreferrer" target="_blank" variant="secondary">
              Get Directions
            </Button>
          </div>
        </div>
        <div className="relative flex min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-surface-gradient p-5 text-center md:min-h-[300px]">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.16),transparent_42%),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:auto,42px_42px,42px_42px]" />
          <div className="relative m-auto">
            <p className="text-[0.8rem] font-bold uppercase text-red-200">Google map placeholder</p>
            <p className="mt-3 max-w-md text-[0.88rem] leading-6 text-zinc-400">
              Replace this block with the exact workshop map embed when the permanent address is finalized.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
