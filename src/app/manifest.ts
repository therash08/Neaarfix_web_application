import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NearFix — Sylhet Home Services & Repair Marketplace",
    short_name: "NearFix",
    description:
      "Location-based home service marketplace for Sylhet City, Bangladesh — household maintenance, repair, cleaning, and installation.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#123B67",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
