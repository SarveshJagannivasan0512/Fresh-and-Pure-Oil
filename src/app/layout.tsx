import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: { default: "Fresh and Pure Chekku Oil", template: "%s | Fresh and Pure Chekku Oil" },
  description: "Cold-pressed sesame, coconut and groundnut oils from Thiyagadurgam, Kallakurichi. Order on WhatsApp.",
  openGraph: { title: "Fresh and Pure Chekku Oil", description: "Order cold-pressed oils on WhatsApp. Doorstep delivery.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><LanguageProvider><Header />{children}<Footer /></LanguageProvider></body></html>; }
