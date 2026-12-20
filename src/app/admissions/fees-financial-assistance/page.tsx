import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsFeesContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsFees } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Fees and Financial Assistance",
  description: admissionsFees.header.description,
  path: "/admissions/fees-financial-assistance",
});

export default function AdmissionsFeesPage() {
  const { header, cta } = admissionsFees;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsFeesContent />
    </AdmissionsPageShell>
  );
}
