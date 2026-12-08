import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { HashScroll } from "@/components/layout/HashScroll";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { AicteApprovalMainSection } from "@/components/sections/approvals/AicteApprovalSections";
import { CTA } from "@/components/sections/CTA";
import { aicteApprovalPageContent } from "@/lib/aicte-approval-content";
import { stockImages } from "@/lib/home-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "AICTE Approval",
  description: aicteApprovalPageContent.header.description,
  path: "/about/approvals/aicte",
});

export default function AicteApprovalPage() {
  const { header } = aicteApprovalPageContent;

  return (
    <>
      <HashScroll />
      <Navbar variant="default" />
      <PageHeader
        title={header.title}
        description={header.description}
        breadcrumbs={header.breadcrumbs}
        backgroundImage={header.backgroundImage}
      />

      <main>
        <AicteApprovalMainSection />
        <CTA
          title="Ready to Join SBIST?"
          description="Explore our AICTE-approved programmes and take the next step toward your engineering career."
          primaryLabel="Apply Now"
          openAdmissionOnPrimary
          secondaryLabel="Explore Academics"
          secondaryHref="/academics"
          image={stockImages.students}
        />
      </main>

      <Footer />
    </>
  );
}
