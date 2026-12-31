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
  descTa: string; // Tamil description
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
    descTa: "நல்ல மணம் கொண்டது. தாளிக்கவும், பொரிக்கவும், சாப்பாட்டில் ஊற்றவும் ஏற்றது.",
    tone: "bg-[#f3ead5]",
    prices: { "500ml": 230, "1L": 460, "5L": 2300 },
  },
  {
    id: "coconut",
    name: "மரச்செக்கு தேங்காய் எண்ணெய்",
    english: "Cold-Pressed Coconut Oil",
    image: "/images/image2.png",
    desc: "Light and fragrant, for cooking, baking and daily use.",
    descTa: "லேசானது, மணமானது. சமையலுக்கும் தினசரி பயன்பாட்டுக்கும் ஏற்றது.",
    tone: "bg-[#e8efe6]",
    prices: { "500ml": 215, "1L": 430, "5L": 2150 },
  },
  {
    id: "groundnut",
    name: "செக்கு கடலை எண்ணெய்",
    english: "Cold-Pressed Groundnut Oil",
    image: "/images/image3.png",
    desc: "A warm, rounded oil for everyday cooking.",
    descTa: "தினசரி சமையலுக்கு ஏற்ற எண்ணெய்.",
    tone: "bg-[#f2dfce]",
    prices: { "500ml": 145, "1L": 290, "5L": 1450 },
  },
];

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(message)}`;

export type Lang = "en" | "ta";

export interface OrderLine {
  name: string;
  size: Size;
  quantity: number;
  price: number;
}

export function orderMessage(lines: OrderLine[], lang: Lang) {
  const t = (en: string, ta: string) => (lang === "ta" ? ta : en);
  const items = lines.map(
    (l) => `- ${l.name}, ${l.size} x ${l.quantity} = ${rupees(l.price * l.quantity)}`,
  );
  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  return [
    t(`Hello ${SHOP.name}, I would like to order:`, `வணக்கம் ${SHOP.name}, நான் ஆர்டர் செய்ய விரும்புகிறேன்:`),
    ...items,
    `${t("Total", "மொத்தம்")}: ${rupees(total)}`,
    "",
    t("Name:", "பெயர்:"),
    t("Delivery address:", "டெலிவரி முகவரி:"),
    t("Pin code:", "பின் கோடு:"),
    "",
    t("I will pay by UPI after you confirm.", "நீங்கள் உறுதி செய்த பிறகு UPI மூலம் பணம் செலுத்துகிறேன்."),
  ].join("\n");
}
