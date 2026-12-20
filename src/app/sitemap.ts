import type { MetadataRoute } from "next";
import { getAllDepartmentSlugs } from "@/lib/departments-content";
import { siteUrl } from "@/lib/seo";

const routes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about/leadership", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/approvals/aicte", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/approvals/biher", changeFrequency: "monthly", priority: 0.8 },
  { path: "/academics", changeFrequency: "weekly", priority: 0.9 },
  { path: "/academics/academic-calendar", changeFrequency: "monthly", priority: 0.75 },
  { path: "/academics/academic-schedule", changeFrequency: "monthly", priority: 0.75 },
  { path: "/academics/regulations", changeFrequency: "monthly", priority: 0.75 },
  { path: "/academics/syllabus", changeFrequency: "monthly", priority: 0.75 },
  { path: "/admissions", changeFrequency: "weekly", priority: 0.9 },
  { path: "/admissions/2027-28", changeFrequency: "weekly", priority: 0.85 },
  { path: "/admissions/programmes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/admissions/how-to-apply", changeFrequency: "monthly", priority: 0.8 },
  { path: "/admissions/fees-financial-assistance", changeFrequency: "monthly", priority: 0.75 },
  { path: "/admissions/downloads", changeFrequency: "monthly", priority: 0.75 },
  { path: "/admissions/faqs", changeFrequency: "monthly", priority: 0.75 },
  { path: "/admissions/enquiry", changeFrequency: "monthly", priority: 0.8 },
  { path: "/departments", changeFrequency: "weekly", priority: 0.9 },
  { path: "/campus-life", changeFrequency: "weekly", priority: 0.8 },
  { path: "/sbiol", changeFrequency: "weekly", priority: 0.8 },
  { path: "/sbsb", changeFrequency: "weekly", priority: 0.7 },
  { path: "/careers", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  ...getAllDepartmentSlugs().map((slug) => ({
    path: `/departments/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
