import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsProgrammesContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsProgrammesPage } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Programmes and Eligibility",
  description: admissionsProgrammesPage.header.description,
  path: "/admissions/programmes",
});

export default function AdmissionsProgrammesPage() {
  const { header, cta } = admissionsProgrammesPage;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsProgrammesContent />
    </AdmissionsPageShell>
  );
}
