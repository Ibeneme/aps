import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "ARIAD",
    description: "Psychological & neuropsychological evaluations in Dallas and Houston, TX.",
    start_url: "/en",
    display: "standalone",
    background_color: "#f6f6f3",
    theme_color: "#006d77",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
