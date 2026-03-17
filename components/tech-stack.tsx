import {
  Monitor,
  Server,
  Layout,
  Database,
  Code2,
  Cpu,
  Globe,
  Shield,
} from "lucide-react";

export function TechStack() {
  const skills = [
    {
      title: "C# / .NET",
      level: "Backend",
      icon: <Server className="h-4 w-4" />,
    },
    {
      title: "React / Next.js",
      level: "Frontend",
      icon: <Layout className="h-4 w-4" />,
    },
    {
      title: "SQL Server",
      level: "Database",
      icon: <Database className="h-4 w-4" />,
    },
    {
      title: "JavaScript",
      level: "Ecosystem",
      icon: <Code2 className="h-4 w-4" />,
    },
    {
      title: "Entity Framework",
      level: "ORM",
      icon: <Cpu className="h-4 w-4" />,
    },
    {
      title: "ASP.NET Core",
      level: "Web API",
      icon: <Globe className="h-4 w-4" />,
    },
    {
      title: "Git / GitHub",
      level: "Version Control",
      icon: <Shield className="h-4 w-4" />,
    },
  ];

  // Duplicamos la lista para el efecto infinito
  const duplicatedSkills = [...skills, ...skills];

  return (
    <section className="space-y-8 overflow-hidden py-4">
      <h2 className="text-3xl font-bold flex items-center gap-3 px-2">
        <Monitor className="text-primary" /> Stack Tecnológico
      </h2>

      {/* Contenedor con máscara de desvanecimiento en los bordes */}
      <div className="relative w-full overflow-hidden pause-on-hover [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-infinite-scroll flex gap-6 py-8">
          {duplicatedSkills.map((skill, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-36 sm:w-48 p-3 sm:p-4 rounded-xl border border-border bg-card/40 tech-card-hover cursor-default"
            >
              <div className="flex items-center gap-2 mb-1 text-primary">
                {/* Achicamos un poco el icono en móvil */}
                <div className="scale-90 sm:scale-100">{skill.icon}</div>
                <span className="font-bold text-xs sm:text-sm tracking-tight">
                  {skill.title}
                </span>
              </div>
              <p className="text-[8px] sm:text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                {skill.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
