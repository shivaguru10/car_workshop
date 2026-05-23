import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const serviceLinks = services.slice(0, 6);

  return (
    <footer className="border-t border-white/10 bg-black/40">
      <Container className="py-9 md:py-12">
        <div className="grid gap-8 md:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-black">
                <Image alt="" className="object-cover" fill sizes="44px" src="/images/logo-prime-auto-works.png" />
              </span>
              <span className="font-bold text-white">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
              Premium multi-brand car service, detailing, repairs, and workshop care for Chennai drivers.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Quick Links</h2>
            <div className="mt-3 grid gap-2">
              {navigation.map((item) => (
                <Link className="text-sm text-zinc-400 transition hover:text-white" href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <div className="mt-3 grid gap-2">
              {serviceLinks.map((service) => (
                <Link className="text-sm text-zinc-400 transition hover:text-white" href={service.href} key={service.title}>
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <div className="mt-3 grid gap-2 text-sm text-zinc-400">
              <a className="transition hover:text-white" href={`tel:${siteConfig.contact.phone}`}>
                {siteConfig.contact.phoneDisplay}
              </a>
              <a className="transition hover:text-white" href={buildWhatsAppUrl()} rel="noopener noreferrer" target="_blank">
                WhatsApp Booking
              </a>
              <a className="transition hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
              <span>{siteConfig.contact.address}</span>
              <span>{siteConfig.contact.hours}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright {new Date().getFullYear()} Prime Auto Works. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>YouTube</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
