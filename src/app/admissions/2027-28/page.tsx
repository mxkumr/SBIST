import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsYearContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsYear } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admissions 2027-28",
  description: admissionsYear.header.description,
  path: "/admissions/2027-28",
});

export default function AdmissionsYearPage() {
  const { header, cta } = admissionsYear;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsYearContent />
    </AdmissionsPageShell>
  );
}
