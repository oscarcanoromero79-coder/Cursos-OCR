import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "NURBS Academy — Formación técnica en CATIA V5",
  description: "Cursos de diseño mecánico e ingeniería con CATIA V5.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-bg text-paper font-body">
        <Nav />
        {children}
        <footer className="border-t border-line/20 px-8 py-4 flex justify-between font-mono text-[10px] tracking-wide text-muted">
          <span>NURBS ACADEMY © 2026</span>
          <span>HECHO CON NEXT.JS + SUPABASE + STRIPE</span>
        </footer>
      </body>
    </html>
  );
}
