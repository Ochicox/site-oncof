import { Award, Clock, MonitorSmartphone } from "lucide-react";
import { features } from "@/data/content";

const icons = { award: Award, clock: Clock, device: MonitorSmartphone };

// Faixa com 3 diferenciais — [EDITÁVEL] itens em data/content.ts → features
export default function Features() {
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-3">
        {features.map((f) => {
          const Icon = icons[f.icon];
          return (
            <div key={f.title} className="flex items-start gap-4">
              <Icon className="mt-1 shrink-0 text-action" size={44} strokeWidth={1.5} />
              <div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-brand/75">{f.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
