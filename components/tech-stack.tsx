import {
  Monitor,
  Server,
  Layout,
  Database,
  Code2,
  Cpu,
  Globe,
  Shield,
  Layers,
} from "lucide-react";

export function TechStack() {
  const skills = [
    {
      title: "React / Vite / Astro",
      level: "Frontend",
      icon: <Layout className="h-4 w-4" />,
    },
    {
      title: "TypeScript / JS",
      level: "Language",
      icon: <Code2 className="h-4 w-4" />,
    },
    {
      title: "C# / .NET",
      level: "Backend",
      icon: <Server className="h-4 w-4" />,
    },
    {
      title: "Supabase / PostgreSQL",
      level: "Database",
      icon: <Database className="h-4 w-4" />,
    },
    {
      title: "Node.js / Express",
      level: "Runtime / API",
      icon: <Globe className="h-4 w-4" />,
    },
    {
      title: "Tailwind CSS / Shadcn",
      level: "UI Styling",
      icon: <Layers className="h-4 w-4" />,
    },
    {
      title: "Git / GitHub",
      level: "Version Control",
      icon: <Shield className="h-4 w-4" />,
    },
    {
      title: "Entity Framework",
      level: "ORM",
      icon: <Cpu className="h-4 w-4" />,
    },
  ];

  const duplicatedSkills = [...skills, ...skills];

  return (
    <section className="space-y-8 overflow-hidden py-4" id="stack">
      <h2 className="text-3xl font-bold flex items-center gap-3 px-2">
        <Monitor className="text-primary" /> Stack Tecnológico
      </h2>

      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="tech-marquee flex gap-6 py-8">
          {duplicatedSkills.map((skill, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-36 sm:w-48 p-3 sm:p-4 rounded-xl border border-border bg-card/40 tech-card-hover cursor-default"
            >
              <div className="flex items-center gap-2 mb-1 text-primary">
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