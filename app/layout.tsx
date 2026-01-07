import type { Metadata } from "next";
// Fix: Import React to resolve 'Cannot find namespace React' error for React.ReactNode type.
import React from "react";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Sowbrand - Gestão Têxtil Inteligente",
  description: "Compare malhas e tome as melhores decisões de compra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
