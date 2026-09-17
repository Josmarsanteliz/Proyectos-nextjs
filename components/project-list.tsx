"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink, Github, X } from "lucide-react";

const techIconMap: Record<string, string> = {
  React: "⚛️",
  Vite: "⚡",
  "Tailwind CSS": "🎨",
  Supabase: "🗄️",
  Astro: "🚀",
  Cheerio: "🧹",
  TypeScript: "TS",
  "Node.js": "🟢",
  DolarAPI: "💱",
  "Next.js": "▲",
  PostgreSQL: "🐘",
  SQLite: "🪵",
  "Shadcn UI": "🧩",
};

export function ProjectList() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  const projects = [
    {
      title: "Kanban Task Manager",
      description:
        "Aplicación estilo Trello para la gestión de tareas con tableros interactivos, autenticación y persistencia de datos con SQLite y Node.js.",
      tags: ["React", "Vite", "Tailwind CSS", "SQLite", "Node.js"],
      liveUrl: "https://josmarsdev.me/",
      githubUrl: "https://github.com/Josmarsanteliz/Kanban-prueba",
      badge: "Fullstack",
      image: "/proyectos/kanban.png",
      details: [
        "Tableros y columnas personalizables",
        "Gestión de tareas con estados y flujo visual",
        "Backend con Node.js y SQLite para persistencia",
      ],
    },
    {
      title: "Tu Canasta (Comparador de Precios)",
      description:
        "Plataforma de comparación de precios de supermercados utilizando web scraping para rastrear costos y almacenar datos estructurados.",
      tags: ["Astro", "Tailwind CSS", "Supabase", "Cheerio"],
      liveUrl: "https://jdevcanasta.netlify.app/",
      githubUrl: "https://github.com/Josmarsanteliz/Mi-canasta",
      badge: "Web Scraping",
      image: "/proyectos/micanasta.png",
      details: [
        "Comparación inteligente de precios",
        "Scraping de supermercados para información actualizada",
        "Diseño rápido y enfocado en experiencia de compra",
      ],
    },
    {
      title: "Tasas de Cambio en Tiempo Real",
      description:
        "Monitor de tasas de cambio (BCV y divisas) con consumo de APIs en tiempo real, tipado estricto y diseño responsivo.",
      tags: ["React", "TypeScript", "Node.js", "DolarAPI"],
      liveUrl: "https://jdevtasasdecambiove.netlify.app/",
      githubUrl: "https://github.com/Josmarsanteliz/Cambio-de-moneda",
      badge: "API & TypeScript",
      image: "/proyectos/tasascambio.png",
      details: [
        "Consulta de tasas en tiempo real",
        "Visualización clara y actualizada por divisa",
        "Interface moderna con enfoque en datos y lectura rápida",
      ],
    },
  ];

  return (
    <section className="space-y-8 py-8" id="projects">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Proyectos Destacados</h2>
        <p className="text-muted-foreground">
          Una selección de mis desarrollos más recientes enfocados en web moderna y bases de datos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="group flex flex-col justify-between rounded-xl border border-border bg-card/60 p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(212,175,55,0.12)]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {project.badge}
                </span>
              </div>

              <div className="overflow-hidden rounded-lg border border-border bg-black/20">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/10 bg-primary/5 px-2 py-1 text-[10px] font-medium text-muted-foreground"
                  >
                    <span aria-hidden="true">{techIconMap[tag] ?? "🔧"}</span>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-border/50 pt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button size="sm" className="w-full gap-1.5">
                  <ExternalLink className="h-3.5 w-3.5" /> Ver Demo
                </Button>
              </a>

              <Button
                type="button"
                size="sm"
                variant="outline"
                className="gap-1.5"
                onClick={() => setSelectedProject(project)}
              >
                <ArrowRight className="h-3.5 w-3.5" /> Detalles
              </Button>
            </div>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-primary/20 bg-[#0b0b0b]/95 shadow-[0_0_40px_rgba(212,175,55,0.12)]">
            <button
              type="button"
              aria-label="Cerrar proyecto"
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/50 p-2 text-white transition hover:border-primary/40 hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative border-b border-primary/10">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-52 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/40 to-transparent" />
            </div>

            <div className="space-y-5 p-5">
              <div className="space-y-3 text-left">
                <span className="inline-flex w-fit rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {selectedProject.badge}
                </span>
                <h3 className="text-2xl font-black tracking-tighter text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/10 bg-primary/5 px-2 py-1 text-[10px] font-medium text-muted-foreground"
                  >
                    <span aria-hidden="true">{techIconMap[tag] ?? "🔧"}</span>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="rounded-2xl border border-border bg-secondary/30 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Qué incluye
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {selectedProject.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button className="w-full gap-1.5">
                    <ExternalLink className="h-3.5 w-3.5" /> Ver demo
                  </Button>
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-1.5">
                    <Github className="h-3.5 w-3.5" /> Código
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}