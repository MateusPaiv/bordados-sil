import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bordados da Sil | Bordados personalizados em Curitiba",
  description: "Bordados personalizados feitos com amor e carinho em Curitiba.",
  openGraph: {
    title: "Bordados da Sil",
    description: "Bordados personalizados feitos com amor e carinho em Curitiba.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bordados da Sil",
    description: "Bordados personalizados feitos com amor e carinho em Curitiba.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
