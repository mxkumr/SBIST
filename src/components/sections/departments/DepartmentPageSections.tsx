"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavIcon } from "@/components/layout/NavIcons";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/ScrollAnimations";
import {
  departmentPages,
  getDepartmentSectionNav,
  type DepartmentPageContent,
  type OutcomeItem,
} from "@/lib/departments-content";
import type { NavIconName } from "@/lib/navigation";

function isOutcomeItem(item: string | OutcomeItem): item is OutcomeItem {
  return typeof item === "object" && item !== null && "code" in item;
}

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

function CardHeaderStrip({
  eyebrow,
  subtitle,
}: {
  eyebrow: string;
  subtitle?: string;
}) {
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

function IconBadge({ icon, size = "md" }: { icon: NavIconName; size?: "sm" | "md" }) {
  const config =
    size === "sm"
      ? { box: "h-10 w-10 rounded-xl", icon: "h-4 w-4" }
      : { box: "h-12 w-12 rounded-xl", icon: "h-5 w-5" };

  return (
    <span
      className={`flex shrink-0 items-center justify-center bg-primary/5 text-primary ring-1 ring-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white ${config.box}`}
    >
      <NavIcon name={icon} className={config.icon} />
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

function AcademicTopicIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "programming":
      return (
        <svg {...common}>
          <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 5l-2 14" />
        </svg>
      );
    case "algorithms":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8 7.5l2.5 8M16 7.5l-2.5 8M8.5 6h7" />
        </svg>
      );
    case "systems":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4M7 8h4M7 11h8" />
        </svg>
      );
    case "databases":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="8" height="10" rx="2" />
          <circle cx="10.5" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="12" r="1" fill="currentColor" stroke="none" />
          <path d="M10 15h4M12 4v4M9 5H7M15 5h2M6 11H4M20 11h-2M6 16H4M20 16h-2" />
        </svg>
      );
    case "security":
      return (
        <svg {...common}>
          <path d="M12 3l8 4v5c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V7l8-4z" />
          <path d="M9.5 12l1.8 1.8L15 10" />
        </svg>
      );
    case "architecture":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="7" rx="1" />
          <rect x="13" y="4" width="7" height="7" rx="1" />
          <rect x="4" y="13" width="7" height="7" rx="1" />
          <rect x="13" y="13" width="7" height="7" rx="1" />
        </svg>
      );
    case "vision":
      return (
        <svg {...common}>
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "circuits":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <path d="M8 6h8M6 8v4l6 4M18 8v4l-6 4" />
        </svg>
      );
    case "signals":
      return (
        <svg {...common}>
          <path d="M3 12h3l2-6 3 12 3-8 2 2h5" />
        </svg>
      );
    case "embedded":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="1" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
    case "networks":
      return (
        <svg {...common}>
          <path d="M5 12.55a11 11 0 0114.08 0M8.53 16.11a6 6 0 016.95 0" />
          <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mechanical":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M16.9 16.9l2.1 2.1M4.9 19.1l2.1-2.1M16.9 7.1l2.1-2.1" />
        </svg>
      );
    case "thermal":
      return (
        <svg {...common}>
          <path d="M12 3v10M9 8h6" />
          <path d="M10 13a4 4 0 104 0" />
        </svg>
      );
    case "structures":
      return (
        <svg {...common}>
          <path d="M3 21h18M6 21V9l6-4 6 4v12M10 21v-6h4v6" />
        </svg>
      );
    case "surveying":
      return (
        <svg {...common}>
          <path d="M12 3l8 18H4L12 3z" />
          <path d="M12 10v5M12 17h.01" />
        </svg>
      );
    case "medical":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
          <rect x="7" y="3" width="10" height="18" rx="2" />
        </svg>
      );
    case "chemistry":
      return (
        <svg {...common}>
          <path d="M9 3h6v7l4 9H5l4-9V3z" />
        </svg>
      );
    case "math":
      return (
        <svg {...common}>
          <path d="M5 7h6M8 5v4M14 7h5M14 11h5M5 15l4 4M9 15l-4 4" />
        </svg>
      );
    case "language":
      return (
        <svg {...common}>
          <path d="M4 5h9v9H4zM13 10h7v9h-7z" />
          <path d="M7 8h3M7 11h2M16 13h3M16 16h2" />
        </svg>
      );
    case "business":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M12 11v4" />
        </svg>
      );
    case "workshop":
      return (
        <svg {...common}>
          <path d="M14.7 6.3a4 4 0 015 5L12 19l-7-7 7.7-5.7z" />
        </svg>
      );
    case "materials":
      return (
        <svg {...common}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      );
    case "communication":
      return (
        <svg {...common}>
          <path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4z" />
        </svg>
      );
    case "finance":
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20M6 15h2M10 15h4" />
        </svg>
      );
    case "research":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M8 20h8M12 18v2" />
        </svg>
      );
  }
}

