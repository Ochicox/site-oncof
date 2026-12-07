import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/data/content";
import "./globals.css";

// [EDITÁVEL] Fontes: títulos (Fraunces) e textos (Plus Jakarta Sans)
const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

// [EDITÁVEL] Título e descrição que aparecem no Google
export const metadata: Metadata = { title: site.title, description: site.description };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
