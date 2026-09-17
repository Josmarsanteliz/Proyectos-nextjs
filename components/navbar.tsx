"use client";

import { useState } from "react";
import { Menu, X, Code2, User, Briefcase, Terminal } from "lucide-react";
import { ContactModal } from "./contact-modal"; // <--- Importa tu modal aquí

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#home", icon: <Terminal size={18} /> },
    { name: "Stack", href: "#stack", icon: <Code2 size={18} /> },
    { name: "Proyectos", href: "#projects", icon: <Briefcase size={18} /> },
    { name: "Sobre mí", href: "#about", icon: <User size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/35 px-3 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <span className="text-[9px] font-black tracking-[0.18em] text-primary">
                J
              </span>
            </div>
            <span className="hidden text-sm font-semibold tracking-tight text-white xs:block">
              Santeliz
            </span>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <ContactModal />
          </div>

          <button
            className="rounded-full border border-white/10 bg-white/5 p-2 text-primary md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-black/90 p-4 backdrop-blur-2xl md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 py-2.5 text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="text-primary">{link.icon}</span>
                <span className="font-medium">{link.name}</span>
              </a>
            ))}
            <div className="border-t border-white/10 pt-3">
              <ContactModal />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
