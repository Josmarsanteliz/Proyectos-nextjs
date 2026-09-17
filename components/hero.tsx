import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.02] p-6 pt-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm md:p-8">
      <div className="absolute -left-12 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative space-y-6 text-center md:text-left">
        <Badge
          variant="outline"
          className="border-primary/30 bg-primary/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary"
        >
          JDEV · Fullstack Developer
        </Badge>

        <h1 className="text-5xl font-black tracking-[-0.06em] md:text-7xl">
          <span className="block text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.1)]">
            JOSMAR
          </span>
          <span className="block text-primary italic drop-shadow-[0_0_25px_rgba(212,175,55,0.25)]">
            SANTELIZ
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-xl leading-relaxed text-muted-foreground md:mx-0">
          Construyo experiencias web modernas con{" "}
          <span className="font-bold text-foreground underline decoration-primary/60 decoration-2 underline-offset-4">
            React, Astro, TypeScript y .NET
          </span>
          . Enfocado en rendimiento, claridad y soluciones que funcionan.
        </p>

        <div className="flex justify-center gap-4 pt-4 md:justify-start">
          <a href="#projects" rel="noopener noreferrer">
            <Button className="bg-primary px-8 font-bold text-primary-foreground shadow-[0_0_25px_rgba(212,175,55,0.25)] transition-all hover:-translate-y-0.5 hover:opacity-95">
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
              className="border-primary/40 bg-transparent px-8 text-primary transition-all hover:-translate-y-0.5 hover:bg-primary/10"
            >
              <Github className="mr-2 h-4 w-4" />
              Mi GitHub
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}