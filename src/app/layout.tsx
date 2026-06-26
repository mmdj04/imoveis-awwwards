import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Éternel · Imóveis de Alto Padrão",
  description:
    "Descubra imóveis de exceção. Seleção exclusiva de residências de alto padrão em São Paulo, Rio de Janeiro e principais cidades do Brasil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
