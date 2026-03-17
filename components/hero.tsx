import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

export function Hero() {
  return (
    <section className="space-y-6 pt-8 text-center md:text-left">
      <Badge
        variant="outline"
        className="border-primary/50 text-primary px-3 py-1"
      >
        IT Student & Backend Developer
      </Badge>
      <h1 className="text-6xl md:text-7xl font-black tracking-tighter">
        JOSMAR <span className="text-primary italic">SANTELIZ</span>
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed mx-auto md:mx-0">
        Especializándome en{" "}
        <span className="text-foreground font-bold underline decoration-primary/50">
          C# y ASP.NET Core
        </span>
        . Apasionado por el código limpio y la disciplina del gimnasio.
      </p>
      <div className="flex gap-4 pt-4 justify-center md:justify-start">
        <a href="#proyectos" rel="noopener noreferrer">
          <Button className="bg-primary text-primary-foreground hover:opacity-90 font-bold px-8">
            Ver Proyectos
          </Button>
        </a>
        <a
          href="https://github.com/Josmarsanteliz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 px-8"
          >
            <Github className="mr-2 h-4 w-4" />
            Mi GitHub
          </Button>
        </a>
      </div>
    </section>
  );
}
