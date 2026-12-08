"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/ScrollAnimations";
import { campusLifePageContent } from "@/lib/campus-life-content";

function MortarboardIcon({ className = "h-5 w-5 shrink-0 text-accent" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L2 8l10 5 10-5-10-5zM4 10v5c0 2.5 3.5 4.5 8 4.5s8-2 8-4.5v-5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M22 10l-10 5" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <ScrollReveal>
      <div className="max-w-3xl">
        <div className="flex items-center gap-2.5">
          <MortarboardIcon />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</span>
        </div>
        <h2 className="mt-3 text-3xl leading-tight text-foreground lg:text-[2.35rem]">{title}</h2>
        <p className="mt-4 text-base leading-relaxed text-muted lg:text-lg">{description}</p>
        <div className="mt-4 h-0.5 w-10 rounded-full bg-accent/50" aria-hidden />
      </div>
    </ScrollReveal>
  );
}

function TextLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
    >
      {label}
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </Link>
  );
}

export function CampusLifeIntroSection() {
  const { intro } = campusLifePageContent;

  return (
    <section id="intro" className="scroll-mt-28 bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div className="flex flex-col justify-center">
            <ScrollReveal>
              <div>
                <div className="flex items-center gap-2.5">
                  <MortarboardIcon />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    {intro.eyebrow}
                  </span>
                </div>
                <h2 className="mt-3 text-3xl leading-tight text-foreground lg:text-[2.35rem]">
                  {intro.title}
                </h2>
                <div className="mt-4 h-0.5 w-10 rounded-full bg-accent/50" aria-hidden />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <blockquote className="mt-8 border-l-2 border-accent pl-5">
                <p className="font-serif text-xl italic leading-relaxed text-primary lg:text-2xl">
                  &ldquo;{intro.quote}&rdquo;
                </p>
              </blockquote>
            </ScrollReveal>

            <div className="mt-8 space-y-5">
              {intro.paragraphs.map((paragraph) => (
                <ScrollReveal key={paragraph.slice(0, 32)}>
                  <p className="text-base leading-relaxed text-muted lg:text-lg">{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.12}>
              <div className="mt-8">
                <Link
                  href={intro.sbsbCta.href}
                  className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-primary-dark transition-colors hover:bg-accent-hover"
                >
                  {intro.sbsbCta.label}
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.1} className="h-full min-h-80 lg:min-h-0">
            <div className="relative h-full min-h-80 overflow-hidden rounded-2xl border border-border bg-white shadow-sm motion-lift lg:min-h-full">
              <Image
                src={intro.image}
                alt={intro.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function CampusLifeStudentInvolvementSection() {
  const { studentInvolvement } = campusLifePageContent;

  return (
    <section id={studentInvolvement.id} className="scroll-mt-28 bg-primary py-14 text-white lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {studentInvolvement.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl leading-tight lg:text-[2.2rem]">{studentInvolvement.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">{studentInvolvement.description}</p>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {studentInvolvement.links.map((link) => (
            <ScrollReveal key={link.href}>
              <Link
                href={link.href}
                className="group flex h-full flex-col border border-white/15 bg-white/5 px-6 py-6 transition-colors hover:border-accent/50 hover:bg-white/10"
              >
                <p className="text-lg font-semibold text-white group-hover:text-accent">{link.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{link.description}</p>
                <span className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Go to SBSB
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CampusLifeAcademicExperienceSection() {
  const { academicExperience } = campusLifePageContent;

  return (
    <section id={academicExperience.id} className="scroll-mt-28 bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow={academicExperience.eyebrow}
          title={academicExperience.title}
          description={academicExperience.description}
        />

        <StaggerContainer className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.04}>
          {academicExperience.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="h-full border-b border-border bg-white px-6 py-6">
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                {"linkLabel" in item && item.linkLabel && item.linkHref ? (
                  <div className="mt-4">
                    <TextLink href={item.linkHref} label={item.linkLabel} />
                  </div>
                ) : null}
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function CampusLifeStudentSupportSection() {
  const { studentSupport } = campusLifePageContent;

  return (
    <section id={studentSupport.id} className="scroll-mt-28 bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow={studentSupport.eyebrow}
          title={studentSupport.title}
          description={studentSupport.description}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {studentSupport.items.map((item) => (
            <ScrollReveal key={item.title}>
              <article className="h-full border border-border bg-white px-5 py-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                <div className="mt-5">
                  <TextLink href={item.linkHref} label={item.linkLabel} />
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CampusLifeAmenitiesSection() {
  const { amenities } = campusLifePageContent;

  return (
    <section id={amenities.id} className="scroll-mt-28 bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow={amenities.eyebrow}
          title={amenities.title}
          description={amenities.description}
        />

        <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
          {amenities.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="flex h-full flex-col border border-border bg-white px-5 py-6 shadow-sm">
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                {"linkLabel" in item && item.linkLabel && item.linkHref ? (
                  <div className="mt-4">
                    <TextLink href={item.linkHref} label={item.linkLabel} />
                  </div>
                ) : null}
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function CampusLifeAchievementsSection() {
  const { achievements, outreach } = campusLifePageContent;

  return (
    <section id={achievements.id} className="scroll-mt-28 bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow={achievements.eyebrow}
          title={achievements.title}
          description={achievements.description}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {achievements.items.map((item) => (
            <ScrollReveal key={item.title}>
              <article className="h-full border-b border-border bg-white px-6 py-6">
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                {"linkLabel" in item && item.linkLabel && item.linkHref ? (
                  <div className="mt-4">
                    <TextLink href={item.linkHref} label={item.linkLabel} />
                  </div>
                ) : null}
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.08}>
          <div id={outreach.id} className="mt-10 scroll-mt-28 border border-border bg-primary px-6 py-8 text-white lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{outreach.eyebrow}</p>
            <h3 className="mt-2 text-2xl">{outreach.title}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75 lg:text-base">
              {outreach.description}
            </p>
            <div className="mt-5">
              <Link
                href={outreach.linkHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white"
              >
                {outreach.linkLabel}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function CampusLifeHorizonEventsSection() {
  const { horizon, events, campusTour, statistics } = campusLifePageContent;

  return (
    <>
      <section id={horizon.id} className="scroll-mt-28 bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <SectionHeading
              eyebrow={horizon.eyebrow}
              title={horizon.title}
              description={horizon.description}
            />
            <ScrollReveal delay={0.06}>
              <div className="border border-border bg-white px-6 py-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Archive</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{horizon.note}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id={events.id} className="scroll-mt-28 bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading eyebrow={events.eyebrow} title={events.title} description={events.description} />
          <ScrollReveal delay={0.06}>
            <div className="mt-8">
              <TextLink href={events.linkHref} label={events.linkLabel} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id={campusTour.id} className="scroll-mt-28 bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading
                eyebrow={campusTour.eyebrow}
                title={campusTour.title}
                description={campusTour.description}
              />
              <ScrollReveal delay={0.08}>
                <div className="mt-6">
                  <TextLink href={campusTour.linkHref} label={campusTour.linkLabel} />
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right" delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden border border-border bg-white shadow-sm">
                <Image
                  src={campusTour.mapImage}
                  alt={campusTour.mapAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={90}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id={statistics.id} className="scroll-mt-28 bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow={statistics.eyebrow}
            title={statistics.title}
            description={statistics.description}
          />
          <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.04}>
            {statistics.items.map((item) => (
              <StaggerItem key={item.label}>
                <div className="border border-border bg-white px-5 py-6 text-center shadow-sm">
                  <p className="font-heading text-lg font-semibold text-primary">{item.value}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    {item.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
