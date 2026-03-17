import { Progress } from "@/components/ui/progress";
import { Languages, ChevronRight } from "lucide-react";

export function EnglishLevel() {
  // Aquí puedes actualizar tu progreso real
  const currentProgress = 65; // Porcentaje hacia el C1
  const currentLevel = "B2+";
  const targetLevel = "C1 Advanced";

  return (
    <section className="p-6 rounded-3xl border border-primary/20 bg-card/30 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Info del Nivel */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Languages className="h-5 w-5" />
            <span className="text-sm font-bold uppercase tracking-widest">
              Language Goal
            </span>
          </div>
          <h3 className="text-2xl font-bold flex items-center gap-2">
            {currentLevel}{" "}
            <ChevronRight className="h-5 w-5 text-muted-foreground" />{" "}
            <span className="text-primary italic">{targetLevel}</span>
          </h3>
          <p className="text-muted-foreground text-sm max-w-xs">
            Perfeccionando la fluidez técnica para entornos de desarrollo
            internacionales.
          </p>
        </div>

        {/* Barra de Progreso */}
        <div className="flex-1 space-y-3">
          <div className="flex justify-between text-sm font-mono">
            <span className="text-muted-foreground">Progreso actual</span>
            <span className="text-primary">{currentProgress}%</span>
          </div>
          <Progress value={currentProgress} className="h-2 bg-primary/10" />
          <div className="flex justify-between text-[10px] uppercase tracking-tighter text-muted-foreground/50 font-bold">
            <span>B2 Upper Intermediate</span>
            <span>C1 Proficiency</span>
          </div>
        </div>
      </div>
    </section>
  );
}
