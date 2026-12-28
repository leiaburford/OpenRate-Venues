import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OpenRate Venues",
    short_name: "OpenRate",
    description:
      "Independent wedding-venue pricing directory with starting prices, Saturday ranges, guest capacity, and BYO policies published up front.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f3",
    theme_color: "#2b2824",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
