// Shop details and prices. This is the only file to edit when something changes.

export const SHOP = {
  name: "Fresh and Pure Chekku Oil",
  address: "Thiyagadurgam, Kallakurichi",
  phoneDisplay: "9790359934",
  whatsappNumber: "919790359934", // country code + number, digits only
  instagramUrl: "https://www.instagram.com/freshandpure14/", // paste the full Instagram link between the quotes
};

export const SIZES = ["500ml", "1L", "5L"] as const;
export type Size = (typeof SIZES)[number];

export interface Product {
  id: string;
  name: string; // Tamil name
  english: string;
  image: string;
  desc: string;
  tone: string;
  prices: Record<Size, number>; // rupees
}

// Change the numbers in "prices" when the market price changes.
export const PRODUCTS: Product[] = [
  {
    id: "sesame",
    name: "செக்கு நல்லெண்ணெய்",
    english: "Cold-Pressed Sesame Oil",
    image: "/images/image1.png",
    desc: "Nutty and aromatic, for tempering, frying and finishing.",
    tone: "bg-[#f3ead5]",
    prices: { "500ml": 230, "1L": 460, "5L": 2300 },
  },
  {
    id: "coconut",
    name: "மரச்செக்கு தேங்காய் எண்ணெய்",
    english: "Cold-Pressed Coconut Oil",
    image: "/images/image2.png",
    desc: "Light and fragrant, for cooking, baking and daily use.",
    tone: "bg-[#e8efe6]",
    prices: { "500ml": 215, "1L": 430, "5L": 2150 },
  },
  {
    id: "groundnut",
    name: "செக்கு கடலை எண்ணெய்",
    english: "Cold-Pressed Groundnut Oil",
    image: "/images/image3.png",
    desc: "A warm, rounded oil for everyday cooking.",
    tone: "bg-[#f2dfce]",
    prices: { "500ml": 145, "1L": 290, "5L": 1450 },
  },
];

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(message)}`;

export interface OrderLine {
  english: string;
  size: Size;
  quantity: number;
  price: number;
}

export function orderMessage(lines: OrderLine[]) {
  const items = lines.map(
    (l) => `- ${l.english}, ${l.size} x ${l.quantity} = ${rupees(l.price * l.quantity)}`,
  );
  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  return [
    `Hello ${SHOP.name}, I would like to order:`,
    ...items,
    `Total: ${rupees(total)}`,
    "",
    "Name:",
    "Delivery address:",
    "Pin code:",
    "",
    "I will pay by UPI after you confirm.",
  ].join("\n");
}
