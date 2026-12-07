import Image from "next/image";
import { courses, ebooks } from "@/data/content";
import Button from "./Button";

type Item = { title: string; image: string; href: string };

// Grade de cards reutilizável (cursos e e-books)
function Grid({ items }: { items: Item[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <article key={c.title} className="flex flex-col items-center gap-4">
          {/* [EDITÁVEL] Imagem do card: arquivo em /public/images/cursos (já traz a faixa de certificado/12 meses) */}
          <Image src={c.image} alt={c.title} width={600} height={600}
            className="w-full rounded-sm shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl" />
          <Button href={c.href} variant="outline" small>Saiba mais</Button>
        </article>
      ))}
    </div>
  );
}

// Título de seção com linhas laterais
function Title({ children }: { children: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="h-px flex-1 bg-brand/40" />
      <h2 className="font-display text-xl font-semibold sm:text-2xl">{children}</h2>
      <span className="h-px flex-1 bg-brand/40" />
    </div>
  );
}

// Seção "Cursos Específicos" + "E-books" — [EDITÁVEL] listas em data/content.ts
export default function Courses() {
  return (
    <section id="cursos" className="bg-brand/[0.04]">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Title>Cursos específicos</Title>
        {/* âncora do menu "Programa NavegaMAMA" (primeiro curso) */}
        <span id="navegamama" className="block" />
        <Grid items={courses} />
        <div className="mt-20"><Title>E-books</Title></div>
        <Grid items={ebooks} />
      </div>
    </section>
  );
}
