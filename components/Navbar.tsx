"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/content";
import { SocialIcons } from "./Footer";

// Barra de navegação fixa no topo, com menu responsivo (hambúrguer no mobile)
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        {/* [EDITÁVEL] Logo: arquivo em site.logo (data/content.ts) */}
        <a href="#inicio" aria-label={site.name}>
          <Image src={site.logo} alt={site.name} width={120} height={120} className="h-16 w-16 object-contain sm:h-20 sm:w-20" priority />
        </a>

        {/* Links desktop — itens vêm de navLinks */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <motion.a key={l.href} href={l.href} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}
              className="rounded-full px-3 py-2 text-sm font-semibold text-brand transition-colors hover:bg-action hover:text-paper">
              {l.label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SocialIcons className="hidden md:flex" />
          <motion.button whileTap={{ scale: 0.88 }} onClick={() => setOpen(!open)} aria-label="Abrir menu" aria-expanded={open}
            className="rounded-full bg-action p-2 text-paper lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </div>

      {/* Menu mobile/tablet */}
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-brand lg:hidden">
            <div className="flex flex-col px-4 py-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 font-semibold text-paper transition-colors active:bg-action hover:bg-paper/10">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
