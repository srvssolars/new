/**
 * Temporary editorial data used until the admin panel and MySQL content are
 * wired into the public routes. Replace with Prisma queries later.
 *
 * Images are Unsplash placeholders for layout purposes only. Replace them
 * with licensed VIRSA COUTURE photography before launch.
 */
export function editorialImage(
  id: string,
  width = 1200,
  height = 1500,
): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;
}

export type Product = {
  name: string;
  slug: string;
  code: string;
  price: string;
  image: string;
  gallery: string[];
  category: string;
  collection: string;
  shortDescription: string;
  description: string;
  fabric: string;
  customisable: boolean;
};

export type Collection = {
  name: string;
  slug: string;
  description: string;
  image: string;
  countLabel: string;
};

export const products: Product[] = [
  {
    name: "Zoya Hand-Embroidered Bridal Lehenga",
    slug: "zoya-bridal-lehenga",
    code: "VC-BR-101",
    price: "₹1,84,900",
    image: editorialImage("photo-1595777457583-95e059d581b8"),
    gallery: [
      editorialImage("photo-1539109136881-3be0616acf4b"),
      editorialImage("photo-1601121141461-9d6647bca1ed"),
    ],
    category: "Bridal",
    collection: "bridal",
    shortDescription:
      "A hand-embroidered silhouette in deep maroon, finished with antique gold accents.",
    description:
      "Zoya is a statement bridal lehenga built around traditional hand embroidery, carefully balanced with a clean, modern silhouette. Each piece is made to order, with sizing, colour and embroidery adjustments available during your consultation.",
    fabric: "Raw silk, organza lining",
    customisable: true,
  },
  {
    name: "Meher Hand-Embroidered Saree",
    slug: "meher-hand-embroidered-saree",
    code: "VC-SR-204",
    price: "₹32,900",
    image: editorialImage("photo-1611085583191-a3b181a88401"),
    gallery: [editorialImage("photo-1591047139829-d91aecb6caea")],
    category: "Sarees",
    collection: "sarees",
    shortDescription:
      "A drape of quiet luxury with delicate handwork along the border and pallu.",
    description:
      "Meher brings together the softness of handwoven fabric and the precision of hand embroidery. A versatile piece for receptions, festivals and family celebrations.",
    fabric: "Handwoven silk blend",
    customisable: true,
  },
  {
    name: "Anaya Festive Anarkali",
    slug: "anaya-festive-anarkali",
    code: "VC-FS-118",
    price: "₹24,500",
    image: editorialImage("photo-1515886657613-9f3515b0c78f"),
    gallery: [editorialImage("photo-1490481651871-ab68de25d43d")],
    category: "Women's Wear",
    collection: "festive",
    shortDescription:
      "A fluid festive silhouette with refined detailing and an effortless drape.",
    description:
      "Designed for long evenings and lively celebrations, Anaya pairs a graceful flare with considered hand finishing. Available in a curated palette of seasonal shades.",
    fabric: "Georgette, silk lining",
    customisable: true,
  },
  {
    name: "Rohan Bespoke Sherwani",
    slug: "rohan-bespoke-sherwani",
    code: "VC-MN-076",
    price: "₹46,900",
    image: editorialImage("photo-1503342217505-b0a15ec3261c"),
    gallery: [editorialImage("photo-1596755094514-f87e34085b2c")],
    category: "Men's Wear",
    collection: "mens-wear",
    shortDescription:
      "A tailored ceremonial sherwani with understated hand-finished detailing.",
    description:
      "Rohan is cut to measure and finished with hand-selected trim and lining. A composed choice for weddings and formal celebrations.",
    fabric: "Terry rayon, silk accents",
    customisable: true,
  },
  {
    name: "Kavya Handwoven Silk Saree",
    slug: "kavya-handwoven-silk-saree",
    code: "VC-SR-211",
    price: "₹28,900",
    image: editorialImage("photo-1591047139829-d91aecb6caea"),
    gallery: [editorialImage("photo-1601121141461-9d6647bca1ed")],
    category: "Sarees",
    collection: "sarees",
    shortDescription:
      "A timeless silk drape with a rich fall and a restrained contrast border.",
    description:
      "Kavya is a wardrobe heirloom: handwoven, carefully finished and designed to be passed on. Pair it with a blouse from our custom couture service for a complete look.",
    fabric: "Pure silk blend",
    customisable: false,
  },
  {
    name: "Ira Handcrafted Kurta Set",
    slug: "ira-handcrafted-kurta-set",
    code: "VC-KD-042",
    price: "₹12,900",
    image: editorialImage("photo-1519457431-44ccd64a579b"),
    gallery: [],
    category: "Kids' Wear",
    collection: "kids-wear",
    shortDescription:
      "A comfortable celebration set with delicate hand-finished details.",
    description:
      "Ira is made for the little ones who are always at the centre of every celebration. Soft fabrics, easy movement and considered detailing make it ideal for festive days.",
    fabric: "Cotton silk",
    customisable: true,
  },
  {
    name: "Tara Sculpted Couture Gown",
    slug: "tara-sculpted-couture-gown",
    code: "VC-WM-145",
    price: "₹38,900",
    image: editorialImage("photo-1490481651871-ab68de25d43d"),
    gallery: [editorialImage("photo-1469334031218-e382a71b716b")],
    category: "Women's Wear",
    collection: "womens-wear",
    shortDescription:
      "A clean-lined couture gown with precise tailoring and a soft, feminine finish.",
    description:
      "Tara is for the woman who prefers quiet impact over decoration. The silhouette is tailored to your measurements and finished by hand.",
    fabric: "Silk crepe",
    customisable: true,
  },
  {
    name: "Aarav Festive Nehru Jacket",
    slug: "aarav-festive-nehru-jacket",
    code: "VC-MN-089",
    price: "₹18,900",
    image: editorialImage("photo-1617137968427-85924c800a22"),
    gallery: [],
    category: "Men's Wear",
    collection: "mens-wear",
    shortDescription:
      "A versatile layered piece that lifts a simple kurta into occasion wear.",
    description:
      "Aarav is cut in a clean, structured shape and finished with hand-selected buttons. A thoughtful gift and a reliable festive staple.",
    fabric: "Jacquard cotton blend",
    customisable: true,
  },
];

