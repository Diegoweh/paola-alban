import type { Metadata, Viewport } from "next";
import { Anton, Cormorant_Garamond, Jost } from "next/font/google";
import { SEO_DESCRIPTION, SEO_TITLE, SITE_NAME, SITE_URL } from "./config";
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
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Paola Albán", url: "https://www.paolaalban.com" }],
  creator: "Paola Albán",
  publisher: "Paola Albán",
  keywords: [
    "Paola Albán",
    "masterclass bienes raíces",
    "invertir en bienes raíces en Estados Unidos",
    "inversión inmobiliaria en español",
    "Tax Lien",
    "Tax Deed",
    "remates de propiedades",
    "Fix and Flip",
    "método BRRRR",
    "Sección 8",
    "financiamiento con ITIN",
    "Invierte Transforma y Gana",
  ],
  alternates: { canonical: "/" },
  category: "education",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "es_US",
    title: "Masterclass Invierte, Transforma y Gana — Paola Albán",
    description:
      "Aprende en vivo a convertir oportunidades inmobiliarias en fuentes de ingreso. 13 de febrero 2027 · 100% online por Zoom.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Masterclass Invierte, Transforma y Gana — Paola Albán",
    description: "Aprende en vivo a invertir en bienes raíces en Estados Unidos. 13 de febrero 2027 · Online por Zoom.",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#070605",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${anton.variable} ${jost.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-full bg-ink font-sans text-white">{children}</body>
    </html>
  );
}
