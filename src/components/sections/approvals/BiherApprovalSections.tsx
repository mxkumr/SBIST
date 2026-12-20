"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { NavIcon } from "@/components/layout/NavIcons";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/ScrollAnimations";
import {
  biherApprovalPageContent,
  biherDocuments,
  type BiherDocument,
} from "@/lib/biher-approval-content";
import type { NavIconName } from "@/lib/navigation";

const PdfDocumentViewer = dynamic(
  () =>
    import("@/components/sections/approvals/PdfDocumentViewer").then((mod) => mod.PdfDocumentViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[420px] items-center justify-center rounded-2xl border border-border bg-surface/50 text-sm text-muted sm:min-h-[560px]">
        Preparing document viewer…
      </div>
    ),
  },
);

function MortarboardIcon({ className = "h-5 w-5 shrink-0 text-accent" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L2 8l10 5 10-5-10-5zM4 10v5c0 2.5 3.5 4.5 8 4.5s8-2 8-4.5v-5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M22 10l-10 5" />
    </svg>
  );
}

function DecorativeBlobs() {
  return (
    <>
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10" aria-hidden />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-primary/5" aria-hidden />
    </>
  );
}

function SectionCard({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`relative scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-white shadow-sm ${className}`}
    >
      <DecorativeBlobs />
      <div className="relative">{children}</div>
    </div>
  );
}

function CardHeaderStrip({ eyebrow, subtitle }: { eyebrow: string; subtitle?: string }) {
  return (
    <div className="relative border-b border-border bg-surface/60 px-6 py-5 lg:px-8">
      <div className="flex items-center gap-2.5">
        <MortarboardIcon />
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</span>
      </div>
      {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-muted">{subtitle}</p>}
      <div className="mt-3 h-0.5 w-10 rounded-full bg-accent/50" aria-hidden />
    </div>
  );
}

function IconBadge({ icon }: { icon: NavIconName }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary ring-1 ring-primary/10">
      <NavIcon name={icon} className="h-5 w-5" />
    </span>
  );
}

function AccentBar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-0.5 w-8 rounded-full bg-accent/40 transition-all duration-300 group-hover:w-12 group-hover:bg-accent ${className}`}
      aria-hidden
    />
  );
}

function DocumentPickerCard({
  doc,
  active,
  onSelect,
}: {
  doc: BiherDocument;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group w-full rounded-2xl border px-5 py-5 text-left transition-colors ${
        active
          ? "border-accent/50 bg-primary text-white shadow-sm"
          : "border-border bg-white hover:border-primary/25 hover:bg-surface/60"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
            active ? "bg-accent text-primary-dark" : "bg-primary/5 text-accent"
          }`}
        >
          {doc.type} · {doc.year}
        </span>
        {active && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">Viewing</span>
        )}
      </div>
      <h3 className={`mt-3 text-lg font-semibold leading-snug ${active ? "text-white" : "text-foreground"}`}>
        {doc.shortTitle}
      </h3>
      <p className={`mt-2 text-sm leading-relaxed ${active ? "text-white/75" : "text-muted"}`}>
        {doc.description}
      </p>
      <AccentBar className={`mt-5 ${active ? "bg-accent" : ""}`} />
    </button>
  );
}

function ApprovalSidebar() {
  const { sidebar } = biherApprovalPageContent;

  return (
    <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
      <SectionCard>
        <CardHeaderStrip eyebrow="On This Page" subtitle={sidebar.title} />
        <nav aria-label="BIHER approval sections">
          <ul className="divide-y divide-border">
            {sidebar.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-surface hover:text-primary"
                >
                  <NavIcon name={link.icon} className="h-4 w-4 text-accent" />
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SectionCard>
    </aside>
  );
}

export function BiherApprovalMainSection() {
  const { overview, documents } = biherApprovalPageContent;
  const [activeId, setActiveId] = useState(biherDocuments[0]?.id ?? "");
  const activeDoc = useMemo(
    () => biherDocuments.find((doc) => doc.id === activeId) ?? biherDocuments[0],
    [activeId],
  );

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <ApprovalSidebar />

        <div className="min-w-0 space-y-8">
          <ScrollReveal>
            <SectionCard id="overview">
              <CardHeaderStrip
                eyebrow={overview.eyebrow}
                subtitle="Bharath Institute of Higher Education and Research"
              />
              <div className="px-6 py-8 lg:px-8 lg:py-10">
                <h2 className="text-3xl leading-tight text-foreground lg:text-[2.25rem]">{overview.title}</h2>
                <div className="mt-5 space-y-4">
                  {overview.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="text-[15px] leading-relaxed text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-3" stagger={0.05}>
                  {overview.highlights.map((item) => (
                    <StaggerItem key={item.title}>
                      <div className="group h-full rounded-xl border border-border bg-surface/40 px-4 py-5">
                        <IconBadge icon={item.icon} />
                        <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                        <AccentBar className="mt-4" />
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </SectionCard>
          </ScrollReveal>

          <ScrollReveal>
            <SectionCard id="documents">
              <CardHeaderStrip eyebrow={documents.eyebrow} subtitle={documents.description} />
              <div className="px-6 py-8 lg:px-8 lg:py-10">
                <h2 className="text-3xl leading-tight text-foreground lg:text-[2.25rem]">{documents.title}</h2>
                <AccentBar className="mt-6" />

                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {biherDocuments.map((doc) => (
                    <DocumentPickerCard
                      key={doc.id}
                      doc={doc}
                      active={doc.id === activeDoc?.id}
                      onSelect={() => setActiveId(doc.id)}
                    />
                  ))}
                </div>

                {activeDoc && (
                  <div className="mt-8">
                    <PdfDocumentViewer
                      fileUrl={activeDoc.href}
                      title={`${activeDoc.title} · ${activeDoc.year}`}
                      downloadName={activeDoc.fileName}
                    />
                  </div>
                )}

                <div className="mt-8 rounded-2xl border border-border bg-surface/50 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Also available</p>
                    <p className="mt-1 text-sm text-muted">
                      View year-wise AICTE EOA and LOA reports on the AICTE Approval page.
                    </p>
                  </div>
                  <Link
                    href="/about/approvals/aicte"
                    className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark sm:mt-0"
                  >
                    Go to AICTE Approval
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </SectionCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