function DepartmentSidebar({ department }: { department: DepartmentPageContent }) {
  return (
    <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
      <SectionCard>
        <CardHeaderStrip eyebrow="On This Page" subtitle={department.shortName} />
        <nav aria-label={`${department.name} sections`}>
          <ul className="divide-y divide-border">
            {getDepartmentSectionNav(department).map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-surface hover:text-primary"
                >
                  <IconBadge icon={link.icon} size="sm" />
                  <span className="flex-1">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </SectionCard>

      <SectionCard className="mt-6">
        <CardHeaderStrip eyebrow="All Departments" />
        <nav aria-label="Departments list">
          <ul className="max-h-72 divide-y divide-border overflow-y-auto">
            {departmentPages.map((dept) => {
              const active = dept.slug === department.slug;
              return (
                <li key={dept.slug}>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className={`block px-5 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary/5 text-primary"
                        : "text-foreground hover:bg-surface hover:text-primary"
                    }`}
                  >
                    {dept.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </SectionCard>
    </aside>
  );
}

export function DepartmentsIndexSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <MortarboardIcon />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Academic Departments
              </span>
            </div>
            <h2 className="mt-3 text-3xl leading-tight text-foreground lg:text-[2.35rem]">
              Explore Our Departments
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Each department offers dedicated pages covering overview, vision and mission, outcomes,
              activities, achievements, e-learning and gallery.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {departmentPages.map((dept) => (
            <StaggerItem key={dept.slug}>
              <Link href={`/departments/${dept.slug}`} className="group block h-full">
                <SectionCard className="h-full transition-colors group-hover:border-primary/25">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                    <Image
                      src={dept.image}
                      alt={dept.name}
                      fill
                      quality={90}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="px-5 py-6">
                    <div className="flex items-start gap-3">
                      <IconBadge icon={dept.icon} size="sm" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                          {dept.degree}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary">
                          {dept.name}
                        </h3>
                      </div>
                    </div>
                    <AccentBar className="mt-5" />
                  </div>
                </SectionCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function OutcomeList({
  title,
  items,
  accent = false,
  layout = "grid",
}: {
  title: string;
  items: Array<string | OutcomeItem>;
  accent?: boolean;
  layout?: "grid" | "stack";
}) {
  const hasStructuredItems = items.some(isOutcomeItem);

  return (
    <div>
      <h3 className="text-xl font-semibold text-primary">{title}</h3>
      <ul
        className={
          hasStructuredItems && layout === "grid"
            ? "mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            : "mt-4 space-y-4"
        }
      >
        {items.map((item, index) => {
          if (isOutcomeItem(item)) {
            return (
              <li
                key={item.code}
                className="flex h-full flex-col rounded-xl border border-border bg-surface/40 px-4 py-4"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-8 shrink-0 items-center justify-center rounded-full px-2.5 text-[11px] font-bold ${
                      accent ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"
                    }`}
                  >
                    {item.code}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{item.description}</p>
                  </div>
                </div>
              </li>
            );
          }

          return (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  accent ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"
                }`}
              >
                {index + 1}
              </span>
              <span>{item}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function DepartmentMainSection({ department }: { department: DepartmentPageContent }) {
  const {
    overview,
    vision,
    mission,
    outcomes,
    academicFocus,
    laboratories,
    faculties,
    facultyNote,
    activities,
    activitiesEyebrow,
    activitiesTitle,
    achievements,
    eLearning,
    gallery,
    galleryEyebrow,
    galleryTitle,
    tagline,
  } = department;

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-14 xl:gap-16">
          <ScrollReveal direction="left" className="hidden lg:block" amount={0}>
            <DepartmentSidebar department={department} />
          </ScrollReveal>

          <div className="min-w-0 space-y-8">
            <ScrollReveal>
              <SectionCard id="overview">
                <CardHeaderStrip eyebrow={overview.eyebrow} subtitle={department.degree} />
                <div className="px-6 py-8 lg:px-8 lg:py-10">
                  <h2 className="text-3xl leading-tight text-foreground lg:text-[2.25rem]">{overview.title}</h2>
                  {tagline && (
                    <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-accent">{tagline}</p>
                  )}
                  <div className="mt-6 space-y-4 text-justify text-[15px] leading-relaxed text-muted">
                    {overview.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                    ))}
                  </div>
                  {overview.highlights.length > 0 && (
                    <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                      {overview.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm font-medium text-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="relative mt-8 aspect-[21/9] overflow-hidden rounded-xl border border-border">
                    <Image
                      src={department.image}
                      alt={department.name}
                      fill
                      quality={90}
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 70vw"
                      priority
                    />
                  </div>
                  <AccentBar className="mt-6" />
                </div>
              </SectionCard>
            </ScrollReveal>

            <ScrollReveal>
              <div id="vision-mission" className="scroll-mt-28">
                <SectionCard>
                  <CardHeaderStrip
                    eyebrow="Vision & Mission"
                    subtitle={`Purpose and commitments that guide the Department of ${department.name}.`}
                  />
                  <div className={`grid ${mission.points?.length ? "" : "lg:grid-cols-2"}`}>
                    <div
                      className={`border-b border-border px-6 py-8 lg:px-8 lg:py-10 ${
                        mission.points?.length ? "" : "lg:border-b-0 lg:border-r"
                      }`}
                    >
                      <h3 className="text-2xl text-foreground">{vision.title}</h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-muted">{vision.text}</p>
                      <AccentBar className="mt-6" />
                    </div>
                    <div className="px-6 py-8 lg:px-8 lg:py-10">
                      <h3 className="text-2xl text-foreground">{mission.title}</h3>
                      {mission.points?.length ? (
                        <ul className="mt-4 space-y-3">
                          {mission.points.map((point, index) => (
                            <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">
                                {index + 1}
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-4 text-[15px] leading-relaxed text-muted">{mission.text}</p>
                      )}
                      <AccentBar className="mt-6" />
                    </div>
                  </div>
                </SectionCard>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <SectionCard id="outcomes">
                <CardHeaderStrip
                  eyebrow="PO / PEO / PSO"
                  subtitle="Programme Outcomes, Programme Educational Objectives & Programme Specific Outcomes"
                />
                <div className="space-y-8 px-6 py-8 lg:px-8 lg:py-10">
                  {outcomes.intro && (
                    <p className="text-[15px] leading-relaxed text-muted">{outcomes.intro}</p>
                  )}
                  <OutcomeList title="Programme Outcomes (POs)" items={outcomes.pos} layout="stack" />
                  <OutcomeList
                    title="Programme Educational Objectives (PEOs)"
                    items={outcomes.peos}
                    accent
                    layout="grid"
                  />
                  <OutcomeList
                    title="Programme Specific Outcomes (PSOs)"
                    items={outcomes.psos}
                    accent
                    layout="stack"
                  />
                </div>
              </SectionCard>
            </ScrollReveal>

            {academicFocus && (
              <ScrollReveal>
                <SectionCard id="academics">
                  <CardHeaderStrip eyebrow={academicFocus.eyebrow} subtitle="Core areas that shape the curriculum" />
                  <div className="px-6 py-8 lg:px-8 lg:py-10">
                    <h2 className="text-3xl leading-tight text-foreground">{academicFocus.title}</h2>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                      {academicFocus.items.map((item) => (
                        <div key={item.title} className="group flex h-full flex-col rounded-xl border border-border p-5">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/5 text-primary ring-1 ring-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                            <AcademicTopicIcon name={item.icon} />
                          </span>
                          <h3 className="mt-4 text-base font-semibold text-primary">{item.title}</h3>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
                          <AccentBar className="mt-4" />
                        </div>
                      ))}
                    </div>
                  </div>
                </SectionCard>
              </ScrollReveal>
            )}

            {laboratories && (
              <ScrollReveal>
                <SectionCard id="laboratories">
                  <CardHeaderStrip eyebrow={laboratories.eyebrow} subtitle={laboratories.description} />
                  <div className="px-6 py-8 lg:px-8 lg:py-10">
                    <h2 className="text-3xl leading-tight text-foreground">{laboratories.title}</h2>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {laboratories.spaces.map((space) => (
                        <div
                          key={space.title}
                          className="overflow-hidden rounded-xl border border-border bg-surface/40"
                        >
                          {space.image ? (
                            <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                              <Image
                                src={space.image}
                                alt={space.title}
                                fill
                                quality={90}
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 35vw"
                              />
                            </div>
                          ) : (
                            <div className="px-5 pt-5">
                              <IconBadge icon="cse" size="sm" />
                            </div>
                          )}
                          <div className="p-5">
                            <h3 className="text-base font-semibold text-foreground">{space.title}</h3>
                            {space.description && (
                              <p className="mt-2 text-sm leading-relaxed text-muted">{space.description}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SectionCard>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <SectionCard id="gallery">
                <CardHeaderStrip
                  eyebrow={galleryEyebrow ?? "Gallery"}
                  subtitle="Classrooms, lecture halls and campus learning spaces"
                />
                <div className="px-6 py-8 lg:px-8 lg:py-10">
                  <h2 className="text-3xl leading-tight text-foreground">
                    {galleryTitle ?? "Department Gallery"}
                  </h2>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {gallery.map((item) => (
                      <figure
                        key={item.src}
                        className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border"
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          quality={90}
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 35vw"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-dark/90 to-transparent px-4 py-3 text-sm font-semibold text-white">
                          {item.label}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </SectionCard>
            </ScrollReveal>

            <ScrollReveal>
              <SectionCard id="activities">
                <CardHeaderStrip
                  eyebrow={activitiesEyebrow ?? "Activities"}
                  subtitle="Department events that enrich student learning"
                />
                <div className="px-6 py-8 lg:px-8 lg:py-10">
                  <h2 className="text-3xl leading-tight text-foreground">
                    {activitiesTitle ?? "Department Activities"}
                  </h2>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {activities.map((activity) => (
                      <div key={activity.title} className="rounded-xl border border-border p-5">
                        <h3 className="text-base font-semibold text-primary">{activity.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{activity.description}</p>
                        <AccentBar className="mt-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </SectionCard>
            </ScrollReveal>

            {(facultyNote || faculties.length > 0) && (
              <ScrollReveal>
                <SectionCard id="faculties">
                  <CardHeaderStrip eyebrow="Faculty & Guidance" subtitle="Faculty and academic mentoring" />
                  <div className="px-6 py-8 lg:px-8 lg:py-10">
                    <h2 className="text-3xl leading-tight text-foreground">Faculty and Academic Mentoring</h2>
                    {facultyNote && (
                      <p className="mt-4 text-[15px] leading-relaxed text-muted">{facultyNote}</p>
                    )}
                    {faculties.length > 0 && (
                      <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2" stagger={0.04}>
                        {faculties.map((faculty) => (
                          <StaggerItem key={faculty.name}>
                            <div className="group h-full rounded-xl border border-border bg-surface/40 p-5 transition-colors hover:border-primary/20 hover:bg-white">
                              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                                {faculty.name
                                  .split(" ")
                                  .slice(-2)
                                  .map((part) => part[0])
                                  .join("")}
                              </div>
                              <h3 className="mt-4 text-base font-semibold text-foreground">{faculty.name}</h3>
                              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                                {faculty.role}
                              </p>
                              <p className="mt-3 text-sm leading-relaxed text-muted">{faculty.focus}</p>
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    )}
                    <AccentBar className="mt-6" />
                  </div>
                </SectionCard>
              </ScrollReveal>
            )}

            {achievements && achievements.length > 0 && (
              <ScrollReveal>
                <SectionCard id="achievements">
                  <CardHeaderStrip
                    eyebrow="Academic Achievements"
                    subtitle="Highlights of academic performance and recognition"
                  />
                  <div className="px-6 py-8 lg:px-8 lg:py-10">
                    <h2 className="text-3xl leading-tight text-foreground">Achievements</h2>
                    <ul className="mt-8 space-y-4">
                      {achievements.map((item, index) => (
                        <li
                          key={item.title}
                          className="flex gap-4 rounded-xl border border-border bg-surface/40 px-5 py-4"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3 className="font-semibold text-foreground">{item.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SectionCard>
              </ScrollReveal>
            )}

            {eLearning && (
              <ScrollReveal>
                <SectionCard id="e-learning">
                  <CardHeaderStrip eyebrow="E-Learning" subtitle={eLearning.description} />
                  <div className="px-6 py-8 lg:px-8 lg:py-10">
                    <h2 className="text-3xl leading-tight text-foreground">{eLearning.title}</h2>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {eLearning.resources.map((resource) => (
                        <div key={resource.label} className="rounded-xl border border-border p-5">
                          <IconBadge icon="library" size="sm" />
                          <h3 className="mt-4 text-base font-semibold text-foreground">{resource.label}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">{resource.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </SectionCard>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
