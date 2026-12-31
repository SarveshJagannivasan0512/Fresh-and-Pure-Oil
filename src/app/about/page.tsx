"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SHOP } from "@/data/shop";

export default function About() {
  const { t } = useLanguage();
  return (
    <main className="bg-[#f6f2e9] pt-[76px]">
      <section className="section-pad">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">{t("Our shop", "எங்கள் கடை")}</p>
            <h1 className="mt-4 font-display text-4xl md:text-6xl">{SHOP.name}</h1>
            <p className="mt-6 text-[17px] leading-8 text-[#527064]">{t(`We are a cold press oil shop in ${SHOP.address}. We sell sesame, coconut and groundnut oil, with doorstep delivery.`, "நாங்கள் கள்ளக்குறிச்சி, தியாகதுருகத்தில் உள்ள செக்கு எண்ணெய் கடை. நல்லெண்ணெய், தேங்காய் எண்ணெய், கடலை எண்ணெய் விற்கிறோம். வீட்டுக்கே டெலிவரி செய்கிறோம்.")}</p>
            <Link href="/products" className="btn-primary mt-8">{t("See our oils", "எண்ணெய்களைப் பார்க்க")} <ArrowUpRight size={16} /></Link>
          </div>
          <Image src="/images/collection_of_Oils.jpeg" alt="Fresh and Pure oil bottles" width={864} height={1030} className="mx-auto h-auto w-full max-w-[440px]" />
        </div>
      </section>
    </main>
  );
}
