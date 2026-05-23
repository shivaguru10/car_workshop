"use client";

import { useState } from "react";
import Link from "next/link";
import { navigation } from "@/config/navigation";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-white"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span className="sr-only">Menu</span>
        <span className="space-y-1.5">
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
        </span>
      </button>

      {open ? (
        <div
          className="absolute left-3 right-3 top-[4.25rem] z-50 rounded-2xl border border-white/10 bg-zinc-950/98 p-3 shadow-premium backdrop-blur"
          id="mobile-menu"
        >
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {navigation.map((item) => (
              <Link
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/8 hover:text-white"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button
            className="mt-3 w-full"
            href={buildWhatsAppUrl()}
            rel="noopener noreferrer"
            target="_blank"
          >
            Book Appointment
          </Button>
        </div>
      ) : null}
    </div>
  );
}
