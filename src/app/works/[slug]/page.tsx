import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { artworks, getArtworkBySlug } from "@/lib/artworks";

export async function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) return {};
  return {
    title: `${artwork.title} — Koloristen`,
    description: artwork.description,
  };
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  const related = artworks
    .filter((a) => a.category === artwork.category && a.slug !== artwork.slug)
    .slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-12 font-sans text-[10px] tracking-[0.2em] uppercase text-[#8C8680]">
        <Link href="/works" className="hover:text-[#1C1C1C] transition-colors duration-300">
          Works
        </Link>
        <span>/</span>
        <span className="text-[#1C1C1C]">{artwork.title}</span>
      </nav>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Images */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE9E3]">
            <Image
              src={artwork.image}
              alt={artwork.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {artwork.additionalImages?.map((img, i) => (
            <div key={i} className="relative aspect-[3/4] overflow-hidden bg-[#EDE9E3]">
              <Image
                src={img}
                alt={`${artwork.title} — study ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8C8680] mb-4">
            {artwork.category}
          </p>
          <h1 className="font-serif text-4xl lg:text-5xl text-[#1C1C1C] mb-6">
            {artwork.title}
          </h1>

          {/* Metadata */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 mb-8 border-t border-b border-[#E2DDD8] py-6">
            {[
              { label: "Year", value: artwork.year },
              { label: "Medium", value: artwork.medium },
              { label: "Dimensions", value: artwork.dimensions },
              { label: "Availability", value: "Available" },
            ].map(({ label, value }) => (
              <div key={label}>
                <dt className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#8C8680] mb-0.5">
                  {label}
                </dt>
                <dd className="font-sans text-xs text-[#1C1C1C]">
                  {String(value)}
                </dd>
              </div>
            ))}
          </dl>

          <p className="font-sans text-sm text-[#8C8680] leading-loose mb-10">
            {artwork.description}
          </p>

          {artwork.price !== undefined ? (
            <>
              {/* Price & CTA */}
              <div className="flex items-end gap-8 mb-6">
                <div>
                  <p className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#8C8680] mb-1">
                    Price
                  </p>
                  <p className="font-serif text-3xl text-[#1C1C1C]">
                    DKK {artwork.price.toLocaleString("da-DK")}
                  </p>
                </div>
              </div>
              <a
                href="#"
                className="inline-block w-full text-center font-sans text-[10px] tracking-[0.3em] uppercase bg-[#1C1C1C] text-[#F9F6F1] px-8 py-4 hover:bg-[#8C8680] transition-colors duration-300 cursor-pointer"
              >
                Buy Now
              </a>
            </>
          ) : (
            <p className="font-sans text-xs text-[#8C8680] italic">
              This work is in progress — contact for availability.
            </p>
          )}

          <p className="font-sans text-[10px] text-[#8C8680] text-center mt-3">
            Enquiries:{" "}
            <a
              href="mailto:boddelunde@gmail.com"
              className="underline hover:text-[#1C1C1C] transition-colors duration-300"
            >
              boddelunde@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* Related works */}
      {related.length > 0 && (
        <section className="mt-24">
          <div className="border-t border-[#E2DDD8] mb-12" />
          <div className="flex items-baseline justify-between mb-10">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8C8680]">
              More {artwork.category}
            </p>
            <Link
              href="/works"
              className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#1C1C1C] hover:text-[#8C8680] transition-colors duration-300"
            >
              All Works →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link key={rel.slug} href={`/works/${rel.slug}`} className="group block">
                <div className="relative overflow-hidden aspect-[3/4] bg-[#EDE9E3] mb-3">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <p className="font-serif text-sm text-[#1C1C1C] group-hover:text-[#8C8680] transition-colors duration-300">
                  {rel.title}
                </p>
                {rel.price !== undefined && (
                  <p className="font-sans text-[10px] text-[#8C8680] mt-0.5">
                    DKK {rel.price.toLocaleString("da-DK")}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
