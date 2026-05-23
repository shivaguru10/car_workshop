import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-dark/85 backdrop-blur-xl">
      <Container className="relative flex h-15 items-center justify-between gap-4 py-2 md:h-18 md:py-3">
        <Link aria-label="Prime Auto Works home" className="flex min-w-0 items-center gap-3" href="/">
          <span className="relative h-10 w-10 flex-none overflow-hidden rounded-xl border border-white/10 bg-black shadow-glow md:h-11 md:w-11">
            <Image alt="" className="object-cover" fill sizes="44px" src="/images/logo-prime-auto-works.png" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-white md:text-base">{siteConfig.name}</span>
            <span className="block text-[0.68rem] font-medium text-zinc-400 md:text-xs">Chennai, Tamil Nadu</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 md:flex">
          {navigation.map((item) => (
            <Link
              className="rounded-full px-3 py-2 text-[0.88rem] font-bold text-zinc-300 transition hover:bg-white/8 hover:text-white lg:px-4"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={buildWhatsAppUrl()} rel="noopener noreferrer" target="_blank">
            Book Appointment
          </Button>
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
