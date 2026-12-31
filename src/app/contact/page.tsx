"use client";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { FormEvent } from "react";
import { SHOP, whatsappLink } from "@/data/shop";

export default function Contact() {
  const sendFeedback = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.location.href = whatsappLink(`Feedback for ${SHOP.name}\nName: ${data.get("name")}\n${data.get("feedback")}`);
  };
  const field = "mt-1 w-full rounded-md border border-[#ded8ca] bg-white p-3";

  return (
    <main className="bg-[#f6f2e9] pt-[76px]">
      <section className="section-pad">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl">Talk to us</h1>
            <p className="mt-8 flex items-center gap-3"><MapPin size={18} /> {SHOP.address}</p>
            <p className="mt-4 flex items-center gap-3"><Phone size={18} /> <a href={`tel:+${SHOP.whatsappNumber}`}>{SHOP.phoneDisplay}</a></p>
            <p className="mt-4 flex items-center gap-3"><MessageCircle size={18} /> <a href={whatsappLink(`Hello ${SHOP.name}`)}>Message us on WhatsApp</a></p>
          </div>
          <form onSubmit={sendFeedback} className="card-line grid gap-5 bg-[#fffdf8] p-8">
            <h2 className="font-display text-2xl">Share your feedback</h2>
            <label className="text-sm font-bold">Your name<input name="name" required className={field} /></label>
            <label className="text-sm font-bold">Your feedback<textarea name="feedback" rows={4} required className={field} /></label>
            <button type="submit" className="btn-primary">Send on WhatsApp <Send size={15} /></button>
          </form>
        </div>
      </section>
    </main>
  );
}
