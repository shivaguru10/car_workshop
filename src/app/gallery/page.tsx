import type { Metadata } from "next";
import Image from "next/image";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Prime Auto Works gallery placeholders for water wash, interior cleaning, denting and painting, detailing, premium cars, and engine bay cleaning.",
  openGraph: {
    title: "Prime Auto Works Gallery",
    description: "Workshop gallery for multi-brand car service and detailing in Chennai.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="section-y border-b border-white/10 bg-radial-red">
        <Container>
          <SectionHeader
            eyebrow="Gallery"
            title="Service visuals prepared for real workshop photography"
            description="Use these cards for before and after stories, category filtering, and future customer proof."
          />
        </Container>
      </section>
      <section className="section-y">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]" key={item.title}>
                <Image alt={item.title} className="aspect-[4/3] w-full object-cover" height={520} src={item.image} width={680} />
                <div className="p-4">
                  <p className="text-xs font-bold uppercase text-red-200">{item.category}</p>
                  <h2 className="mt-2 text-base font-semibold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <BookingCTA />
    </>
  );
}
