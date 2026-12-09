import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.home.title,
    short_name: siteConfig.footer.siteName,
    description: siteConfig.home.description,
    start_url: "/",
    display: "browser",
    background_color: "#F8F9FB",
    theme_color: "#0F1B2D",
    icons: [
      {
        src: "/icon.jpeg",
        sizes: "437x318",
        type: "image/jpeg",
      },
    ],
  };
}
