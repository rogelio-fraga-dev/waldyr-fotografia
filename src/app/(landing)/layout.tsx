import type { Metadata, Viewport } from "next";
import { Document } from "@/shared/Document";
import { PREVIEW, asset } from "@/shared/asset";
import "@/landing/styles/index.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://waldyrmorais.com.br"),
  title: "Waldyr Morais | Fotografia e vídeo de rua",
  description: "Shows, backstage, videoclipes e filmes. Araguari, Uberlândia e onde o rolê chamar.",
  openGraph: { images: [asset("/midia/waldyr/waldyr3.jpg")], locale: "pt_BR", type: "website" },
  // A prévia no GitHub Pages não deve aparecer no Google.
  robots: PREVIEW ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#080808" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Document>
      <noscript><style>{`.intro{display:none!important}`}</style></noscript>
      {children}
    </Document>
  );
}
