import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { galleryItems } from "@/data/gallery";

interface GalleryPreviewProps {
  limit?: number;
}

export function GalleryPreview({ limit = 3 }: GalleryPreviewProps) {
  const items = galleryItems.slice(0, limit);

  return (
    <section className="section-y bg-black/25">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Gallery Preview"
            title="Before, after, and workshop care moments"
            description="Placeholder visuals are ready to be replaced with real workshop photos from Chennai jobs."
          />
          <Link className="text-sm font-semibold text-red-200 hover:text-white" href="/gallery">
            View full gallery
          </Link>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]" key={item.title}>
              <Image alt={item.title} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" height={520} src={item.image} width={680} />
              <div className="p-4">
                <p className="text-xs font-semibold uppercase text-red-200">{item.category}</p>
                <h3 className="mt-2 text-[1rem] font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-6 text-zinc-400">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
