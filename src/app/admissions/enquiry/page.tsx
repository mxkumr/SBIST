import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsEnquiryContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsEnquiry } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admission Enquiry",
  description: admissionsEnquiry.header.description,
  path: "/admissions/enquiry",
});

export default function AdmissionsEnquiryPage() {
  const { header, cta } = admissionsEnquiry;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsEnquiryContent />
    </AdmissionsPageShell>
  );
}
