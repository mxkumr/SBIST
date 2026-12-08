import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { HashScroll } from "@/components/layout/HashScroll";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { BiherApprovalMainSection } from "@/components/sections/approvals/BiherApprovalSections";
import { CTA } from "@/components/sections/CTA";
import { biherApprovalPageContent } from "@/lib/biher-approval-content";
import { stockImages } from "@/lib/home-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "BIHER Affiliation",
  description: biherApprovalPageContent.header.description,
  path: "/about/approvals/biher",
});

export default function BiherApprovalPage() {
  const { header } = biherApprovalPageContent;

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
        <BiherApprovalMainSection />
        <CTA
          title="Ready to Join SBIST?"
          description="Explore our BIHER-affiliated programmes and take the next step toward your engineering career."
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
