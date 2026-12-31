"use client";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { FormEvent } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SHOP, whatsappLink } from "@/data/shop";

export default function Contact() {
  const { t } = useLanguage();
  const sendFeedback = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.location.href = whatsappLink(`${t("Feedback for", "கருத்து:")} ${SHOP.name}\n${t("Name", "பெயர்")}: ${data.get("name")}\n${data.get("feedback")}`);
  };
  const field = "mt-1 w-full rounded-md border border-[#ded8ca] bg-white p-3";

  return (
    <main className="bg-[#f6f2e9] pt-[76px]">
      <section className="section-pad">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{t("Contact", "தொடர்பு")}</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl">{t("Talk to us", "எங்களுடன் பேசுங்கள்")}</h1>
            <p className="mt-8 flex items-center gap-3"><MapPin size={18} /> {t(SHOP.address, "தியாகதுருகம், கள்ளக்குறிச்சி")}</p>
            <p className="mt-4 flex items-center gap-3"><Phone size={18} /> <a href={`tel:+${SHOP.whatsappNumber}`}>{SHOP.phoneDisplay}</a></p>
            <p className="mt-4 flex items-center gap-3"><MessageCircle size={18} /> <a href={whatsappLink(`Hello ${SHOP.name}`)}>{t("Message us on WhatsApp", "WhatsApp-இல் செய்தி அனுப்புங்கள்")}</a></p>
          </div>
          <form onSubmit={sendFeedback} className="card-line grid gap-5 bg-[#fffdf8] p-8">
            <h2 className="font-display text-2xl">{t("Share your feedback", "உங்கள் கருத்தைச் சொல்லுங்கள்")}</h2>
            <label className="text-sm font-bold">{t("Your name", "உங்கள் பெயர்")}<input name="name" required className={field} /></label>
            <label className="text-sm font-bold">{t("Your feedback", "உங்கள் கருத்து")}<textarea name="feedback" rows={4} required className={field} /></label>
            <button type="submit" className="btn-primary">{t("Send on WhatsApp", "WhatsApp-இல் அனுப்பு")} <Send size={15} /></button>
          </form>
        </div>
      </section>
    </main>
  );
}
