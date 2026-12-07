import Image from "next/image";
import { Facebook, Instagram, MessageCircle, Youtube } from "lucide-react";
import { contact, navLinks, site, social } from "@/data/content";
import Button from "./Button";

const icons: Record<string, typeof Instagram> = { Instagram, YouTube: Youtube, Facebook, WhatsApp: MessageCircle };

// Ícones de redes sociais (usados também na Navbar) — [EDITÁVEL] links em data/content.ts → social
export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`gap-2 ${className}`}>
      {social.map((s) => {
        const Icon = icons[s.name];
        return (
          <a key={s.name} href={s.href} aria-label={s.name}
            className="rounded-md bg-action p-2 text-paper transition-all duration-200 hover:-translate-y-1 hover:brightness-125 active:scale-90">
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
}

// Rodapé com contato — [EDITÁVEL] dados em data/content.ts → contact / navLinks
export default function Footer() {
  return (
    <footer id="contato" className="bg-brand text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-paper/15 px-4 py-14 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-2xl bg-paper p-2">
            <Image src={site.logo} alt={site.name} width={120} height={120} className="h-24 w-24 object-contain" />
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          <h3 className="mb-1 font-bold">Navegação</h3>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-paper/75 transition-colors hover:text-paper">{l.label}</a>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-4">
          <h3 className="font-bold">Contato</h3>
          <a href={`mailto:${contact.email}`} className="text-paper/75 hover:text-paper">{contact.email}</a>
          <Button href={contact.whatsapp}>{contact.whatsappLabel}</Button>
          <SocialIcons className="flex" />
        </div>
      </div>
      {/* [EDITÁVEL] Texto de direitos autorais */}
      <p className="border-t border-paper/15 py-5 text-center text-sm text-paper/60">
        © {new Date().getFullYear()} {site.name} — Formação Multiprofissional em Oncologia
      </p>
    </footer>
  );
}
