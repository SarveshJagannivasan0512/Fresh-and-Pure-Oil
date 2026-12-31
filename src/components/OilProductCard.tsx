"use client";
import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Product, rupees, Size, SIZES } from "@/data/shop";

export default function OilProductCard({ product, onAddToCart }: { product: Product; onAddToCart: (product: Product, size: Size) => void }) {
  const [size, setSize] = useState<Size>("1L");
  const [added, setAdded] = useState(false);
  const { t } = useLanguage();
  const add = () => {
    onAddToCart(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group card-line overflow-hidden bg-[#fffdf8]">
      <div className={`relative flex h-[330px] items-center justify-center ${product.tone}`}>
        <span className="absolute left-5 top-5 rounded-full bg-[#18352d] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">{t("Cold-pressed", "செக்கு எண்ணெய்")}</span>
        <Image src={product.image} alt={`${product.english} bottle`} width={260} height={390} className="h-[300px] w-auto object-contain drop-shadow-[0_20px_15px_rgba(24,53,45,.18)] transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#d87936]">{t(product.english, "Fresh and Pure")}</p>
        <h2 className="mt-2 font-display text-2xl">{product.name}</h2>
        <p className="mt-3 min-h-12 text-sm leading-6 text-[#527064]">{t(product.desc, product.descTa)}</p>
        <div className="mt-5 flex gap-2">
          {SIZES.map((option) => (
            <button key={option} onClick={() => setSize(option)} aria-pressed={size === option} className={`min-h-11 rounded-full border px-3 text-xs font-bold ${size === option ? "border-[#18352d] bg-[#18352d] text-white" : "border-[#ded8ca] text-[#527064]"}`}>{option}</button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-[#ded8ca] pt-5">
          <span className="font-display text-2xl">{rupees(product.prices[size])}</span>
          <button onClick={add} className="btn-primary min-h-11 px-4" aria-label={`Add ${product.english} to cart`}>
            {added ? <><Check size={15} /> {t("Added", "சேர்ந்தது")}</> : <><ShoppingBag size={15} /> {t("Add", "சேர்")}</>}
          </button>
        </div>
      </div>
    </article>
  );
}
