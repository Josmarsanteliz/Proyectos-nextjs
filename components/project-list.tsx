import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Terminal, Code2, Dumbbell } from "lucide-react";

// 1. Definimos los datos fuera del componente para que sea fácil de actualizar
const projects = [
  {
    title: "Digital Wallet Simulator",
    description:
      "Un simulador de billetera digital desarrollado íntegramente en C# para practicar lógica de transacciones y manejo de datos.",
    tag: "Backend",
    icon: <Code2 className="h-5 w-5 text-primary" />,
  },
  {
    title: "Fitness Tracker Pro",
    description:
      "Aplicación para gestionar rutinas de entrenamiento y nutrición, construida para optimizar el rendimiento físico.",
    tag: "Fullstack",
    icon: <Dumbbell className="h-5 w-5 text-primary" />,
  },
];

// 2. Componente de la Tarjeta (Responsabilidad Única: Mostrar un proyecto)
function ProjectCard({ title, description, tag, icon }: any) {
  return (
    <Card className="glow-card bg-card/60 border-border/50 backdrop-blur-md overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">{icon}</div>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
        </div>
        <Badge
          variant="secondary"
          className="bg-secondary/50 text-secondary-foreground border border-primary/20"
        >
          {tag}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed text-lg">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

// 3. Componente Principal (Responsabilidad: Organizar la sección)
export function ProjectList() {
  return (
    <section id="proyectos" className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <Terminal className="text-primary" /> Bitácora Digital
        </h2>
        <div className="h-[1px] flex-grow bg-border ml-6 hidden md:block" />
      </div>

      <div className="grid gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}
