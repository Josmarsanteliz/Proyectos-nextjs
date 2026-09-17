import { Progress } from "@/components/ui/progress";
import { Languages, ChevronRight } from "lucide-react";

export function EnglishLevel() {
  // Aquí puedes actualizar tu progreso real
  const currentProgress = 65; // Porcentaje hacia el C1
  const currentLevel = "B2+";
  const targetLevel = "C1 Advanced";

  return (
    <section className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <div className="rounded-full border border-primary/20 bg-primary/10 p-2">
              <Languages className="h-4 w-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Language Goal
            </span>
          </div>

          <h3 className="flex flex-wrap items-center gap-2 text-2xl font-bold">
            <span>{currentLevel}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-primary italic">{targetLevel}</span>
          </h3>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Perfeccionando la fluidez técnica para entornos de desarrollo
            internacionales.
          </p>
        </div>

        <div className="w-full max-w-xl space-y-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Progreso actual</span>
            <span className="font-semibold text-primary">{currentProgress}%</span>
          </div>

          <div className="rounded-full border border-white/10 bg-black/20 p-1.5">
            <Progress value={currentProgress} className="h-2.5 rounded-full bg-primary/10" />
          </div>

          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/70">
            <span>B2 Upper Intermediate</span>
            <span>C1 Proficiency</span>
          </div>
        </div>
      </div>
    </section>
  );
}
