import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mariano Arias — Backend & Full Stack",
  description:
    "Portfolio de Mariano Arias, Técnico Superior en Desarrollo de Software. Backend, desarrollo full stack, proyectos y soluciones audiovisuales con IA.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${plexMono.variable} bg-bg text-paper font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
