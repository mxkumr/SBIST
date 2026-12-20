"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { NavIcon } from "@/components/layout/NavIcons";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/ScrollAnimations";
import {
  aicteAllDocuments,
  aicteApprovalPageContent,
  aicteDocumentGroups,
  aicteDocuments,
  type AicteDocument,
} from "@/lib/aicte-approval-content";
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

function DocumentList({
  documents,
  activeDoc,
  onSelect,
}: {
  documents: AicteDocument[];
  activeDoc: AicteDocument | undefined;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
      {documents.map((doc) => {
        const active = doc.id === activeDoc?.id;
        const meta = doc.year ? doc.year : doc.number;
        const label = doc.year ? doc.shortTitle : doc.title;

        return (
          <li key={doc.id}>
            <button
              type="button"
              onClick={() => onSelect(doc.id)}
              aria-current={active ? "true" : undefined}
              className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors sm:px-5 ${
                active ? "bg-primary text-white" : "bg-white text-foreground hover:bg-surface"
              }`}
            >
              <span className="w-16 shrink-0 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                {meta}
              </span>
              <span className="min-w-0 flex-1 text-sm font-medium leading-snug">{label}</span>
              {active && (
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                  Viewing
                </span>
              )}
            </button>
            {active && activeDoc && (
              <div className="border-t border-border bg-surface/40 p-3 sm:p-4">
                <PdfDocumentViewer
                  key={activeDoc.id}
                  fileUrl={activeDoc.href}
                  title={activeDoc.year ? `${activeDoc.title} · ${activeDoc.year}` : activeDoc.title}
                  downloadName={activeDoc.fileName}
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ApprovalSidebar() {
  const { sidebar } = aicteApprovalPageContent;

  return (
    <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
      <SectionCard>
        <CardHeaderStrip eyebrow="On This Page" subtitle={sidebar.title} />
        <nav aria-label="AICTE approval sections">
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

export function AicteApprovalMainSection() {
  const { overview, documents } = aicteApprovalPageContent;
  const [activeId, setActiveId] = useState(aicteDocuments[0]?.id ?? "");
  const activeDoc = useMemo(
    () => aicteAllDocuments.find((doc) => doc.id === activeId) ?? aicteDocuments[0],
    [activeId],
  );

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <ApprovalSidebar />

        <div className="min-w-0 space-y-8">
          <ScrollReveal>
            <SectionCard id="overview">
              <CardHeaderStrip eyebrow={overview.eyebrow} subtitle="All India Council for Technical Education" />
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

          <ScrollReveal amount={0}>
            <SectionCard id="documents">
              <CardHeaderStrip eyebrow={documents.eyebrow} subtitle={documents.description} />
              <div className="px-6 py-8 lg:px-8 lg:py-10">
                <h2 className="text-3xl leading-tight text-foreground lg:text-[2.25rem]">{documents.title}</h2>
                <AccentBar className="mt-6" />

                <div className="mt-8 space-y-8">
                  {aicteDocumentGroups.map((group) => (
                    <div key={group.id} id={group.sectionId} className="scroll-mt-28">
                      <h3 className="text-xl font-semibold text-primary">{group.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.description}</p>
                      <div className="mt-4">
                        <DocumentList
                          documents={group.documents}
                          activeDoc={activeDoc}
                          onSelect={setActiveId}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-border bg-surface/50 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Also available</p>
                    <p className="mt-1 text-sm text-muted">
                      View BIHER affiliation and approval documentation on the BIHER page.
                    </p>
                  </div>
                  <Link
                    href="/about/approvals/biher"
                    className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark sm:mt-0"
                  >
                    Go to BIHER Affiliation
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
