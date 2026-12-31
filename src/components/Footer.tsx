"use client";
import Link from "next/link";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SHOP, whatsappLink } from "@/data/shop";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#18352d] text-[#f6f2e9]">
      <div className="container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div><p className="font-display text-3xl">{SHOP.name}</p><p className="mt-4 max-w-xs text-sm leading-7 text-[#c8d6c9]">{t("Cold-pressed oils with doorstep delivery.", "செக்கு எண்ணெய்கள், வீட்டுக்கே டெலிவரி.")}</p></div>
        <div><p className="eyebrow !text-[#e9a16a]">{t("Explore", "பக்கங்கள்")}</p><div className="mt-5 grid gap-3 text-sm text-[#d5e0d5]"><Link href="/products">{t("Shop oils", "எண்ணெய் வாங்க")}</Link><Link href="/about">{t("Our shop", "எங்கள் கடை")}</Link><Link href="/contact">{t("Talk to us", "தொடர்பு")}</Link></div></div>
        <div><p className="eyebrow !text-[#e9a16a]">{t("Visit", "முகவரி")}</p><p className="mt-5 text-sm leading-7 text-[#d5e0d5]">{t(SHOP.address, "தியாகதுருகம், கள்ளக்குறிச்சி")}<br />{SHOP.phoneDisplay}</p></div>
        <div><p className="eyebrow !text-[#e9a16a]">{t("Quick order", "விரைவு ஆர்டர்")}</p><p className="mt-5 text-sm leading-7 text-[#d5e0d5]">{t("Doorstep delivery. Pay by UPI.", "வீட்டுக்கே டெலிவரி. UPI மூலம் பணம்.")}</p><a href={whatsappLink(t(`Hello ${SHOP.name}, I would like to order.`, `வணக்கம் ${SHOP.name}, நான் ஆர்டர் செய்ய விரும்புகிறேன்.`))} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e9a16a] px-4 text-sm font-bold text-[#18352d]"><MessageCircle size={16} /> {t("WhatsApp us", "WhatsApp செய்யுங்கள்")} <ArrowUpRight size={15} /></a></div>
      </div>
      <div className="border-t border-white/15">
        <div className="container flex flex-col justify-between gap-3 py-5 text-xs text-[#aec0b1] sm:flex-row">
          <span>© {new Date().getFullYear()} {SHOP.name}</span>
          {SHOP.instagramUrl && <a href={SHOP.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Instagram size={15} /> Instagram</a>}
        </div>
      </div>
    </footer>
  );
}
