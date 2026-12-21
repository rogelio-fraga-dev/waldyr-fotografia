import { Inter_Tight } from "next/font/google";
import "./base.css";

const font = Inter_Tight({ subsets: ["latin"], variable: "--font", display: "swap" });

/** Casca comum: idioma, fonte e estilos base. */
export function Document({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
