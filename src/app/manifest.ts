import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Paras Products — B2B Printing Inks & Industrial Materials",
    short_name: "Paras Products",
    description:
      "Authorised B2B supplier of offset inks, flexo & gravure liquid inks, LED-UV systems, digital print media, pressroom chemicals, and custom Pantone Ink Kitchen shade matching.",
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
