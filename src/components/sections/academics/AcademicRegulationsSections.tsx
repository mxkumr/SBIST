"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollAnimations";
import { academicRegulationsPageContent } from "@/lib/academic-regulations-content";

const PdfDocumentViewer = dynamic(
  () =>
    import("@/components/sections/approvals/PdfDocumentViewer").then((mod) => mod.PdfDocumentViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[420px] items-center justify-center rounded-2xl border border-border bg-surface/50 text-sm text-muted sm:min-h-[560px]">
        Preparing document viewer...
      </div>
    ),
  },
);

export function AcademicRegulationsMainSection() {
  const { intro, documents } = academicRegulationsPageContent;
  const [activeId, setActiveId] = useState<string>(documents[0].id);
  const active = documents.find((item) => item.id === activeId) ?? documents[0];

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{intro.eyebrow}</p>
            <h2 className="mt-3 text-3xl leading-tight text-foreground lg:text-[2.35rem]">{intro.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{intro.description}</p>
            <p className="mt-3 text-sm font-semibold text-primary">{intro.note}</p>
          </div>
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-3">
          {documents.map((document) => {
            const isActive = document.id === active.id;
            return (
              <button
                key={document.id}
                type="button"
                onClick={() => setActiveId(document.id)}
                className={`px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-foreground hover:border-accent hover:text-accent"
                }`}
              >
                {document.title}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{active.subtitle}</p>
            <h3 className="mt-2 text-2xl text-foreground">{active.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{active.description}</p>
          </div>

          <div className="mt-6">
            <PdfDocumentViewer
              key={active.id}
              fileUrl={active.pdfHref}
              title={active.subtitle}
              downloadName={active.downloadName}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
