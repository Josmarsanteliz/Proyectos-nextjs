import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail, MessageSquare } from "lucide-react";

export function ContactModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="h-9 w-full rounded-xl border-primary/50 px-4 font-bold text-primary transition-all active:scale-95 hover:bg-primary/10 md:w-auto md:rounded-full"
        >
          Contacto
        </Button>
      </DialogTrigger>
      <DialogContent className="overflow-hidden border border-primary/20 bg-[#0b0b0b]/95 p-0 shadow-[0_0_40px_rgba(212,175,55,0.10)] backdrop-blur-xl sm:max-w-[440px]">
        <div className="border-b border-primary/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent_60%)] p-5">
          <DialogHeader className="space-y-3 text-left">
            <span className="inline-flex w-fit rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              Disponible
            </span>
            <DialogTitle className="text-2xl font-black tracking-tighter text-white">
              HABLEMOS DE <span className="text-primary italic">SOFTWARE</span>
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              ¿Tienes un proyecto en mente o buscas un desarrollador con enfoque
              en backend, APIs y experiencias web limpias?
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="grid gap-3 p-5">
          <a
            href="https://wa.me/584124484182?text=Hola%20Josmar,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo%20sobre%20un%20proyecto%20de%20desarrollo."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-primary/20 bg-primary/10 p-4 transition-all hover:bg-primary/15"
          >
            <div className="rounded-full bg-primary/15 p-2.5 text-primary transition-all group-hover:bg-primary group-hover:text-black">
              <MessageSquare size={18} />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">WhatsApp Directo</p>
              <p className="text-xs text-muted-foreground">Barquisimeto, Lara</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/josmar-antonio-santeliz-gonzalez-126365246/?locale=en"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-4 transition-all hover:border-primary/40 hover:bg-secondary/50"
          >
            <div className="rounded-full bg-primary/10 p-2.5 text-primary transition-all group-hover:scale-105">
              <Linkedin size={18} />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">LinkedIn</p>
              <p className="text-xs text-muted-foreground">Conecta profesionalmente</p>
            </div>
          </a>

          <a
            href="mailto:tu_correo@example.com"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-4 transition-all hover:border-primary/40 hover:bg-secondary/50"
          >
            <div className="rounded-full bg-primary/10 p-2.5 text-primary transition-all group-hover:scale-105">
              <Mail size={18} />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Email</p>
              <p className="text-xs text-muted-foreground">Consultas formales</p>
            </div>
          </a>
        </div>

        <div className="border-t border-primary/10 px-5 py-3 text-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Barquisimeto, Venezuela 🇻🇪
        </div>
      </DialogContent>
    </Dialog>
  );
}
