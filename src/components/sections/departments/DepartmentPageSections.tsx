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
                      quality={85}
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
          <ScrollReveal direction="left" className="hidden lg:block">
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
                                quality={85}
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
                          quality={85}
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
