import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsOverviewContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsOverview } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admissions",
  description: admissionsOverview.header.description,
  path: "/admissions",
});

export default function AdmissionsPage() {
  const { header, cta } = admissionsOverview;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsOverviewContent />
    </AdmissionsPageShell>
  );
}
