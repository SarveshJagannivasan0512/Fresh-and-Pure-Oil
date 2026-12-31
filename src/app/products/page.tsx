"use client";
import Image from "next/image";
import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useState } from "react";
import OilProductCard from "@/components/OilProductCard";
import { orderMessage, Product, PRODUCTS, rupees, Size, whatsappLink } from "@/data/shop";

type CartLine = { product: Product; size: Size; quantity: number };

export default function ProductsPage() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All oils");

  const filtered = filter === "All oils" ? PRODUCTS : PRODUCTS.filter((p) => p.english.includes(filter));
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const total = cart.reduce((s, i) => s + i.product.prices[i.size] * i.quantity, 0);
  const message = orderMessage(cart.map((i) => ({ english: i.product.english, size: i.size, quantity: i.quantity, price: i.product.prices[i.size] })));

  const add = (product: Product, size: Size) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === product.id && i.size === size);
      if (found) return prev.map((i) => (i === found ? { ...i, quantity: i.quantity + 1 } : i));
      return [...prev, { product, size, quantity: 1 }];
    });
    setOpen(true);
  };
  const update = (index: number, delta: number) =>
    setCart((prev) => prev.map((i, j) => (j === index ? { ...i, quantity: i.quantity + delta } : i)).filter((i) => i.quantity > 0));

  return (
    <main className="bg-[#f6f2e9] pt-[76px]">
      <section className="border-b border-[#ded8ca] py-16 md:py-24">
        <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The collection</p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl tracking-[-.04em] md:text-7xl">The right oil<br /><span className="text-[#d87936]">changes the dish.</span></h1>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#527064]">Choose your oil and size, then send the order on WhatsApp. Doorstep delivery, payment by UPI.</p>
        </div>
      </section>

      <section className="section-pad bg-[#fffdf8]">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#ded8ca] pb-5">
            <p className="text-sm text-[#527064]"><span className="font-bold text-[#18352d]">{filtered.length}</span> oils in the collection</p>
            <div className="flex flex-wrap gap-2">
              {["All oils", "Sesame", "Coconut", "Groundnut"].map((item) => (
                <button key={item} onClick={() => setFilter(item)} className={`min-h-11 rounded-full border px-4 text-xs font-bold ${filter === item ? "border-[#18352d] bg-[#18352d] text-white" : "border-[#ded8ca] text-[#527064]"}`}>{item}</button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {filtered.map((product) => <OilProductCard key={product.id} product={product} onAddToCart={add} />)}
          </div>
        </div>
      </section>

      {open && (
        <>
          <div className="fixed inset-0 z-[60] bg-[#18352d]/40" onClick={() => setOpen(false)} />
          <aside className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-[#fffdf8] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#ded8ca] p-6">
              <div><p className="eyebrow">Your bag</p><h2 className="mt-1 font-display text-3xl">Your order.</h2></div>
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full hover:bg-[#f0eadf]" aria-label="Close cart"><X /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="py-20 text-center text-[#527064]"><ShoppingBag className="mx-auto mb-4" /><p>Your bag is empty.</p></div>
              ) : (
                <div className="grid gap-5">
                  {cart.map((item, i) => (
                    <div key={`${item.product.id}-${item.size}`} className="flex gap-4 border-b border-[#ded8ca] pb-5">
                      <div className={`grid size-20 place-items-center ${item.product.tone}`}><Image src={item.product.image} alt="" width={50} height={70} className="h-16 w-auto object-contain" /></div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#d87936]">{item.product.english}</p>
                        <p className="mt-1 font-display text-lg">{rupees(item.product.prices[item.size])} · {item.size}</p>
                        <div className="mt-3 flex items-center gap-3">
                          <button onClick={() => update(i, -1)} className="grid size-8 place-items-center rounded-full border border-[#ded8ca]" aria-label="Decrease quantity"><Minus size={14} /></button>
                          <span className="text-sm font-bold">{item.quantity}</span>
                          <button onClick={() => update(i, 1)} className="grid size-8 place-items-center rounded-full border border-[#ded8ca]" aria-label="Increase quantity"><Plus size={14} /></button>
                          <button onClick={() => setCart((prev) => prev.filter((_, j) => j !== i))} className="ml-auto text-[#9f4c20]" aria-label="Remove item"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-[#ded8ca] p-6">
                <div className="mb-4 flex justify-between font-display text-2xl"><span>Total</span><span>{rupees(total)}</span></div>
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">Order via WhatsApp <ArrowUpRight size={15} /></a>
                <p className="mt-3 text-center text-xs text-[#527064]">Add your name and address in WhatsApp, then press send.</p>
              </div>
            )}
          </aside>
        </>
      )}

      {count > 0 && !open && (
        <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 z-40 flex min-h-12 items-center gap-3 rounded-full bg-[#18352d] px-5 text-sm font-bold text-white shadow-xl"><ShoppingBag size={16} /> {count} in bag</button>
      )}
    </main>
  );
}
