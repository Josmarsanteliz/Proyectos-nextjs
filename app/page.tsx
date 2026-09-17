import { Hero } from "@/components/hero";
import { TechStack } from "@/components/tech-stack";
import { ProjectList } from "@/components/project-list";
import { EnglishLevel } from "@/components/english-level";
import { BriefcaseBusiness, Code2, Sparkles, Terminal } from "lucide-react";
import { RevealWrapper } from "@/components/reveal-wrapper";

const highlights = [
  {
    title: "Backend con criterio",
    text: "Construyo servicios sólidos, estructuras limpias y lógica que escala sin complicarse.",
    icon: Code2,
  },
  {
    title: "Pensamiento de negocio",
    text: "Entiendo que cada proyecto debe resolver una necesidad real, no solo mostrar código.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Disciplina y mejora",
    text: "Me apoyo en la constancia, el detalle y la curiosidad para entregar mejores soluciones.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <div id="home" className="min-h-screen bg-transparent text-foreground font-sans relative">
      {/* CAPA DE ESTRELLAS: z-[-1] para que esté detrás de todo */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-1.5 h-1.5 bg-[#d4af37] rounded-full blur-[1px] animate-pulse"></div>
        <div className="absolute top-[65%] right-[20%] w-2 h-2 bg-[#d4af37] rounded-full blur-[2px] animate-pulse shadow-[0_0_15px_#d4af37]"></div>
        <div className="absolute top-[40%] left-[85%] w-1 h-1 bg-white rounded-full opacity-40"></div>
        <div className="absolute top-[85%] left-[30%] w-1 h-1 bg-white rounded-full opacity-20"></div>
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-28 space-y-16 sm:space-y-28">
        <RevealWrapper delay={0}>
          <Hero />
        </RevealWrapper>

        <div id="stack">
          <RevealWrapper delay={200}>
            <TechStack />
          </RevealWrapper>
        </div>

        <RevealWrapper delay={400}>
          <EnglishLevel />
        </RevealWrapper>

        <RevealWrapper delay={600}>
          <ProjectList />
        </RevealWrapper>

        {/* BANNER TRAYECTORIA (Sobre mí) */}
        <RevealWrapper delay={800}>
          <section
            id="about"
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-primary/20 bg-primary/10 p-6 sm:p-10 backdrop-blur-md scroll-mt-28"
          >
            <div className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-4">
                <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Sobre mí
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-primary italic">
                  Más allá del código
                </h3>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Mi trayectoria combina la atención al detalle de la vigilancia
                  CCTV, la comunicación estratégica de las ventas y la rigurosidad
                  del entrenamiento físico. Aplico esa misma disciplina para
                  dominar la arquitectura de software y construir soluciones que
                  realmente resuelven problemas.
                </p>
              </div>

              <div className="grid gap-3">
                {highlights.map(({ title, text, icon: Icon }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/10 bg-black/20 p-4"
                  >
                    <div className="mb-2 inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h4 className="mb-1 text-sm font-bold text-foreground">
                      {title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Terminal
              size={140}
              className="absolute -right-8 -bottom-8 opacity-5 text-primary sm:-right-16 sm:-bottom-16"
            />
          </section>
        </RevealWrapper>
      </main>

      <footer className="relative z-10 py-12 border-t border-white/5 text-center text-muted-foreground text-sm">
        <p>© 2026 Josmar Santeliz. Barquisimeto, Venezuela.</p>
      </footer>
    </div>
  );
}
