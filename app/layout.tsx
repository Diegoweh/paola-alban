import type { Metadata } from "next";
import { Anton, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.paolaayuda.com"),
  title: "Masterclass Invierte, Transforma y Gana | Paola Albán",
  description:
    "Aprende en vivo con Paola Albán a convertir oportunidades inmobiliarias en fuentes de ingreso. 13 de febrero 2027 · 100% online por Zoom.",
  icons: { icon: "/images/cropped-favicon3-192x192.png", apple: "/images/cropped-favicon3-180x180.png" },
  openGraph: {
    title: "Masterclass Invierte, Transforma y Gana — Paola Albán",
    description: "Aprende a convertir oportunidades inmobiliarias en fuentes de ingreso. En vivo por Zoom.",
    images: ["/images/paola-reviews.png"],
    locale: "es_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${anton.variable} ${jost.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-full bg-ink font-sans text-white">{children}</body>
    </html>
  );
}
