import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsDownloadsContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsDownloads } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Brochure and Downloads",
  description: admissionsDownloads.header.description,
  path: "/admissions/downloads",
});

export default function AdmissionsDownloadsPage() {
  const { header, cta } = admissionsDownloads;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsDownloadsContent />
    </AdmissionsPageShell>
  );
}
