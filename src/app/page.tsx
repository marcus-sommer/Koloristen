import Link from "next/link";
import Image from "next/image";
import { artworks } from "@/lib/artworks";

export default function HomePage() {
  const featured = artworks.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 pt-24 pb-20 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 max-w-lg">
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8C8680] mb-6">
            Original Paintings
          </p>
          <h1 className="font-serif text-5xl lg:text-6xl leading-tight text-[#1C1C1C] mb-8">
            Colour as a
            <br />
            <em>way of seeing</em>
          </h1>
          <p className="font-sans text-sm text-[#8C8680] leading-loose mb-10 max-w-sm">
            Anne Luise Skovmand paints from the south of Denmark — exploring
            portraiture and the natural world through oil, acrylic and
            watercolour.
          </p>
          <Link
            href="/works"
            className="inline-block font-sans text-[10px] tracking-[0.3em] uppercase border border-[#1C1C1C] text-[#1C1C1C] px-8 py-3.5 hover:bg-[#1C1C1C] hover:text-[#F9F6F1] transition-all duration-300"
          >
            View Works
          </Link>
        </div>

        {/* Hero image — first portrait */}
        <div className="flex-1 w-full max-w-md">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={artworks[0].image}
              alt={artworks[0].title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="border-t border-[#E2DDD8]" />
      </div>

      {/* Featured works */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-20">
        <div className="flex items-end justify-between mb-12">
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8C8680]">
            Selected Works
          </p>
          <Link
            href="/works"
            className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#1C1C1C] hover:text-[#8C8680] transition-colors duration-300"
          >
            All Works →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((work) => (
            <Link
              key={work.slug}
              href={`/works/${work.slug}`}
              className="group block"
            >
              <div className="relative overflow-hidden aspect-square mb-4">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <p className="font-serif text-sm text-[#1C1C1C] group-hover:text-[#8C8680] transition-colors duration-300">
                {work.title}
              </p>
              <p className="font-sans text-[10px] text-[#8C8680] tracking-[0.1em] uppercase mt-0.5">
                {work.medium} — {work.year}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Pull-quote */}
      <section className="bg-[#1C1C1C] text-[#F9F6F1] py-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-12 text-center">
          <p className="font-serif text-2xl lg:text-3xl italic leading-relaxed mb-6">
            &ldquo;Every painting begins with a single honest observation.&rdquo;
          </p>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8C8680]">
            Anne Luise Skovmand
          </p>
        </div>
      </section>

      {/* Categories intro */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        {["Portraits", "Nature"].map((cat) => {
          const catWorks = artworks.filter((a) => a.category === cat);
          const cover = catWorks[0];
          return (
            <Link
              key={cat}
              href="/works"
              className="group relative block overflow-hidden aspect-[4/3]"
            >
              <Image
                src={cover.image}
                alt={cat}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[#1C1C1C]/30 group-hover:bg-[#1C1C1C]/10 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl text-[#F9F6F1]">{cat}</p>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F9F6F1]/70 mt-1">
                  {catWorks.length} works
                </p>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