export const collections: Collection[] = [
  {
    name: "Bridal Collection",
    slug: "bridal",
    description:
      "Hand-finished bridal wear designed around you — from the first sketch to the final fitting.",
    image: editorialImage("photo-1595777457583-95e059d581b8", 1400, 1100),
    countLabel: "Made to order",
  },
  {
    name: "Women's Wear",
    slug: "womens-wear",
    description:
      "Contemporary Indian silhouettes with the patience of traditional craft.",
    image: editorialImage("photo-1515886657613-9f3515b0c78f", 1400, 1100),
    countLabel: "New season",
  },
  {
    name: "Men's Wear",
    slug: "mens-wear",
    description:
      "Ceremonial tailoring with comfortable fits and considered detail.",
    image: editorialImage("photo-1503342217505-b0a15ec3261c", 1400, 1100),
    countLabel: "Tailored",
  },
  {
    name: "Kids' Wear",
    slug: "kids-wear",
    description:
      "Small silhouettes, the same attention to fabric, finish and ease.",
    image: editorialImage("photo-1519457431-44ccd64a579b", 1400, 1100),
    countLabel: "Festive",
  },
  {
    name: "Festive Collection",
    slug: "festive",
    description:
      "Pieces made for the rhythm of Indian celebrations, big and small.",
    image: editorialImage("photo-1539109136881-3be0616acf4b", 1400, 1100),
    countLabel: "Limited pieces",
  },
  {
    name: "Sarees",
    slug: "sarees",
    description:
      "Handwoven drapes and hand-finished borders, chosen to last beyond a season.",
    image: editorialImage("photo-1611085583191-a3b181a88401", 1400, 1100),
    countLabel: "Handwoven",
  },
];

export const brideStories = [
  {
    name: "Aditi & Rohan",
    image: editorialImage("photo-1583939003579-730e3918a45a", 1000, 1300),
    quote:
      "Every fitting felt like a conversation, not an appointment. The final lehenga was exactly how I had imagined it — only better.",
    details: "Bridal lehenga · Raipur",
  },
  {
    name: "Meera & Arjun",
    image: editorialImage("photo-1519741497674-611481863552", 1000, 1300),
    quote:
      "The embroidery, the fit, the calm guidance through every decision — it made the whole experience feel personal.",
    details: "Custom couture · Destination wedding",
  },
  {
    name: "Sana & Kabir",
    image: editorialImage("photo-1465495976277-4387d4b0b4c6", 1000, 1300),
    quote:
      "I wanted something traditional but not heavy. They understood the brief immediately and created something I still love wearing.",
    details: "Reception saree · Chhattisgarh",
  },
];

export const testimonials = [
  {
    name: "Ananya S.",
    location: "Raipur",
    quote:
      "Beautiful finishing and genuinely patient styling advice. My festive outfit arrived exactly on time.",
  },
  {
    name: "Ritika M.",
    location: "Bhilai",
    quote:
      "The team listened to what I wanted and suggested changes that made the outfit feel more like me.",
  },
  {
    name: "Kavya R.",
    location: "Raipur",
    quote:
      "The fabric quality and handwork are exceptional. I have received so many compliments.",
  },
];

export const journalPosts = [
  {
    title: "The quiet detail: why hand finishing still matters",
    slug: "why-hand-finishing-matters",
    category: "Craft",
    date: "12 November 2026",
    image: editorialImage("photo-1452860606245-08befc0ff44b", 1000, 750),
    excerpt:
      "A closer look at the small decisions behind a garment that feels considered rather than decorated.",
  },
  {
    title: "A guide to choosing your wedding silhouette",
    slug: "choosing-your-wedding-silhouette",
    category: "Bridal",
    date: "28 October 2026",
    image: editorialImage("photo-1537633552985-df8429e8048b", 1000, 750),
    excerpt:
      "Start with how you want to feel, not with a trend. Five questions to ask before your first fitting.",
  },
  {
    title: "Building a festive wardrobe that lasts",
    slug: "festive-wardrobe-that-lasts",
    category: "Style",
    date: "9 October 2026",
    image: editorialImage("photo-1483985988355-763728e1935b", 1000, 750),
    excerpt:
      "Fewer, better pieces: how to choose occasion wear you will reach for year after year.",
  },
];
