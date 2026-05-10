import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Me — Koloristen",
  description:
    "About Anne Luise Skovmand, the artist behind Koloristen, based in Sønderborg, Denmark.",
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
      {/* Header */}
      <div className="mb-16">
        <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8C8680] mb-3">
          The Artist
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#1C1C1C]">
          About Me
        </h1>
      </div>

      {/* Main bio section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE9E3]">
          <Image
            src="/artworks/woman.png"
            alt="Anne Luise Skovmand"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col gap-6 pt-4">
          <h2 className="font-serif text-3xl text-[#1C1C1C]">
            Anne Luise Skovmand
          </h2>

          <div className="flex flex-col gap-4 font-sans text-sm text-[#8C8680] leading-loose">
            <p>
              I am a painter based in Sønderborg in the south of Denmark, where
              the light from the Als Sound finds its way into almost everything I
              make. I paint under the name{" "}
              <em className="text-[#1C1C1C]">Koloristen</em> — the colourist —
              because for me, colour is never merely description. It is the whole
              point.
            </p>
            <p>
              My work moves between two worlds: the intimate world of the human
              face and figure, and the larger world of nature — birds, flowers,
              sky, water, moon. What unites them is my interest in a single
              quality of attention: the moment when you look at something long
              enough that it starts to give back more than you expected.
            </p>
            <p>
              I work primarily in oil, though acrylic and watercolour appear when
              a subject demands a different kind of transparency or speed. Every
              painting begins with drawings — often many drawings — and a long
              period of simply looking.
            </p>
            <p>
              All works are originals, signed, and available for purchase. I ship
              from Sønderborg and am happy to discuss any work directly.
            </p>
          </div>

          {/* Contact details */}
          <dl className="border-t border-[#E2DDD8] pt-6 grid grid-cols-1 gap-3 mt-2">
            {[
              { label: "Based in", value: "Sønderborg, Denmark" },
              { label: "Email", value: "boddelunde@gmail.com", href: "mailto:boddelunde@gmail.com" },
              { label: "Instagram", value: "@koloristen", href: "https://www.instagram.com/koloristen/" },
              { label: "Pinterest", value: "boddelunde", href: "https://dk.pinterest.com/boddelunde/" },
            ].map(({ label, value, href }) => (
              <div key={label} className="flex items-baseline gap-4">
                <dt className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#8C8680] w-24 shrink-0">
                  {label}
                </dt>
                <dd className="font-sans text-xs text-[#1C1C1C]">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="hover:text-[#8C8680] transition-colors duration-300 underline underline-offset-2"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Statement section */}
      <section className="border-t border-[#E2DDD8] pt-16 mb-24">
        <div className="max-w-2xl">
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8C8680] mb-6">
            Artist Statement
          </p>
          <blockquote className="font-serif text-2xl lg:text-3xl text-[#1C1C1C] italic leading-relaxed">
            &ldquo;I am not interested in making something look real. I am
            interested in making something feel true.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/works"
          className="inline-block font-sans text-[10px] tracking-[0.3em] uppercase bg-[#1C1C1C] text-[#F9F6F1] px-8 py-3.5 hover:bg-[#8C8680] transition-colors duration-300 text-center"
        >
          View Works
        </Link>
        <a
          href="mailto:boddelunde@gmail.com"
          className="inline-block font-sans text-[10px] tracking-[0.3em] uppercase border border-[#1C1C1C] text-[#1C1C1C] px-8 py-3.5 hover:bg-[#1C1C1C] hover:text-[#F9F6F1] transition-all duration-300 text-center"
        >
          Get in Touch
        </a>
      </div>
    </div>
  );
}
