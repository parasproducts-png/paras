import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Paras Products — B2B Printing Inks & Industrial Materials",
    short_name: "Paras Products",
    description:
      "Where Chemistry meets creativity. Authorised Channel Partner for offset, flexo, web, digital and UV inks, pressroom chemicals, digital media, PET/PP & paper rolls, and Paras Ink Matching Centre. Delivery across India.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f9fc",
    theme_color: "#1b2438",
    lang: "en-IN",
    categories: ["business", "productivity", "utilities"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
