import type { MetadataRoute } from "next";
import { SEO_DESCRIPTION } from "./config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Masterclass Invierte, Transforma y Gana — Paola Albán",
    short_name: "Paola Albán",
    description: SEO_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#070605",
    theme_color: "#070605",
    lang: "es",
    icons: [
      { src: "/images/cropped-favicon3-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/cropped-favicon3-270x270.png", sizes: "270x270", type: "image/png" },
    ],
  };
}
