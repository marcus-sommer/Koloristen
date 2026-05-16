import Link from "next/link";
import Image from "next/image";
import { artworks, getArtworksByCategory } from "@/lib/artworks";

export const metadata = {
  title: "Works — Koloristen",
  description:
    "Browse all original paintings by Anne Luise Skovmand — portraits and nature works available for purchase.",
};

export default function WorksPage() {
  const portraits = getArtworksByCategory("Portraits");
  const nature = getArtworksByCategory("Nature");
  const wip = getArtworksByCategory("Works in Progress");

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
      {/* Page title */}
      <div className="mb-16">
        <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8C8680] mb-3">
          Collection
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#1C1C1C]">Works</h1>
        <p className="font-sans text-xs text-[#8C8680] mt-4 max-w-md leading-relaxed">
          All paintings are originals, signed and available for purchase.
          Shipping from Sønderborg, Denmark.
        </p>
      </div>

      {/* Portraits */}
      <CategorySection title="Portraits" works={portraits} />

      {/* Divider */}
      <div className="border-t border-[#E2DDD8] my-16" />

      {/* Nature */}
      <CategorySection title="Nature" works={nature} />

      {/* Divider */}
      <div className="border-t border-[#E2DDD8] my-16" />

      {/* Works in Progress */}
      <CategorySection title="Works in Progress" works={wip} note="These sketches and studies offer a glimpse into the creative process — works still finding their final form." />
    </div>
  );
}

function CategorySection({
  title,
  works,
  note,
}: {
  title: string;
  works: typeof artworks;
  note?: string;
}) {
  return (
    <section>
      <div className="flex items-baseline gap-4 mb-3">
        <h2 className="font-serif text-2xl text-[#1C1C1C]">{title}</h2>
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#8C8680]">
          {works.length} works
        </span>
      </div>
      {note && (
        <p className="font-sans text-xs text-[#8C8680] leading-relaxed mb-10 max-w-lg">
          {note}
        </p>
      )}
      {!note && <div className="mb-10" />}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {works.map((work) => (
          <Link
            key={work.slug}
            href={`/works/${work.slug}`}
            className="group block"
          >
            {/* Image container */}
            <div className="relative overflow-hidden aspect-[3/4] bg-[#EDE9E3] mb-3">
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-[#1C1C1C]/0 group-hover:bg-[#1C1C1C]/10 transition-colors duration-500" />
            </div>

            {/* Info */}
            <p className="font-serif text-sm text-[#1C1C1C] group-hover:text-[#8C8680] transition-colors duration-300">
              {work.title}
            </p>
            <p className="font-sans text-[10px] text-[#8C8680] tracking-[0.05em] mt-0.5">
              {work.dimensions} — {work.year}
            </p>
            {work.price !== undefined && (
              <p className="font-sans text-xs text-[#1C1C1C] mt-1">
                DKK {work.price.toLocaleString("da-DK")}
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
