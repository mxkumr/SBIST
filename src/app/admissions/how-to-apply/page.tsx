import type { Metadata } from "next";
import { AdmissionsPageShell } from "@/components/sections/admissions/AdmissionsPageShell";
import { AdmissionsHowToApplyContent } from "@/components/sections/admissions/AdmissionsPages";
import { admissionsHowToApply } from "@/lib/admissions-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "How to Apply",
  description: admissionsHowToApply.header.description,
  path: "/admissions/how-to-apply",
});

export default function AdmissionsHowToApplyPage() {
  const { header, cta } = admissionsHowToApply;

  return (
    <AdmissionsPageShell
      title={header.title}
      description={header.description}
      breadcrumbs={header.breadcrumbs}
      cta={cta}
    >
      <AdmissionsHowToApplyContent />
    </AdmissionsPageShell>
  );
}
