import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { HashScroll } from "@/components/layout/HashScroll";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { AcademicRegulationsMainSection } from "@/components/sections/academics/AcademicRegulationsSections";
import { CTA } from "@/components/sections/CTA";
import { academicRegulationsPageContent } from "@/lib/academic-regulations-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Regulations",
  description: academicRegulationsPageContent.header.description,
  path: "/academics/regulations",
});

export default function AcademicRegulationsPage() {
  const { header, cta } = academicRegulationsPageContent;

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
        <AcademicRegulationsMainSection />
        <CTA
          title={cta.title}
          description={cta.description}
          primaryLabel={cta.primaryLabel}
          primaryHref={cta.primaryHref}
          secondaryLabel={cta.secondaryLabel}
          secondaryHref={cta.secondaryHref}
          image={cta.image}
        />
      </main>

      <Footer />
    </>
  );
}
