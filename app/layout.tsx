import type { Metadata } from "next";
import "./globals.css";
import "./FallingStarts.css";
import { Navbar } from "@/components/navbar";
import { FallingStars } from "@/components/FallingStarts";

export const metadata: Metadata = {
  title: "Josmar Santeliz | Portafolio",
  description: "IT Student and Backend Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased selection:bg-primary/30 selection:text-primary bg-[#050505] relative min-h-screen">
        <FallingStars /> {/* 2. Renderízalo aquí */}
        <Navbar />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}