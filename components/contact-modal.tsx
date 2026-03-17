import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";

export function ContactModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full md:w-auto border-primary/50 text-primary hover:bg-primary/10 h-9 px-4 font-bold rounded-xl md:rounded-full transition-all active:scale-95"
        >
          Contacto
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-card border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold tracking-tighter">
            HABLEMOS DE <span className="text-primary italic">SOFTWARE</span>
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            ¿Tienes un proyecto en mente o buscas un desarrollador .NET?
            Conéctate conmigo.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Opción WhatsApp (Muy útil en Venezuela) */}
          <a
            href="https://wa.me/584124484182?text=Hola%20Josmar,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo%20sobre%20un%20proyecto%20de%20desarrollo."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/25 transition-all group"
          >
            <div className="p-2 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <MessageSquare size={20} />
            </div>
            <div className="text-left">
              <p className="font-bold text-sm text-foreground">
                WhatsApp Directo
              </p>
              <p className="text-xs text-muted-foreground italic">
                Barquisimeto, Lara
              </p>
            </div>
          </a>

          {/* Opción LinkedIn */}
          <a
            href="https://www.linkedin.com/in/josmar-antonio-santeliz-gonzalez-126365246/?locale=en"
            target="_blank"
            className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/40 transition-all group"
          >
            <Linkedin className="text-primary group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <p className="font-bold text-sm">LinkedIn</p>
              <p className="text-xs text-muted-foreground">
                Conecta profesionalmente
              </p>
            </div>
          </a>

          {/* Opción Email */}
          <a
            href="mailto:tu_correo@example.com"
            className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/40 transition-all group"
          >
            <Mail className="text-primary group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <p className="font-bold text-sm">Email</p>
              <p className="text-xs text-muted-foreground">
                Consultas formales
              </p>
            </div>
          </a>
        </div>

        <div className="text-center text-[10px] text-muted-foreground uppercase tracking-widest mt-2">
          Barquisimeto, Venezuela 🇻🇪
        </div>
      </DialogContent>
    </Dialog>
  );
}
