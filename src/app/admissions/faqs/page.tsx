import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsFaqsContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsFaqs } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admissions FAQ",
  description: admissionsFaqs.header.description,
  path: "/admissions/faqs",
});

export default function AdmissionsFaqsPage() {
  const { header, cta } = admissionsFaqs;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsFaqsContent />
    </AdmissionsPageShell>
  );
}
