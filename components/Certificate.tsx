import { BadgeCheck } from "lucide-react";
import { cardSeal, certificate } from "@/data/content";
import Button from "./Button";

// Faixa de destaque sobre certificação — [EDITÁVEL] textos em data/content.ts → certificate / cardSeal
export default function Certificate() {
  return (
    <section id="certificado" className="bg-brand text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <BadgeCheck size={40} className="mb-4 text-paper" strokeWidth={1.5} />
          <h2 className="font-display text-3xl font-semibold">{certificate.title}</h2>
          <p className="mt-3 text-paper/80">{certificate.text}</p>
          <p className="mt-4 text-sm font-semibold text-paper/90">{cardSeal.issue} · {cardSeal.access}</p>
        </div>
        <Button href={certificate.cta.href} variant="light">{certificate.cta.label}</Button>
      </div>
    </section>
  );
}
