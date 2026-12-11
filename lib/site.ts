/**
 * Project identity in one place: the name, the public URL, and who built it.
 * Every surface that credits the project (metadata, footer, README) reads from here.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://shoe-forge-lokesh.vercel.app";

export const SITE = {
  name: "Shoe Forge",
  tagline: "Design a sneaker part by part, in real-time 3D.",
  description:
    "Pick any part of a real 3D sneaker, give it real leather, suede, knit or patent, and make the pair nobody else has.",
  url: rawUrl.replace(/\/+$/, ""),
  repo: "https://github.com/lokesh12dev/shoe-forge",
  author: {
    name: "M. Lokesh",
    github: "https://github.com/lokesh12dev",
    portfolio: "https://lokesh-online-three.vercel.app/pro",
  },
} as const;
