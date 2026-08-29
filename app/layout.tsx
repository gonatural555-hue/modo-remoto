import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-mr-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-mr-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-mr-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modo Remoto | Empezá a trabajar online y viví viajando",
  description:
    "Aprendé los primeros pasos para buscar oportunidades de trabajo online, comenzar como freelance y organizar una vida viajando con Modo Remoto.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body
        className={`${bricolageGrotesque.variable} ${manrope.variable} ${caveat.variable} mode-remote-root min-h-screen bg-mr-warm-white font-mr-body text-mr-soft-black antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
