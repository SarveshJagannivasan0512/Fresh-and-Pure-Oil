import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PRODUCTS, rupees, SHOP, whatsappLink } from "@/data/shop";

const steps = ["Choose your oil and size", "Send the order on WhatsApp", "Pay by UPI after we confirm", "Get it at your doorstep"];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#f6f2e9] pt-[76px]">
        <div className="container grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <div className="reveal">
            <p className="eyebrow">{SHOP.address}</p>
            <h1 className="mt-6 font-display text-[clamp(3rem,6vw,5.5rem)] leading-[.95] tracking-[-.05em]">Fresh and Pure<br /><span className="text-[#d87936]">Chekku Oil.</span></h1>
            <p className="mt-7 max-w-[500px] text-[17px] leading-8 text-[#527064]">Cold-pressed sesame, coconut and groundnut oils, delivered to your doorstep.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/products" className="btn-primary">Explore the oils <ArrowUpRight size={16} /></Link>
              <a href={whatsappLink(`Hello ${SHOP.name}, I would like to order.`)} target="_blank" rel="noopener noreferrer" className="btn-quiet">Order on WhatsApp <MessageCircle size={15} /></a>
            </div>
          </div>
          <Image src="/images/collection_of_Oils.jpeg" alt="Fresh and Pure groundnut oil bottles" width={864} height={1030} priority className="mx-auto h-auto w-full max-w-[480px]" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-4xl md:text-5xl">Our oils</h2>
            <Link href="/products" className="btn-quiet">View all sizes <ArrowUpRight size={15} /></Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link href="/products" key={p.id} className={`group card-line p-5 ${p.tone}`}>
                <div className="flex h-[300px] items-center justify-center">
                  <Image src={p.image} alt={p.english} width={230} height={340} className="h-[280px] w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <p className="text-sm font-bold text-[#d87936]">{p.english}</p>
                <h3 className="mt-1 font-display text-2xl">{p.name}</h3>
                <div className="mt-5 flex items-center justify-between border-t border-[#18352d]/15 pt-4">
                  <span className="font-bold">{rupees(p.prices["1L"])} / 1L</span>
                  <span className="flex items-center gap-1 text-xs font-bold">Choose size <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="paper-grid section-pad">
        <div className="container">
          <h2 className="font-display text-4xl md:text-5xl">How to order</h2>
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
