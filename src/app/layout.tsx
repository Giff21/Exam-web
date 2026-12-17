import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Projet Examen — CRUD Next.js",
  description: "Next.js + PostgreSQL + Drizzle ORM + Docker + Apache2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
