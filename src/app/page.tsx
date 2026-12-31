"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PRODUCTS, rupees, SHOP } from "@/data/shop";

export default function Home() {
  const { t } = useLanguage();
  const steps = [
    t("Choose your oil and size", "எண்ணெயும் அளவும் தேர்வு செய்யுங்கள்"),
    t("Send the order on WhatsApp", "WhatsApp-இல் ஆர்டர் அனுப்புங்கள்"),
    t("Pay by UPI after we confirm", "உறுதி செய்த பின் UPI-இல் பணம் செலுத்துங்கள்"),
    t("Get it at your doorstep", "வீட்டு வாசலில் பெற்றுக்கொள்ளுங்கள்"),
  ];
  return (
    <main>
      {/* Full-width banner. Swap the image here when you have a photo of oil being poured. */}
      <section className="relative overflow-hidden bg-[#f5e0ae] pt-[76px] md:min-h-[680px]">
        <div className="container relative z-10 py-12 md:flex md:min-h-[600px] md:items-center">
          <div className="reveal md:max-w-[50%]">
            <p className="eyebrow">{t(SHOP.address, "தியாகதுருகம், கள்ளக்குறிச்சி")}</p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.05]">{t("Fresh and Pure", "Fresh and Pure")}<br /><span className="text-[#9f4c20]">{t("Chekku Oil.", "செக்கு எண்ணெய்")}</span></h1>
            <p className="mt-6 max-w-[460px] text-[17px] leading-8">{t("Cold-pressed sesame, coconut and groundnut oils, delivered to your doorstep.", "செக்கு நல்லெண்ணெய், தேங்காய் எண்ணெய், கடலை எண்ணெய் உங்கள் வீட்டுக்கே.")}</p>
            <Link href="/products" className="btn-primary mt-8">{t("Order now", "ஆர்டர் செய்ய")} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="relative h-[380px] md:absolute md:bottom-0 md:right-0 md:top-[76px] md:h-auto md:w-[52%]">
          <Image src="/images/collection_of_Oils.jpeg" alt="Fresh and Pure oil bottles" fill priority sizes="(max-width: 768px) 100vw, 52vw" className="object-cover object-[center_70%] [mask-image:linear-gradient(to_bottom,transparent,black_20%)] md:[mask-image:linear-gradient(to_right,transparent,black_25%)]" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-4xl md:text-5xl">{t("Our oils", "எங்கள் எண்ணெய்கள்")}</h2>
            <Link href="/products" className="btn-quiet">{t("View all sizes", "எல்லா அளவுகளும்")} <ArrowUpRight size={15} /></Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link href="/products" key={p.id} className={`group card-line p-5 ${p.tone}`}>
                <div className="flex h-[300px] items-center justify-center">
                  <Image src={p.image} alt={p.english} width={230} height={340} className="h-[280px] w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="font-display text-2xl">{t(p.english, p.name)}</h3>
                <div className="mt-5 flex items-center justify-between border-t border-[#18352d]/15 pt-4">
                  <span className="font-bold">{rupees(p.prices["1L"])} / 1L</span>
                  <span className="flex items-center gap-1 text-xs font-bold">{t("Choose size", "அளவு தேர்வு")} <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="paper-grid section-pad">
        <div className="container">
          <h2 className="font-display text-4xl md:text-5xl">{t("How to order", "ஆர்டர் செய்வது எப்படி")}</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step} className="card-line bg-[#fffdf8] p-7">
                <span className="font-display text-3xl text-[#d87936]">{i + 1}</span>
                <p className="mt-4 font-display text-2xl">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
