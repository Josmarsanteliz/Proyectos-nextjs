"use client";

import { useState } from "react";
import { Menu, X, Code2, User, Briefcase, Terminal } from "lucide-react";
import { ContactModal } from "./contact-modal"; // <--- Importa tu modal aquí

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#", icon: <Terminal size={18} /> },
    { name: "Stack", href: "#stack", icon: <Code2 size={18} /> },
    { name: "Proyectos", href: "#projects", icon: <Briefcase size={18} /> },
    { name: "Sobre mí", href: "#about", icon: <User size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-xl border border-primary/20 rounded-2xl px-4 py-3 flex items-center justify-between shadow-lg shadow-black/50">
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.4)]">
              <span className="text-black font-black text-xs">JS</span>
            </div>
            <span className="font-bold text-primary tracking-tight hidden xs:block">
              Santeliz
            </span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* BOTÓN CONTACTO (Desktop) - ¡AQUÍ PONEMOS EL MODAL! */}
          <div className="hidden md:block">
            <ContactModal />
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden p-1 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE DROPDOWN */}
        {isOpen && (
          <div className="md:hidden mt-2 bg-black/95 backdrop-blur-2xl border border-primary/20 rounded-2xl p-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors py-2"
              >
                <span className="text-primary">{link.icon}</span>
                <span className="font-medium">{link.name}</span>
              </a>
            ))}
            <div className="pt-2 border-t border-primary/10">
              {/* MODAL TAMBIÉN EN MÓVIL */}
              <ContactModal />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
