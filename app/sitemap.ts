import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const ROUTES: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/call-for-papers", priority: 0.95, changeFrequency: "weekly" },
  { path: "/registration", priority: 0.95, changeFrequency: "weekly" },
  { path: "/camera-ready-submission", priority: 0.9, changeFrequency: "weekly" },
  { path: "/keynote-speakers", priority: 0.9, changeFrequency: "weekly" },
  { path: "/committee/organizing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/committee/technical", priority: 0.75, changeFrequency: "monthly" },
  { path: "/committee/advisory", priority: 0.75, changeFrequency: "monthly" },
  { path: "/abstract-proceedings", priority: 0.75, changeFrequency: "monthly" },
  { path: "/student-volunteers", priority: 0.65, changeFrequency: "monthly" },
  { path: "/directions", priority: 0.75, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cmt-acknowledgement", priority: 0.5, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
