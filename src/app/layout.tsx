import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgendaPro — Agendamento inteligente",
  description: "Plataforma moderna para gestão de agendas e atendimentos.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
