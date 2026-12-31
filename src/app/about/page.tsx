import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SHOP } from "@/data/shop";

export default function About() {
  return (
    <main className="bg-[#f6f2e9] pt-[76px]">
      <section className="section-pad">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Our shop</p>
            <h1 className="mt-4 font-display text-4xl md:text-6xl">{SHOP.name}</h1>
            <p className="mt-6 text-[17px] leading-8 text-[#527064]">We are a cold press oil shop in {SHOP.address}. We sell sesame, coconut and groundnut oil, with doorstep delivery.</p>
            <Link href="/products" className="btn-primary mt-8">See our oils <ArrowUpRight size={16} /></Link>
          </div>
          <Image src="/images/collection_of_Oils.jpeg" alt="Fresh and Pure oil bottles" width={864} height={1030} className="mx-auto h-auto w-full max-w-[440px]" />
        </div>
      </section>
    </main>
  );
}
