import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { HashScroll } from "@/components/layout/HashScroll";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader, type Breadcrumb } from "@/components/layout/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { AdmissionsSidebar } from "@/components/sections/admissions/AdmissionsSidebar";
import { AdmissionsPageFrame } from "@/components/sections/admissions/AdmissionsUi";
import { admissionsHeaderImage } from "@/lib/admissions-content";

type AdmissionsPageShellProps = {
  title: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  cta: {
    title: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  children: ReactNode;
};

export function AdmissionsPageShell({
  title,
  description,
  breadcrumbs,
  cta,
  children,
}: AdmissionsPageShellProps) {
  return (
    <>
      <HashScroll />
      <Navbar variant="default" />
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        backgroundImage={admissionsHeaderImage}
      />
      <main>
        <AdmissionsPageFrame>
          <AdmissionsSidebar />
          <div className="min-w-0 space-y-8">{children}</div>
        </AdmissionsPageFrame>
        <CTA
          title={cta.title}
          description={cta.description}
          primaryLabel={cta.primaryLabel}
          primaryHref={cta.primaryHref}
          secondaryLabel={cta.secondaryLabel}
          secondaryHref={cta.secondaryHref}
        />
      </main>
      <Footer />
    </>
  );
}
