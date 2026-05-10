import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Inspiration — Koloristen",
  description:
    "The sources of inspiration behind Anne Luise Skovmand's paintings — nature, light, and the landscapes of southern Denmark.",
};

const inspirations = [
  {
    title: "The Southern Danish Landscape",
    body: "Growing up along the shores of the Als Sound, Anne Luise has always been drawn to the ever-changing quality of northern light. The low, diffuse sunlight of Sønderborg — pale in winter, golden in late summer — permeates her palette across both portraiture and nature studies.",
    image: "/artworks/himmel.png",
  },
  {
    title: "Colour as Emotion",
    body: "Rather than seeking photographic fidelity, the work asks: what does this feel like? A swan is not simply white — it is all the blues and greens reflected in still water. An orange is not simply orange — it is memory, warmth, the particular joy of a fruit market in October.",
    image: "/artworks/orange.png",
  },
  {
    title: "The Observed World",
    body: "Whether a bee resting on a petal or a face caught in afternoon light, Anne Luise begins every work with sustained, patient observation. Sketchbooks filled with drawings — made in the garden, at the coast, or at a table by the window — form the true foundation of each painting.",
    image: "/artworks/bee.JPG",
  },
  {
    title: "Silence & Scale",
    body: "Many works deliberately choose a single subject and give it space. A moon, a swan, a woman. The surrounding areas of relative quiet are never passive — they hold the breath of the painting, allowing the eye to rest before returning to the centre.",
    image: "/artworks/moon.JPG",
  },
];

export default function InspirationPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
      {/* Header */}
      <div className="mb-20">
        <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8C8680] mb-3">
          Behind the Work
        </p>
        <h1 className="font-serif text-4xl lg:text-5xl text-[#1C1C1C] mb-6">
          Inspiration
        </h1>
        <p className="font-sans text-sm text-[#8C8680] leading-loose max-w-lg">
          What moves the hand that holds the brush? Here Anne Luise reflects on
          the ideas, places, and sensations that inform her paintings.
        </p>
      </div>

      {/* Inspiration entries */}
      <div className="flex flex-col gap-24">
        {inspirations.map((item, i) => (
          <div
            key={item.title}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE9E3]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl text-[#1C1C1C] mb-5">
                {item.title}
              </h2>
              <p className="font-sans text-sm text-[#8C8680] leading-loose">
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-24 border-t border-[#E2DDD8] pt-16 flex flex-col items-center text-center gap-5">
        <p className="font-serif text-2xl text-[#1C1C1C]">
          See the works that emerged
        </p>
        <Link
          href="/works"
          className="inline-block font-sans text-[10px] tracking-[0.3em] uppercase border border-[#1C1C1C] text-[#1C1C1C] px-8 py-3.5 hover:bg-[#1C1C1C] hover:text-[#F9F6F1] transition-all duration-300"
        >
          View Collection
        </Link>
      </div>
    </div>
  );
}
