import { MetadataRoute } from "next";

const base = process.env.PUBLIC_DOMAIN as string;

const projectSlugs = [
  "roleminer",
  "patchproof",
  "proofline",
  "palmorrery",
  "talentyz",
  "mon-constat-digital",
  "alzcare",
  "igamez",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...projectSlugs.map((slug) => ({
      url: `${base}/project/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
