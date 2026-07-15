import type { MetadataRoute } from "next";
import { SITE_NAME, TAGLINE } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — ${TAGLINE}`,
    short_name: SITE_NAME,
    description:
      "UniformDirect is developing a complete uniform service for independent international schools.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F5F0",
    theme_color: "#101C2E",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
