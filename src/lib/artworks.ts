export type Category = "Portraits" | "Nature";

export interface Artwork {
  slug: string;
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  description: string;
  category: Category;
  image: string;
  price: number;
}

export const artworks: Artwork[] = [
  // Portraits
  {
    slug: "woman",
    title: "Woman",
    year: 2023,
    medium: "Oil on canvas",
    dimensions: "60 × 80 cm",
    description:
      "A quietly powerful study of feminine presence — rendered in warm, layered tones that evoke both strength and vulnerability. The figure emerges from an atmospheric background, inviting contemplation.",
    category: "Portraits",
    image: "/artworks/woman.png",
    price: 6800,
  },
  {
    slug: "orange",
    title: "Orange",
    year: 2021,
    medium: "Oil on canvas",
    dimensions: "35 × 45 cm",
    description:
      "A bold, joyful still-life that transcends its humble subject. The saturated warmth of citrus peel against a muted background becomes a quiet celebration of colour itself.",
    category: "Portraits",
    image: "/artworks/orange.png",
    price: 3200,
  },
  {
    slug: "blaa",
    title: "Blå",
    year: 2021,
    medium: "Watercolour on paper",
    dimensions: "50 × 65 cm",
    description:
      "A meditation on the colour blue — water, sky, and shadow interweave in fluid, translucent layers. The Danish title speaks to both the colour and a feeling of quiet longing.",
    category: "Portraits",
    image: "/artworks/blå.JPG",
    price: 3600,
  },
  {
    slug: "libra",
    title: "Libra",
    year: 2023,
    medium: "Mixed media on canvas",
    dimensions: "40 × 40 cm",
    description:
      "A zodiac-inspired portrait celebrating balance and harmony. Delicate linework meets rich colour fields in this intimate square composition.",
    category: "Portraits",
    image: "/artworks/libra.png",
    price: 4200,
  },
  {
    slug: "libraplanet",
    title: "Libra Planet",
    year: 2023,
    medium: "Acrylic on canvas",
    dimensions: "60 × 60 cm",
    description:
      "An expansive companion piece to Libra, placing the celestial figure within a cosmic landscape. Swirling planetary forms and deep space hues create a sense of infinite scale.",
    category: "Portraits",
    image: "/artworks/libraplanet.png",
    price: 5800,
  },
  // Nature
  {
    slug: "bee",
    title: "Bee",
    year: 2022,
    medium: "Oil on canvas",
    dimensions: "30 × 30 cm",
    description:
      "A vibrant close-up study of a solitary bee, painted with scientific precision yet brimming with warmth. A small-format piece that rewards careful observation.",
    category: "Nature",
    image: "/artworks/bee.jpeg",
    price: 2900,
  },
  {
    slug: "careta",
    title: "Careta",
    year: 2022,
    medium: "Acrylic on canvas",
    dimensions: "50 × 70 cm",
    description:
      "Inspired by the masquerade tradition, Careta explores the duality between concealment and revelation. Bold brushstrokes capture the tension between the mask worn and the face beneath.",
    category: "Nature",
    image: "/artworks/careta.JPG",
    price: 5400,
  },
  {
    slug: "himmel",
    title: "Himmel",
    year: 2022,
    medium: "Acrylic on canvas",
    dimensions: "70 × 50 cm",
    description:
      "Himmel — sky, heaven — captures that ephemeral moment when light breaks through clouds. Sweeping gestural marks evoke a vast Danish sky in perpetual motion.",
    category: "Nature",
    image: "/artworks/himmel.png",
    price: 4800,
  },
  {
    slug: "moon",
    title: "Moon",
    year: 2023,
    medium: "Oil on canvas",
    dimensions: "40 × 50 cm",
    description:
      "Painted during a series of night walks along the coast of southern Denmark, Moon channels the hypnotic pull of lunar light on water. Deep indigos and silver-whites create an almost tangible silence.",
    category: "Nature",
    image: "/artworks/moon.JPG",
    price: 4500,
  },
  {
    slug: "owl",
    title: "Owl",
    year: 2022,
    medium: "Acrylic on canvas",
    dimensions: "45 × 60 cm",
    description:
      "Rendered with textural richness, this nocturnal portrait of an owl captures both the creature's ancient wisdom and its otherworldly gaze. Each feather is a brushstroke of quiet intention.",
    category: "Nature",
    image: "/artworks/owl.png",
    price: 5100,
  },
  {
    slug: "svane",
    title: "Svane",
    year: 2023,
    medium: "Oil on canvas",
    dimensions: "60 × 80 cm",
    description:
      "Svane — swan — glides through a still reflection, its white form dissolving into water. A graceful large-format work that brings timeless natural elegance to any space.",
    category: "Nature",
    image: "/artworks/svane.png",
    price: 6200,
  },
];

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}

export function getArtworksByCategory(category: Category): Artwork[] {
  return artworks.filter((a) => a.category === category);
}
