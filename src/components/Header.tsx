"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Header() {
  const pathname = usePathname(); const { lang, t, toggle } = useLanguage(); const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 18); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  const links = [{ href: "/", label: t("Home", "முகப்பு") }, { href: "/products", label: t("Oils", "எண்ணெய்கள்") }, { href: "/about", label: t("Our shop", "எங்கள் கடை") }, { href: "/contact", label: t("Contact", "தொடர்பு") }];
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-[#ded8ca] bg-[#fffdf8]/95 backdrop-blur" : "bg-[#fffdf8]/75"}`}><div className="container flex h-[76px] items-center justify-between"><Link href="/" className="flex items-center gap-3" aria-label="Fresh and Pure home"><span className="pulse-dot grid size-9 place-items-center rounded-full bg-[#d87936] text-sm font-bold text-white">F</span><span className="font-display text-[21px]">Fresh <i className="text-[#d87936]">&</i> Pure</span></Link><nav className="desktop-only flex items-center gap-8 text-[13px] font-bold text-[#527064]">{links.map(link => <Link key={link.href} href={link.href} className={`transition-colors hover:text-[#9f4c20] ${pathname === link.href ? "text-[#9f4c20]" : ""}`}>{link.label}</Link>)}</nav><div className="flex items-center gap-2"><button onClick={toggle} className="min-h-11 rounded-full border border-[#18352d] px-3 text-xs font-bold" aria-label={lang === "en" ? "தமிழில் பார்க்க" : "View in English"}>{lang === "en" ? "தமிழ்" : "English"}</button><Link href="/products" className="desktop-only btn-primary">{t("Shop oils", "வாங்க")} <span>↗</span></Link><button className="mobile-only grid size-11 place-items-center rounded-full" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button></div></div>{open && <div className="mobile-only border-t border-[#ded8ca] bg-[#fffdf8] px-5 pb-8 pt-4 shadow-lg"><nav className="grid gap-1">{links.map((link, i) => <Link key={link.href} href={link.href} className="border-b border-[#ded8ca] py-4 font-display text-2xl">0{i+1}<span className="ml-5">{link.label}</span></Link>)}</nav></div>}</header>;
}
