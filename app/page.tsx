import { Hero } from "@/components/hero";
import { TechStack } from "@/components/tech-stack";
import { ProjectList } from "@/components/project-list";
import { EnglishLevel } from "@/components/english-level";
import { Terminal } from "lucide-react";
import { RevealWrapper } from "@/components/reveal-wrapper";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans relative">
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
          <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-primary/10 p-6 sm:p-10 border border-primary/20 backdrop-blur-md">
            <div className="relative z-10 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-primary italic">
                Más allá del código
              </h3>
              <p className="text-muted-foreground max-w-2xl text-base sm:text-lg leading-relaxed">
                Mi trayectoria combina la atención al detalle de la vigilancia
                CCTV, la comunicación estratégica de las ventas y la rigurosidad
                del entrenamiento físico. Aplico esa misma disciplina para
                dominar la arquitectura de software.
              </p>
            </div>
            {/* Ajustamos el tamaño del icono para que no tape el texto en móvil */}
            <Terminal
              size={140}
              className="absolute -right-8 -bottom-8 sm:-right-16 sm:-bottom-16 opacity-5 text-primary"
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
