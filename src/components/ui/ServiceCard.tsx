import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      className="group premium-panel block overflow-hidden transition hover:-translate-y-1 hover:border-brand-red/40"
      href={service.href}
    >
      <div className="relative overflow-hidden">
        <Image
          alt={service.title}
          className="aspect-[16/10] w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
          height={360}
          src={service.image}
          width={560}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-red/30 bg-black/65 text-xs font-bold text-red-100 backdrop-blur">
          {service.icon}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-[1rem] font-bold leading-tight text-white">{service.title}</h3>
        <p className="mt-2 text-[0.88rem] leading-6 text-zinc-400">{service.description}</p>
        <span className="mt-3 inline-flex text-[0.86rem] font-bold text-red-200 transition group-hover:text-white">
          Learn more
        </span>
      </div>
    </Link>
  );
}
