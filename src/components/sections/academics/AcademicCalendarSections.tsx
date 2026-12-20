"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollAnimations";
import { academicCalendarPageContent } from "@/lib/academic-calendar-content";

export function AcademicCalendarMainSection() {
  const { intro, calendars } = academicCalendarPageContent;
  const [activeId, setActiveId] = useState<string>(calendars[0].id);
  const active = calendars.find((item) => item.id === activeId) ?? calendars[0];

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
          {calendars.map((calendar) => {
            const isActive = calendar.id === active.id;
            return (
              <button
                key={calendar.id}
                type="button"
                onClick={() => setActiveId(calendar.id)}
                className={`px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-foreground hover:border-accent hover:text-accent"
                }`}
              >
                {calendar.title}
              </button>
            );
          })}
        </div>

        <ScrollReveal key={active.id} className="mt-8" amount={0}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{active.subtitle}</p>
              <h3 className="mt-2 text-2xl text-foreground">{active.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{active.description}</p>
            </div>
            <a
              href={active.pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-primary-dark transition-colors hover:bg-accent-hover"
            >
              {active.pdfLabel}
            </a>
          </div>

          <div className="mt-8 space-y-6">
            {active.pages.map((page, index) => (
              <figure
                key={page.src}
                className="overflow-hidden border border-border bg-white shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-border bg-surface/70 px-4 py-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    Page {index + 1} of {active.pages.length}
                  </p>
                </div>
                <div className="relative mx-auto w-full max-w-4xl bg-[#f3f1ec]">
                  <Image
                    src={page.src}
                    alt={page.alt}
                    width={"width" in page ? Number(page.width) : 1190}
                    height={"height" in page ? Number(page.height) : 1684}
                    quality={90}
                    className="h-auto w-full"
                    sizes="(max-width: 1024px) 100vw, 896px"
                    priority={index === 0}
                  />
                </div>
              </figure>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
