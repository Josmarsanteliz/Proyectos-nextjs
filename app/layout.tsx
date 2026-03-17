import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";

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
      <body className="antialiased selection:bg-primary/30 selection:text-primary bg-[#050505]">
        <Navbar />
        {/* Sin padding-top aquí, ya lo manejamos en el home */}
        {children}
      </body>
    </html>
  );
}
