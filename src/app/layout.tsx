import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { BASE, asset } from "@/content/asset";
import "./globals.css";

const font = Inter_Tight({ subsets: ["latin"], variable: "--font", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://waldyrmorais.com.br"),
  title: "Waldyr Morais | Fotografia e vídeo de rua",
  description: "Shows, backstage, videoclipes e filmes. Araguari, Uberlândia e onde o rolê chamar.",
  openGraph: { images: [asset("/midia/waldyr3.jpg")], locale: "pt_BR", type: "website" },
  // A prévia no GitHub Pages não deve aparecer no Google.
  robots: BASE ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#080808" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={font.variable}>
      <body>
        <noscript><style>{`.intro{display:none!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
