import type { MetadataRoute } from "next";

const base = "https://dev-community-by-majd-maroun.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/blogs", "/communities", "/about", "/privacy", "/terms"].map((path) => ({
    url: base + path,
  }));
}
