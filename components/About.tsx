import { about } from "@/data/content";

// Seção "Sobre Nós" — layout "proposta" do modelo: título à esquerda, texto à direita
// [EDITÁVEL] Textos em data/content.ts → about
export default function About() {
  return (
    <section id="sobre" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 md:grid-cols-[1fr_1.4fr]">
        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{about.title}</h2>
        <div className="space-y-4 text-lg leading-relaxed text-brand/80">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
