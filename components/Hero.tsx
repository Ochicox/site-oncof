import Image from "next/image";
import { hero, site } from "@/data/content";
import Button from "./Button";

// Seção principal (topo). Texto à esquerda, círculo com a marca à direita.
export default function Hero() {
  return (
    <section id="inicio" className="bg-brand text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          {/* [EDITÁVEL] Título, texto e botão: data/content.ts → hero */}
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{hero.title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/80">{hero.text}</p>
          <div className="mt-8"><Button href={hero.cta.href}>{hero.cta.label}</Button></div>
        </div>

        {/* [EDITÁVEL] Imagem circular: troque o <Image> por uma foto (ex.: /images/hero.jpg) se desejar */}
        <div className="mx-auto w-64 sm:w-80 md:w-full md:max-w-sm">
          <div className="rounded-full border-[10px] border-action p-3 outline outline-2 outline-offset-8 outline-paper/30">
            <div className="flex aspect-square items-center justify-center rounded-full bg-paper">
              <Image src={site.logo} alt={site.name} width={400} height={400} className="w-4/5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
