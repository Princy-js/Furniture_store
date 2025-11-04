import { ProductDetails } from "@/types";

export const dummyProduct: ProductDetails = {
  id: 1,
  title: "Arlo Solid Wood Dining Set – Where Everyday Dining Meets Timeless Design",
  price: "$599 USD",
  oldPrice: "$649 USD",
  description:
    "A modern essential for the heart of your home, the Arlo Dining Set offers clean lines, sturdy craftsmanship, and versatile style.A modern essential for the heart of your home, the Arlo Dining Set offers clean lines",
  images: [
    { id: 1, src: "/images/gallery/ins3.png", alt: "Dining set main" },
    { id: 2, src: "/images/gallery/ins2.png", alt: "Dining set thumb 1" },
    { id: 3, src: "/images/gallery/ins1.png", alt: "Dining set thumb 2" },
    // { id: 4, src: "/images/gallery/ins4.png", alt: "Dining set thumb 3" },
  ],
  specs: {
    material: "Solid Ash Wood (Table & Chairs), Eco-Friendly Lacquer Coating",
    width: "Table - 150 cm | Chairs - 45 cm",
    depth: "Table - 80 cm | Chairs - 52 cm",
    height: "Table - 75 cm | Chairs - 86 cm",
    color: "Warm Natural Oak",
    insideBox: "1x Dining Table, 4x Dining Chairs, Assembly Hardware, Instruction Manual",
  },
  features: [
    "Sleek, minimal design for modern interiors.",
    "Crafted from durable solid ash wood.",
    "Eco-friendly and long-lasting finish.",
  ],
  returns: [
    "30-day return policy.",
    "Free returns on defective or damaged items.",
    "Refund processed within 5–7 business days after inspection.",
  ],
};
